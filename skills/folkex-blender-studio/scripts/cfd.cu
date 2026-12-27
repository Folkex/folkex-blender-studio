// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
// Cell-centred finite volume. Primitive storage, conservative updates. SI units.
// Grid dimensions, spacing and step size are compiled from bounded numeric inputs.
#define NV (NX*NY*NZ)
#define XY (NX*NY)
#define D __device__ __forceinline__
struct Prim {float r,x,y,z,p;};
struct Flux {float r,x,y,z,e;};
D Prim read(const float *a,int i){
  return {a[i],a[NV+i],a[2*NV+i],a[3*NV+i],a[4*NV+i]};
}
D void store(float *a,int i,Prim f){
  a[i]=f.r;a[NV+i]=f.x;a[2*NV+i]=f.y;a[3*NV+i]=f.z;a[4*NV+i]=f.p;
}
D float energy(Prim a){return 2.5f*a.p+.5f*a.r*(a.x*a.x+a.y*a.y+a.z*a.z);}
D float sound(Prim a){return sqrtf(1.4f*a.p/a.r);}
D float sq(float a){return a*a;}
D float diff(const float *u,int i,int d){return (u[i+d]-u[i-d])*(.5f/DX);}
// Deviatoric Newtonian stress plus a local Smagorinsky eddy viscosity.
extern "C" __global__ void stress(const float *a,float *b){
  int i=blockIdx.x*blockDim.x+threadIdx.x;
  if(i>=NV)return;
  if(i<XY||i>=NV-XY){for(int k=0;k<7;k++)b[k*NV+i]=0;return;}
  const float *x=a+NV,*y=a+2*NV,*z=a+3*NV;
  float xx=diff(x,i,1),yy=diff(y,i,NX),zz=diff(z,i,XY);
  float xy=diff(x,i,NX)+diff(y,i,1),xz=diff(x,i,XY)+diff(z,i,1),yz=diff(y,i,XY)+diff(z,i,NX);
  float div=(xx+yy+zz)*(2.f/3.f);
  float norm=sqrtf(2*(xx*xx+yy*yy+zz*zz)+xy*xy+xz*xz+yz*yz);
  float mu=.000018f+a[i]*sq(.14f*DX)*norm;
  b[i]=mu*(2*xx-div);b[NV+i]=mu*xy;b[2*NV+i]=mu*xz;
  b[3*NV+i]=mu*(2*yy-div);b[4*NV+i]=mu*yz;b[5*NV+i]=mu*(2*zz-div);b[6*NV+i]=mu;
}
template<int K> D float avg(const float *s,int i,int j){return .5f*(s[i+K*NV]+s[j+K*NV]);}
template<int A> D float normal(Prim q){return A==0?q.x:A==1?q.y:q.z;}
// HLLC approximate Riemann flux with Davis wave bounds. Symmetric solid ghost state.
template<int A> D Flux flux(Prim l,Prim r,const float *s,int i,int j,bool wall,bool left){
  if(wall){
    Prim a=left?r:l;
    float u=normal<A>(a)*(left?-1.f:1.f);
    float p=a.p+a.r*u*(sound(a)+fmaxf(0.f,2*u));
    p=fmaxf(.05f*a.p,p);
    // Adiabatic impermeable wall. No tangential wall model on this coarse grid.
    return {0,A==0?p:0,A==1?p:0,A==2?p:0,0};
  }
  float ul=normal<A>(l),ur=normal<A>(r),cl=sound(l),cr=sound(r);
  float sl=fminf(ul-cl,ur-cr),sr=fmaxf(ul+cl,ur+cr);
  float ml=l.r*(sl-ul),mr=r.r*(sr-ur);
  float sm=(r.p-l.p+ml*ul-mr*ur)/(ml-mr);
  bool takeL=sm>=0;
  Prim v=takeL?l:r;
  float u=takeL?ul:ur,w=takeL?sl:sr,m=takeL?ml:mr;
  float e=energy(v),mass=v.r*u,p=v.p,ef=(e+p)*u;
  if(sl<0 && sr>0){
    float starP=p+m*(sm-u);
    mass=m*sm/(w-sm);
    ef=sm*(( (w-u)*e-p*u+starP*sm )/(w-sm)+starP);
    p=starP;u=sm;
  }
  float tx= A==0?avg<0>(s,i,j):A==1?avg<1>(s,i,j):avg<2>(s,i,j);
  float ty= A==0?avg<1>(s,i,j):A==1?avg<3>(s,i,j):avg<4>(s,i,j);
  float tz= A==0?avg<2>(s,i,j):A==1?avg<4>(s,i,j):avg<5>(s,i,j);
  float q=avg<6>(s,i,j)*(3.5f/(.85f*DX))*(r.p/r.r-l.p/l.r);
  ef-=.5f*(tx*(l.x+r.x)+ty*(l.y+r.y)+tz*(l.z+r.z))+q;
  return {mass,(A==0?mass*u+p:mass*v.x)-tx,(A==1?mass*u+p:mass*v.y)-ty,
          (A==2?mass*u+p:mass*v.z)-tz,ef};
}
template<int A,int STRIDE> D void axis(const float *a,const float *s,const unsigned char *tag,
                                         int i,Prim c,Flux &net){
  const int m=i-STRIDE,p=i+STRIDE;
  Flux lo=flux<A>(read(a,m),c,s,m,i,tag[m]==1,true);
  Flux hi=flux<A>(c,read(a,p),s,i,p,tag[p]==1,false);
  net.r+=lo.r-hi.r; net.x+=lo.x-hi.x; net.y+=lo.y-hi.y; net.z+=lo.z-hi.z; net.e+=lo.e-hi.e;
}
extern "C" __global__ void advance(const float *a,float *b,const float *stress,
            const unsigned char *tag,const float *bc,int *errors,int tick){
  int i=blockIdx.x*blockDim.x+threadIdx.x;
  if(i>=NV)return;
  int x=i%NX,y=(i/NX)%NY,z=i/XY;
  const float *f=bc+tick*6;
  Prim inlet={RHO,f[0],f[1],f[2],PAMB};
  unsigned char cell=tag[i];
  if(cell==1){store(b,i,{RHO,0,0,0,PAMB});return;}
  if(cell==2||cell==3){
    float u=f[cell+1];
    store(b,i,{RHOJET,f[5],.6f*f[5],u,PAMB});return;
  }
  if(z==0||x==0||x==NX-1||y==0||y==NY-1){store(b,i,inlet);return;}
  if(z==NZ-1){
    Prim out=read(a,i-XY);out.p+=.05f*(PAMB-out.p);
    store(b,i,out);return;
  }
  Prim c=read(a,i);Flux fluxes={0,0,0,0,0};
  axis<0,1>(a,stress,tag,i,c,fluxes);
  axis<1,NX>(a,stress,tag,i,c,fluxes);
  axis<2,XY>(a,stress,tag,i,c,fluxes);
  const float fac=DT/DX;
  float rho=c.r+fac*fluxes.r;
  float u=(c.r*c.x+fac*fluxes.x)/rho;
  float v=(c.r*c.y+fac*fluxes.y)/rho;
  float w=(c.r*c.z+fac*fluxes.z)/rho;
  float p=.4f*(energy(c)+fac*fluxes.e-.5f*rho*(u*u+v*v+w*w));
  if(!(rho>.02f&&rho<5&&p>3000&&p<500000)){
    atomicAdd(errors,1);return;
  }
  // Far-field sponge for outgoing acoustic energy. No damping in the near wake.
  int edge=min(min(x,NX-x-1),min(y,NY-y-1));
  float sponge=.12f*sq(fmaxf(0.f,(5.f-edge)*.2f));
  store(b,i,{rho+sponge*(inlet.r-rho),u+sponge*(inlet.x-u),v+sponge*(inlet.y-v),
             w+sponge*(inlet.z-w),p+sponge*(PAMB-p)});
}

