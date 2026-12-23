// Offline camera and light pass. Output is RGB24 at 60 fps, frames 0..329.
#include <algorithm>
#include <cmath>
#include <cstdio>
#include <cstdlib>
#include <vector>
using namespace std;
struct V {
 float x,y,z;
 V operator+(V b)const{return{x+b.x,y+b.y,z+b.z};}
 V operator-(V b)const{return{x-b.x,y-b.y,z-b.z};}
 V operator*(float k)const{return{x*k,y*k,z*k};}
 float dot(V b)const{return x*b.x+y*b.y+z*b.z;}
};
float sq(float v){return v*v;}
float sat(float v){return clamp(v,0.f,1.f);}
float ease(float t,float a,float b){float u=sat((t-a)/(b-a));return u*u*(3-2*u);}
float glow(float v){return 1/(1+v*v);}
float edge(float x,float y,float w,float h,float r){
 x=abs(x)-w+r;y=abs(y)-h+r;
 return r-min(0.f,max(x,y))-sqrt(sq(max(x,0.f))+sq(max(y,0.f)));
}
const V blue{12,103,255},ice{148,229,255},base{5,11,24},hinge{0,.108,-1};
#include "decals.h"
bool daylight=false;
// Same lens boundary for the glass material and the beam occlusion pass.
float cameraGlass(float x,float y){
 return edge(x,y-1.987f,.351f,.313f,.141f);
}
struct Shot{
 float t,ca,sa,on,flash,burst,yaw,pitch,focal,cx,cy,ox,oy;
 V eye,right,up,forward,normal,lid;
 float rays[4096];
 Shot(float time,bool phone):t(time){
  float push=ease(t,-.4,1.98),pull=ease(t,2.02,4.45);
  float a=1.666*ease(t,.18,1.65)+.043*glow((t-1.52)*9);
  sa=sin(a);ca=cos(a);normal={0,-ca,sa};lid={0,sa,ca};
  on=ease(t,.84,1.57);flash=glow((t-1.88)*8);
  burst=ease(t,1.36,1.95)*(1-ease(t,2.52,4.26));
  yaw=-.65+.78*push-.13*pull;
  pitch=.48-.425*push+.115*pull;
  float reveal=1-ease(t,-1,.24);
  pitch+=.59*reveal; yaw+=.56*reveal;
  forward={-sin(yaw)*cos(pitch),-sin(pitch),-cos(yaw)*cos(pitch)};
  up={-sin(yaw)*sin(pitch),cos(pitch),-cos(yaw)*sin(pitch)};
  right={cos(yaw),0,-sin(yaw)};
  focal=1.29-.26*push+.34*pull;
  float dist=7.25-4.08*push+(phone?3.13:8.27)*pull;
  dist-=(phone?1.52f:1.74f)*reveal;
  V target{0,.12f+.93f*push,-.98f*push};
  eye=target-forward*dist;
  cx=.5+(phone?0:.224)*pull;
  cy=phone?.45f+.3f*(1-pull):.28125f;
  V origin=hinge+lid*.91-eye;
  ox=cx+focal*origin.dot(right)/origin.dot(forward);
  oy=cy-focal*origin.dot(up)/origin.dot(forward);
  for(int i=0;i<4096;++i){
   float theta=i*6.283185f/4096;
   float v=theta+.055*sin(3*t+theta*4)+.065*t;
   float b=.5+.5*cos(21*v+2*sin(5*v));
   rays[i]=(.12+.33*b+.55*sq(sq(sq(b)))+.14*cos(83*v)+.08*cos(137*v)+.042*cos(369*v))*(.18+.82*sq(cos(theta+(phone?.92f:0.f))));
  }
 }
 // Perspective transform of the live 200px emblem on the outer lid.
 bool projection(int frame) const {
  V center=hinge+lid-normal*.048f-eye;
  if(center.dot(normal)<.015f)return false;
  V origin=center-(V{1,0,0}+lid)*.5f;
  float depth=origin.dot(forward);
  printf("%s[",frame?",":"");
  for(V col : {V{.005,0,0},lid*.005f,origin}){
   float z=col.dot(forward)/depth;
   printf("%.9g,%.9g,%.9g,",cx*z+focal*col.dot(right)/depth,
     cy*z-focal*col.dot(up)/depth,z);
  }
  printf("%.5f]",yaw);
  return true;
 }
 V metal(float x,float s)const{
  float h=.35+.28*cos(2*x+2*yaw)+.9*glow((x+.96+3*yaw)*7)+.64*glow((x-1.35)*15);
  return V{123,155,191}*(s*h);
 }
 V trace(V o,V d,float &near)const{
  V c{};
  float u=(.082-o.y)/d.y;
  V p=o+d*u;
  if(u>0&&edge(p.x,p.z,1.61,1.01,.09)>0){
   near=u;
   float x=p.x,z=p.z;
   c=metal(x,.5)+blue*(on*glow(z*2)*.36);
   if(abs(x)<1.45&&abs(z+.255)<.52){
    float key=edge(remainderf(x+.2, .205),remainderf(z+.255,.15),.095,.065,.02);
    c=c*(key>0?.19:.6);
    if(key>.044&&abs(remainderf(x+.2,.205)+.032)<.009)c=c+ice*.38;
   }
   float pad=edge(x,z-.622,.54,.286,.038);
   if(abs(pad)<.01)c=c*.26;
   if(pad>0)c=c*.82;
  }
  u=(1.01-o.z)/d.z;p=o+d*u;
  if(u>0&&u<near&&abs(p.x)<1.59&&p.y>.009&&p.y<.082){
   near=u;c=metal(p.x,.16+.6*ease(p.y,.01,.077)+.55*glow((p.y-.078)*420));
   if(abs(p.x)<.29&&p.y>.058)c=c*.21;
  }
  u=(copysignf(1.61,o.x)-o.x)/d.x;p=o+d*u;
  if(u>0&&u<near&&abs(p.z)<1&&p.y>.009&&p.y<.082){
   near=u;c=metal(p.z,.42);if(p.z<-.2&&p.z>-.71&&abs(p.y-.046)<.014)c=c*.08;
  }
  float cosI=d.dot(normal);
  u=((hinge-o).dot(normal)+(cosI>0?-.046f:0.f))/cosI;
  p=o+d*u-hinge;
  float x=p.x,y=p.dot(lid),rim=edge(x,y-1,1.6,1,.08);
  if(u<=0||u>=near||rim<0)return c;
  near=u;
  if(cosI>0){
   c=metal(x+y*.43,.36+glow((x+y*.6-1.4)*2)*.45);
   c=vinyl(c,x,y,yaw);
   return c+ice*(.65*glow(rim*130));
  }
  if(rim<.045)return metal(x,.13+1.45*glow((rim-.008)*210))+ice*(.26*glow(rim*65));

  const float glass=cameraGlass(x,y);
  if(glass>-.009f){
   float lip=glow((glass-.003f)*224);
   float occlusion=.60f+.4f*ease(glass,.009f,.059f);
   float wash=glow((y-1.685f)*12);
   float sweep=glow((x+.13f+.65f*(y-1.81f)+yaw)*13);
   float sheen=.08f*sweep+.09f*glow((y-1.932f)*110);
   float reflected=on*(.12f+.11f*burst)*wash;
   return V{17,32,51}*occlusion+blue*reflected+
     ice*(sheen+lip*(.21f+.26f*wash+.06f*on));
  }
  if(rim<.074||y<.105)return V{6,9,14};
  float r=hypotf(x,y-.91),v=y-.91;
  float wave=v+.4+.105*cos(3*x+t*1.7)+.073*sin(5*x-2*t);
  float bands=0;
  for(int k=0;k<8;k++)bands+=glow((wave+k*(.018+.007*x))*155)*(1-.104*k);
  return V{3,8,18}+(blue*(on*(.9*glow(r*1.9)+.54*glow(wave*8)))+ice*(on*(bands*.35+glow(r*6))))*(daylight?.39f:1.f);
 }
 V pixel(float x,float y)const{
  V d=forward*focal+right*(x-cx)+up*(cy-y);
  float near=999;
  V c=trace(eye,d,near);
  float dx=x-ox,dy=y-oy,r=sqrt(dx*dx+dy*dy);
  bool sky=near==999;
  const V frost{216,233,249};
  if(daylight&&sky){
   c=frost;
   if(d.y<0){
    V floor=eye-d*(eye.y/d.y);
    float shadow=glow(max(0.f,abs(floor.x)-1.37f)*3.7)*glow(max(0.f,abs(floor.z)-.95f)*4);
    c=frost*(1-.34*shadow);
    float reflectionDistance=999;
    V reflected=trace({eye.x,-eye.y,eye.z},{d.x,-d.y,d.z},reflectionDistance);
    if(reflectionDistance<999){
     float mix=.27*glow((floor.z-1)*1.6);
     c=c*(1-mix)+reflected*mix;
    }
   }
  }else if(sky){
   c=base+blue*((.12+.36*on)*glow(4*r));
   if(d.y<0){
    V floor=eye-d*(eye.y/d.y);
    float z=floor.z;
    float haze=glow((z+1)*.8)*glow(floor.x*.47);
    c=c+blue*((.31+.41*on)*haze+glow((z+1)*7)*.26);
    V reflected=trace({eye.x,-eye.y,eye.z},{d.x,-d.y,d.z},near);
    if(near<999)c=c*.23+reflected*(.36*glow((z-1)*1.48));
    if(z<1.1&&z>-1&&abs(floor.x)<1.64)c=c*.14;
   }
  }
  float lidY=(eye+d*near-hinge).dot(lid);
  bool strip=!sky&&cameraGlass(eye.x+d.x*near,lidY)>=-.009f;
  V material=c;
  if(on>0&&!strip){

   float ang=atan2f(dy,dx);
   float shaft=rays[int(ang*651.8986+4096)&4095];
   float f=glow(r*(16-12.5*burst));
   float light=on*((.32+burst*1.07)*shaft*f+glow(r*26)*1.6+glow(dy*520)*glow(dx*5)*1.4);
   c=c+blue*(light*1.42+flash*1.7*f)+ice*(light*.65+glow(r*70)*2+flash*f*1.74);
   if(burst>.02){
    // Moving points on the radial shafts accelerate toward the lens.
    float layer=ang*13+sin(ang*5);
    float fan=powf(max(0.f,cos(layer)),24);
    float sweep=fmodf(1.5f*t+cos(3*ang)+4,1.f);
    float trail=glow((r-.68f*sq(sweep))*24);
    c=c+ice*(burst*fan*trail*1.55);

    for(int k=0;k<7;k++){
     float a=k*.897f+.23f*sin(k*31+t*2);
     float z=dx*cos(a)+dy*sin(a);
     if(z<=0)continue;
     float w=dx*sin(a)-dy*cos(a);
     if(abs(w)>.09)continue;
     float q=z*84+k*32+floorf(t*14)*.74;
     float dist=w-(.038*sin(q*.41)+.012*sin(q*1.91)+.004*sin(q*5.6))*sat(z*6);
     float b=burst*glow(z*2.64)*(.55+.45*sin(k*91+t*28));
     c=c+ice*(b*(2*glow(dist*1200)+.54*glow(dist*240)))+blue*(b*glow(dist*60));
    }
   }
  }
  if(daylight){
    V beams=c-material;
    float exposure=.13+.32*burst;
    if(sky)c=material-V{130,61,7}*(burst*sat(beams.z/460));
    else c=material+V{min(112.f,beams.x*exposure),min(153.f,beams.y*exposure),min(149.f,beams.z*exposure)};
  }
  if(!daylight&&cx>.52&&dx<0)c=base+(c-base)*(1-ease(cx,.52,.724)*.91*ease(-dx,.18,.39));
  V bg=daylight?frost:base;
  return bg+(c-bg)*(ease(min(x,1-x),0,.045)*ease(min(y,(cy>.4f?cy*2+.10f:.5625f)-y),0,.078));
 }
};
int main(int argc,char**argv){
 comic.load("comic.rgb",736,736);hand.load("hand.rgb",630,630);fatec.load("fatec.rgb",416,173);
 bool phone=atoi(argv[1]);int w=phone?720:1280,h=phone&&argc==2?1152:720;daylight=getenv("DAY")!=nullptr;
 if(getenv("POSE")){
  printf("[");
  for(int i=0;i<120;i++)if(!Shot(i/60.f-1,phone).projection(i))break;
  printf("]");
  return 0;
 }
 vector<unsigned char> bytes(w*h*3);
 for(int i=argc>2?atoi(argv[2]):0;i<330;++i){
  Shot s(i/60.f-1,phone);
  fprintf(stderr,"%d %.6f %.6f\n",i,s.ox,s.oy);
  #pragma omp parallel for schedule(dynamic,8)
  for(int j=0;j<h;j++)for(int k=0;k<w;k++){
   V c=s.pixel((k+.5f)/w,(j+.5f)/w);
   if(i<98){
    V sum{};
    for(float a:{.17f,.5f,.83f})for(float b:{.17f,.5f,.83f})
      sum=sum+s.pixel((k+a)/w,(j+b)/w);
    c=sum*(1.f/9);
   }
   int ix=(j*w+k)*3;
   for(float v:{c.x,c.y,c.z})bytes[ix++]=clamp(v+.5f,0.f,255.f);
  }
  fwrite(bytes.data(),1,bytes.size(),stdout);
  if(argc>2)break;
 }
}
