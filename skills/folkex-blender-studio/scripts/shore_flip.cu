// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
// MAC grid. Positions in cells, velocity in metres per second. One thread per particle or cell.
#define L (NX*NY)
#define N (NX*NY*NZ)
#define INDEX (blockIdx.x*blockDim.x+threadIdx.x)
__device__ inline float sat(float x){return fminf(1.f,fmaxf(x,0.f));}
__device__ inline int cell(int x,int y,int z){return x+NX*y+L*z;}
__device__ inline int stride(int a){return a==0?1:a==1?NX:L;}
__device__ inline float component(float3 v,int a){return a==0?v.x:a==1?v.y:v.z;}
__device__ inline float3 face(float3 p,int a){
 return make_float3(p.x-(a==0?0.f:.5f),p.y-(a==1?0.f:.5f),p.z-(a==2?0.f:.5f));
}
__device__ inline int base(float3 q,float &fx,float &fy,float &fz){
 int x=(int)q.x,y=(int)q.y,z=(int)q.z;
 fx=q.x-x; fy=q.y-y; fz=q.z-z;
 return cell(x,y,z);
}
__device__ inline float weight(int j,float x,float y,float z){
 return ((j&1)?x:1-x)*((j&2)?y:1-y)*((j&4)?z:1-z);
}
__device__ inline int offset(int j){return (j&1)+((j&2)?NX:0)+((j&4)?L:0);}
extern "C" __global__ void scatter(const float3* pos,const float3* vel,float* qty,float* mom){
 const int i=INDEX;
 if(i>=NP)return;
 float3 p=pos[i],v=vel[i];
 #pragma unroll
 for(int a=0;a<4;++a){
  float x,y,z;
  int b=base(face(p,a),x,y,z)+a*N;
  #pragma unroll
  for(int j=0;j<8;++j){
   float w=weight(j,x,y,z);
   int t=b+offset(j);
   atomicAdd(qty+t,w);
   if(a<3)atomicAdd(mom+t,w*component(v,a));
  }
 }
}
extern "C" __global__ void forces(const unsigned char* solid,const float* qty,const float* mom,
 float* raw,float* step,unsigned char* fill,float* pressure,int tick){
 int i=INDEX;
 if(i>=N)return;
 int x=i%NX,y=(i/NX)%NY,z=i/L;
 int active=(!solid[i]&&qty[3*N+i]>.56f);
 fill[i]=active;
 if(!active)pressure[i]=0;
 float X=(x+.5f)*DX-16.f,Y=(y+.5f)*DX-17.8f,Z=(z+.5f)*DX-3.2f;
 float d=.652f*X+.758f*Y,r=.758f*X-.652f*Y;
 float t=tick*DT;
 float edge=DX*fminf(fminf(x,y),fminf(NX-1-x,NY-1-y));
 float sponge=1.f-DT*5.5f*sat((4.8f-edge)/4.8f);
 // A finite-width oscillatory paddle in the incoming swell. No particles are inserted.
 float phase=1.48f*(t+1.36f)-.31f*(d+10.5f)+.27f*sinf(.36f*r);
 float envelope=expf(-.215f*(d+10.5f)*(d+10.5f)-.006f*r*r);
 float drive=DT*8.f*envelope;
 float target=(sinf(phase)-.30f*cosf(2.f*phase))*(2.54f+.44f*cosf(.46f*t-.21f*r));
 target*=.83f+.39f*sat((Z+2.6f)/2.8f);
 #pragma unroll
 for(int a=0;a<3;++a){
  int b=i+a*N,st=stride(a);
  bool wall=solid[i]||i<st||solid[i-st];
  float v=qty[b]>1.e-6f?mom[b]/qty[b]:0.f;
  raw[b]=v;
  float moved=v*sponge;
  if(a==2)moved-=DT*9.81f;
  else moved+=drive*((a==0?.652f:.758f)*target-v);
  step[b]=wall?0.f:moved;
 }
}
__device__ inline float flux(const float* u,int i){
 return (u[i+1]-u[i])+(u[i+NX+N]-u[i+N])+(u[i+L+2*N]-u[i+2*N]);
}
extern "C" __global__ void divergence(const unsigned char* fill,const float* u,float* rhs){
 int i=INDEX;
 if(i<N)rhs[i]=fill[i]?flux(u,i):0.f;
}
extern "C" __global__ void relax(const unsigned char* solid,const unsigned char* fill,
 const float* rhs,float* pressure,int parity){
 int h=INDEX;
 if(h>=N/2)return;
 int x=h%(NX/2),y=(h/(NX/2))%NY,z=h/(L/2);
 int i=cell(2*x+((y+z+parity)&1),y,z);
 if(!fill[i])return;
 float sum=pressure[i-1]+pressure[i+1]+pressure[i-NX]+pressure[i+NX]+pressure[i-L]+pressure[i+L];
 int diag=6-(solid[i-1]!=0)-(solid[i+1]!=0)-(solid[i-NX]!=0)-(solid[i+NX]!=0)-(solid[i-L]!=0)-(solid[i+L]!=0);
 if(diag>0)pressure[i]+=1.74f*((sum-rhs[i])/diag-pressure[i]);
}
extern "C" __global__ void project(const unsigned char* solid,const unsigned char* fill,
 const float* pressure,float* u,unsigned char* valid){
 int i=INDEX;
 if(i>=N)return;
 #pragma unroll
 for(int a=0;a<3;++a){
  int j=i-stride(a),t=i+N*a;
  bool wall=solid[i]||j<0||solid[j];
  bool ok=wall||fill[i]||fill[j];
  if(!wall && ok)u[t]-=pressure[i]-pressure[j];
  if(!ok||wall)u[t]=0.f;
  valid[t]=ok;
 }
}
extern "C" __global__ void extend(const unsigned char* valid,const float* u,float* result){
 int i=INDEX;
 if(i>=N)return;
 #pragma unroll
 for(int a=0;a<3;++a){
  int j=i+a*N;
  float q=u[j];
  if(!valid[j]){
   int num=valid[j-1]+valid[j+1]+valid[j-NX]+valid[j+NX]+valid[j-L]+valid[j+L];
   if(num)q=(u[j-1]+u[j+1]+u[j-NX]+u[j+NX]+u[j-L]+u[j+L])/num;
  }
  result[j]=q;
 }
}
extern "C" __global__ void gather(float3* pos,float3* vel,const unsigned char* solid,
 const float* sdf,const float* raw,const float* corrected,const float* qty,int* count,float* hits){
 int i=INDEX;
 if(i>=NP)return;
 float3 p=pos[i],v=vel[i];
 float adv[3],next[3];
 #pragma unroll
 for(int a=0;a<3;++a){
  float x,y,z;
  int b=base(face(p,a),x,y,z)+a*N;
  float pic=0.f,old=0.f;
  #pragma unroll
  for(int j=0;j<8;++j){
   int off=b+offset(j);
   float w=weight(j,x,y,z);
   pic+=w*corrected[off]; old+=w*raw[off];
  }
  adv[a]=pic;
  float flip=component(v,a)+pic-old;
  next[a]=FLIP_RATIO*flip+(1.f-FLIP_RATIO)*pic;
 }
 float x=p.x,y=p.y,z=p.z;
 int k=cell(x,y,z);
 if(solid[k]==0 && sdf[k]<2.1f*DX && z*DX>2.72f && z*DX<6.4f){
  float a=sdf[k+1]-sdf[k-1],b=sdf[k+NX]-sdf[k-NX],c=sdf[k+L]-sdf[k-L];
  float f=rsqrtf(.0001f+a*a+b*b+c*c);
  a*=f;b*=f;c*=f;
  float incoming=-(v.x*a+v.y*b+v.z*c);
  if(incoming>.36f && (qty[3*N+k+2*L]<3.0f || z*DX>3.5f) && c>-.54f){
   int j=atomicAdd(count,1);
   if(j<MAXHIT){
    float* q=hits+8*j;
    q[0]=x;q[1]=y;q[2]=z;q[3]=incoming;q[4]=a;q[5]=b;q[6]=c;
    q[7]=sqrtf(v.x*v.x+v.y*v.y+v.z*v.z);
   }
  }
 }
 // Move with the projected grid. Resolve each swept axis against the solid mask.
 float speed=sqrtf(adv[0]*adv[0]+adv[1]*adv[1]+adv[2]*adv[2]);
 float factor=fminf(DT/DX,.82f/fmaxf(.001f,speed));
 if(speed*DT>.82f*DX)atomicAdd(count+1,1);
 float nx=x+adv[0]*factor;
 if(nx<1.001f||nx>NX-1.001f||solid[cell(nx,y,z)])next[0]=0;else x=nx;
 float ny=y+adv[1]*factor;
 if(ny<1.001f||ny>NY-1.001f||solid[cell(x,ny,z)])next[1]=0;else y=ny;
 float nz=z+adv[2]*factor;
 if(nz<1.001f||nz>NZ-1.001f||solid[cell(x,y,nz)])next[2]=0;else z=nz;
 float len=sqrtf(next[0]*next[0]+next[1]*next[1]+next[2]*next[2]);
 float clamp=fminf(1.f,10.f/fmaxf(.001f,len));
 pos[i]=make_float3(x,y,z);
 vel[i]=make_float3(next[0]*clamp,next[1]*clamp,next[2]*clamp);
}