// Post-processing operators for the saved fields. The flow solver never reads the plate.
D float bounded(float x){return fminf(1.f,fmaxf(0.f,x));}
D float sat(float c){return 611.2f*expf(17.67f*c/(243.5f+c));}
D float mixf(float a,float b,float f){return a+(b-a)*f;}
D float4 mix4(float4 a,float4 b,float f){
  return make_float4(mixf(a.x,b.x,f),mixf(a.y,b.y,f),mixf(a.z,b.z,f),mixf(a.w,b.w,f));
}
D float4 plane(const float4 *q,int i,float u,float v){
  return mix4(mix4(q[i],q[i+1],u),mix4(q[i+NX],q[i+NX+1],u),v);
}
D float bilinear(const float *q,int i,float u,float v){
  return mixf(mixf(q[i],q[i+1],u),mixf(q[i+NX],q[i+NX+1],u),v);
}
extern "C" __global__ void parcel(const float *a,const unsigned char *tag,float *b,float *goal,const float *options){
  int i=blockIdx.x*blockDim.x+threadIdx.x;
  if(i>=NV)return;
  float p=PAMB+a[4*NV+i],t=p/(287.05f*a[i]);
  float excess=options[0]*sat(4.f)*p/PAMB-sat(t-273.15f);
  goal[i]=tag[i]?0.f:fmaxf(0.f,excess)/(461.5f*t);
  b[i]=a[i];
}
// One-way liquid transport between display snapshots. Wet air is optically active only.
extern "C" __global__ void transport(const float *a,const float *b,const float *goal,
            const float *old,float *liquid,const unsigned char *tag,int sub){
  int i=blockIdx.x*blockDim.x+threadIdx.x;
  if(i>=NV)return;
  if(tag[i]){liquid[i]=0;return;}
  const float secs=1.f/(24*32),f=(sub+.5f)/32.f;
  float x=i%NX-mixf(a[NV+i],b[NV+i],f)*secs/DX;
  float y=(i/NX)%NY-mixf(a[2*NV+i],b[2*NV+i],f)*secs/DX;
  float z=i/XY-mixf(a[3*NV+i],b[3*NV+i],f)*secs/DX;
  if(x<0||x>=NX-1||y<0||y>=NY-1||z<0||z>=NZ-1){liquid[i]=0;return;}
  int j=int(x)+NX*int(y)+XY*int(z);x-=int(x);y-=int(y);z-=int(z);
  float prev=mixf(bilinear(old,j,x,y),bilinear(old,j+XY,x,y),z);
  liquid[i]=mixf(prev,goal[i],1.f-expf(-secs/(goal[i]>prev?.007f:.033f)));
}
extern "C" __global__ void optics(const float *a,const float *density,const float *liquid,
                                const unsigned char *tag,float4 *out){
  int i=blockIdx.x*blockDim.x+threadIdx.x;
  if(i>=NV)return;
  float4 v=make_float4(0,0,0,0);
  int x=i%NX,y=(i/NX)%NY,z=i/XY;
  if(x>0&&x<NX-1&&y>0&&y<NY-1&&z>0&&z<NZ-1&&tag[i]==0){
    v.w=liquid[i];
    // Gladstone-Dale approximation in air. Suppress non-thermal density gradients.
    float t=(PAMB+a[4*NV+i])/(287.05f*density[i]);
    float gain=2.26e-4f*bounded((t-283.f)/20.f);
    if((z+.5f)*DX>15.1f){
      v.x=diff(density,i,1)*gain;
      v.y=diff(density,i,NX)*gain;
      v.z=diff(density,i,XY)*gain;
    }
  }
  out[i]=v;
}
extern "C" __global__ void rays(const float4 *field,const unsigned char *tag,
                                 const float *view,float *pixels,const float *options){
  const int id=blockIdx.x*blockDim.x+threadIdx.x;
  if(id>=1280*720)return;
  float focal=891.03127f, px=(id%1280-639.5f)/focal, py=(359.5f-id/1280)/focal;
  const float *r=view,*u=view+4,*c=view+12;
  float dx=px*r[0]+py*u[0]-view[8],dy=px*r[1]+py*u[1]-view[9],dz=px*r[2]+py*u[2]-view[10];
  float ds=DX*.65f*rsqrtf(dx*dx+dy*dy+dz*dz);
  float3 origin=make_float3(c[0]/DX+NX*.5f-.5f,c[1]/DX+NY*.5f-.5f,c[2]/DX+NZ/3.f-.5f);
  float3 step=make_float3(dx*ds/DX,dy*ds/DX,dz*ds/DX);
  // Clip the ray to the local Eulerian domain.
  float enter=0,leave=40.f/ds;
  for(int k=0;k<3;k++){
    float p=k==0?origin.x:k==1?origin.y:origin.z;
    float d=k==0?step.x:k==1?step.y:step.z;
    float span=k==0?NX:k==1?NY:NZ;
    if(fabsf(d)<1.e-9f)d=1.e-9f;
    float lo=(.001f-p)/d,hi=(span-1.001f-p)/d;
    enter=fmaxf(enter,fminf(lo,hi));leave=fminf(leave,fmaxf(lo,hi));
  }
  float gx=0,gy=0,gz=0,column=0;
  for(float t=enter+.5f;t<leave;t+=1.f){
    float x=origin.x+t*step.x,y=origin.y+t*step.y,z=origin.z+t*step.z;
    int nearId=int(x+.5f)+int(y+.5f)*NX+int(z+.5f)*XY;
    if(tag[nearId])break;
    int i=int(x)+int(y)*NX+int(z)*XY;
    x-=int(x);y-=int(y);z-=int(z);
    float4 q=mix4(plane(field,i,x,y),plane(field,i+XY,x,y),z);
    gx+=q.x;gy+=q.y;gz+=q.z;column+=q.w;
  }
  float gain=options[1]*focal*ds;
  float x=gain*(gx*r[0]+gy*r[1]+gz*r[2]),y=-gain*(gx*u[0]+gy*u[1]+gz*u[2]);
  // Keep the glowing exit rims intact. Deflection remains a photographic approximation.
  float guard=1;
  for(int k=0;k<2;k++){
    const float *jet=view+16+3*k;
    float dist=sqrtf(sq(float(id%1280)-jet[0])+sq(float(id/1280)-jet[1]));
    float w=bounded((dist/jet[2]-1.03f)*2.5f);
    guard*=w*w*(3-2*w);
  }
  float scale=guard/(1+sqrtf(x*x+y*y)/14.f);
  pixels[id*3]=float(id%1280)+x*scale;
  pixels[id*3+1]=float(id/1280)+y*scale;
  pixels[id*3+2]=1.f-expf(-column*ds*options[2]);
}
