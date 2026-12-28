// SPDX-FileCopyrightText: 2026 Folkex
// SPDX-License-Identifier: MIT
// Rasterise the upper envelope, then gather refracted flux at the first receiver.
__device__ int cell(int x,int y){return y*W+x;}
__device__ bool valid(int x,int y){return x>=0 && y>=0 && x<W && y<H;}
__device__ float heightAt(const float *h,float x,float y){
  int i=(int)x,j=(int)y;
  if(i<0||j<0||i>=W-1||j>=H-1)return -64.f;
  int k=cell(i,j);
  float tx=x-i,ty=y-j;
  return (1-ty)*((1-tx)*h[k]+tx*h[k+1])+ty*((1-tx)*h[k+W]+tx*h[k+W+1]);
}
extern "C" __global__ void upper(const float *a, float *z, const int *count){
  int i=blockIdx.x*blockDim.x+threadIdx.x;
  if(i>=*count)return;
  const float *p=a+9*i;
  float x0=(p[0]-X0)/DX-.5f,y0=(p[1]-Y0)/DX-.5f;
  float x1=(p[3]-X0)/DX-.5f,y1=(p[4]-Y0)/DX-.5f;
  float x2=(p[6]-X0)/DX-.5f,y2=(p[7]-Y0)/DX-.5f;
  float u=x1-x0,v=y1-y0,r=x2-x0,s=y2-y0,den=u*s-v*r;
  if(den<=1.e-9f)return;
  int l=max(0,(int)ceilf(fminf(x0,fminf(x1,x2)))),h=min(W-1,(int)floorf(fmaxf(x0,fmaxf(x1,x2))));
  int b=max(0,(int)ceilf(fminf(y0,fminf(y1,y2)))),t=min(H-1,(int)floorf(fmaxf(y0,fmaxf(y1,y2))));
  for(int y=b;y<=t;y++)for(int x=l;x<=h;x++){
    float c=((x-x0)*s-(y-y0)*r)/den,d=((y-y0)*u-(x-x0)*v)/den;
    if(c>=-1.e-5f && d>=-1.e-5f && c+d<=1.00001f){
      float value=p[2]+(p[5]-p[2])*c+(p[8]-p[2])*d;
      atomicMax((int*)(z+cell(x,y)),__float_as_int(value+64.f));
    }
  }
}
extern "C" __global__ void focus(const float *z,const float *bed,const float *slope,const float *white,float *flux){
  int i=blockIdx.x*blockDim.x+threadIdx.x;
#ifdef PRISM
  if(i>=3*H*W)return;
  const int band=i/(H*W);
  i-=band*H*W;
  flux+=band*H*W;
  const float index=band==0?REF0:(band==1?REF1:REF2);
  const float extinction=band==0?LOSS0:(band==1?LOSS1:LOSS2);
#else
  if(i>=H*W)return;
  const float index=1.333f,extinction=.255f;
#endif
  int x=i%W,y=i/W;
  if(z[i]<-3.05f || bed[i]>=z[i]-.028f || bed[i]<-14.f || x<4 || y<4 || x>=W-4 || y>=H-4)return;
  // Reject light hidden by the upstream crest or a local rock.
  for(float l=.055f;l<10.f;l+=.049f+.029f*l){
    int a=(int)(x-LX*l/DX+.5f), b=(int)(y-LY*l/DX+.5f);
    if(!valid(a,b))break;
    int k=cell(a,b);
    if(fmaxf(z[k],bed[k])>z[i]-LZ*l+.018f)return;
  }
  for(int q=0;q<4;q++){
    float fx=x+(q&1?.25f:-.25f),fy=y+(q&2?.25f:-.25f);
    float nx=-heightAt(slope,fx,fy),ny=-heightAt(slope+W*H,fx,fy);
    float inv=rsqrtf(1.f+nx*nx+ny*ny);
    nx*=inv;ny*=inv;
    float lx=LX+(q&2?.44f:-.44f)*SUN,ly=LY,lz=LZ+(q&1?.44f:-.44f)*SUN;
    float nl=rsqrtf(lx*lx+ly*ly+lz*lz);lx*=nl;ly*=nl;lz*=nl;
    float ci=-(nx*lx+ny*ly+inv*lz);
    if(ci<.003f)continue;
    const float eta=1.f/index;
    float ct=sqrtf(1-eta*eta*(1-ci*ci));
    float s=(eta*ci-ct)/(eta*ci+ct),p=(ci-eta*ct)/(ci+eta*ct);
    float trans=1-.5f*(s*s+p*p);
    float a=eta*ci-ct;
    float rx=eta*lx+a*nx,ry=eta*ly+a*ny,rz=eta*lz+a*inv;
    if(rz>=-.04f)continue;
    float h=heightAt(z,fx,fy);
    if(fabsf(h-z[i])>.14f)continue;
    float last=0;
    for(float t=.026f;t<12.f;t+=.032f+t*.018f){
      float tx=fx+t*rx/DX, ty=fy+t*ry/DX;
      if(tx<1||tx>W-2||ty<1||ty>H-2)break;
      int j=cell((int)(tx+.5f),(int)(ty+.5f));
      if(h+t*rz>bed[j]){
        if(t>.09f && h+t*rz>z[j]+.045f)break;
        last=t;continue;
      }
      float hi=t,lo=last;
      for(int it=0;it<6;it++){
        float mid=.5f*(hi+lo);
        if(h+mid*rz>heightAt(bed,fx+mid*rx/DX,fy+mid*ry/DX))lo=mid;
        else hi=mid;
      }
      tx=fx+hi*rx/DX;ty=fy+hi*ry/DX;
      int ix=(int)tx,iy=(int)ty;
      if(ix<1||ix>=W-2||iy<1||iy>=H-2)break;
      float edge=fminf(1.f,fminf(fminf(x,W-1-x),fminf(y,H-1-y))*.024f);
      float a1=fminf(1.15f,ci/inv)*trans*expf(-extinction*hi)*edge*(1.f-.87f*white[i])*.25f;
      float kx=tx-ix,ky=ty-iy;
      atomicAdd(flux+cell(ix,iy),a1*(1-kx)*(1-ky));
      atomicAdd(flux+cell(ix+1,iy),a1*kx*(1-ky));
      atomicAdd(flux+cell(ix,iy+1),a1*(1-kx)*ky);
      atomicAdd(flux+cell(ix+1,iy+1),a1*kx*ky);
      break;
    }
  }
}
