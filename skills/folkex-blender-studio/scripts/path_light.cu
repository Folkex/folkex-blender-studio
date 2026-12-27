// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
// Metric, piecewise-linear height field. Local X,Z start at the first texel centre.
struct V {float x,y,z;};
__device__ V operator+(V a,V b){return {a.x+b.x,a.y+b.y,a.z+b.z};}
__device__ V operator-(V a,V b){return {a.x-b.x,a.y-b.y,a.z-b.z};}
__device__ V operator*(V a,float b){return {a.x*b,a.y*b,a.z*b};}
__device__ V operator*(V a,V b){return {a.x*b.x,a.y*b.y,a.z*b.z};}
__device__ float dot(V a,V b){return a.x*b.x+a.y*b.y+a.z*b.z;}
__device__ V unit(V a){return a*rsqrtf(fmaxf(1.e-18f,dot(a,a)));}
__device__ V crossV(V a,V b){return {a.y*b.z-a.z*b.y,a.z*b.x-a.x*b.z,a.x*b.y-a.y*b.x};}
__device__ float sat(float x){return fminf(1.f,fmaxf(0.f,x));}
__device__ unsigned hash32(unsigned a){
  a^=a>>16;a*=0x7feb352du;a^=a>>15;a*=0x846ca68bu;return a^(a>>16);
}
__device__ float rand01(unsigned &seed){
  seed+=0x9e3779b9u;return float(hash32(seed)>>8)*(1.f/16777216.f);
}
__device__ V frame(V n,float x,float z){
  V t=unit(crossV(n,fabsf(n.y)<.9f?V{0,1,0}:V{1,0,0}));
  return t*x+crossV(n,t)*z+n*sqrtf(fmaxf(0,1-x*x-z*z));
}
__device__ V disk(V n,float u,float v,float radius){
  float r=radius*sqrtf(u),az=6.28318531f*v;
  return frame(n,r*cosf(az),r*sinf(az));
}
struct Hit {V p,n;};
// DDA visits crossed cells in increasing distance. The signed plane difference is
// linear on each half of the cell, including grazing and vertical rays.
__device__ bool cast(const float* h,V o,V d,Hit &hit){
  int i=int(floorf(o.x*.1f)),j=int(floorf(o.z*.1f));
  int sx=d.x>0?1:-1,sz=d.z>0?1:-1;
  float ix=1.f/fmaxf(1.e-10f,fabsf(d.x)),iz=1.f/fmaxf(1.e-10f,fabsf(d.z));
  float tx=fabsf((i+(sx>0))*10.f-o.x)*ix,tz=fabsf((j+(sz>0))*10.f-o.z)*iz,enter=.004f;
  for(int step=0;step<1024;step++){
    if(i<0||j<0||i>=511||j>=511||enter>8400.f)break;
    int at=i+512*j;
    float farT=fminf(tx,tz),a=h[at],b=h[at+1],c=h[at+512],e=h[at+513];
    float top=fmaxf(fmaxf(a,b),fmaxf(c,e));
    if(o.y+d.y*(d.y>=0?enter:farT)<=top+.001f){
      float nearest=farT+.002f;
      for(int k=0;k<2;k++){
        float gx=.1f*(k?e-c:b-a),gz=.1f*(k?e-b:c-a);
        V n={-gx,1,-gz};
        float denom=dot(n,d);
        if(denom>=-1.e-7f)continue;
        V origin={float((i+k)*10),k?e:a,float((j+k)*10)};
        float t=dot(n,origin-o)/denom;
        if(t<enter-.001f||t>nearest)continue;
        V pt=o+d*t;
        float halfCell=pt.x+pt.z-(i+j+1)*10.f;
        if(k?halfCell<-.003f:halfCell>.003f)continue;
        nearest=t;hit={pt,unit(n)};
      }
      if(nearest<=farT+.001f)return true;
    }
    bool move=tx<tz;
    enter=farT;
    if(move){i+=sx;tx+=10.f*ix;}else{j+=sz;tz+=10.f*iz;}
  }
  return false;
}
__device__ V diffuse(Hit q){
  if(q.p.y<.01f)return {.014f,.052f,.074f};
  float snow=sat((q.p.y-225.f)*.0035f)*sat((q.n.y-.26f)*1.9f);
  float green=(1-sat((q.p.y-80.f)*.0056f))*sat((q.n.y-.28f)*2.f);
  V base=V{.204f,.198f,.194f}*(1-green)+V{.043f,.101f,.08f}*green;
  return base*(1-snow)+V{.78f,.835f,.90f}*snow;
}
__device__ V environment(V d){
  float y=sat(d.y);
  return V{.29f,.497f,.86f}+V{.49f,.327f,.158f}*expf(-3.4f*y);
}
extern "C" __global__ void integrate(const float* h,float4 *output,int batch){
  int index=blockIdx.x*blockDim.x+threadIdx.x;
  if(index>=512*512)return;
  int i=index%512,j=index/512;
  int l=i>0?1:0,r=i<511?1:0,b=j>0?512:0,f=j<511?512:0;
  V n=unit({(h[index-l]-h[index+r])/(10.f*(l+r)),1,
            (h[index-b]-h[index+f])/(10.f*((b+f)/512))});
  V o={10.f*i,h[index]+.065f,10.f*j};
  V light=unit({-.27f,.155f,-1.f}),sum={0,0,0};
  float sol=0;
  for(int t=0;t<8;t++){
    int id=batch*8+t;
    unsigned seed=hash32(index+13u);
    float ru=rand01(seed),rv=rand01(seed);
    seed=hash32(index+id*262144u+54u);
    V sun=disk(light,rand01(seed),rand01(seed),.0075f);
    Hit hit,shade;
    if(!cast(h,o,sun,shade))sol+=1.f;
    float u=ru+(id+.5f)/float(SAMPLES),v=rv+float(__brev((unsigned)id))*2.3283064e-10f;
    V d=disk(n,u-floorf(u),v-floorf(v),1.f),p=o,weight={1,1,1};
    for(int bounce=0;bounce<=BOUNCES;bounce++){
      if(!cast(h,p,d,hit)){sum=sum+weight*environment(d);break;}
      if(bounce==BOUNCES)break;
      weight=weight*diffuse(hit);
      p=hit.p+hit.n*.047f;
      V wi=disk(light,rand01(seed),rand01(seed),.0075f);
      float cosine=dot(wi,hit.n);
      if(cosine>0&&!cast(h,p,wi,shade))sum=sum+weight*V{3.05f,1.85f,.96f}*cosine;
      if(bounce>0){
        float survive=fminf(.96f,fmaxf(.12f,fmaxf(weight.x,fmaxf(weight.y,weight.z))));
        if(rand01(seed)>survive)break;
        weight=weight*(1.f/survive);
      }
      d=disk(hit.n,rand01(seed),rand01(seed),1.f);
    }
  }
  float4 a=output[index];
  output[index]=make_float4(a.x+sum.x,a.y+sum.y,a.z+sum.z,a.w+sol);
}
