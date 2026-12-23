// Sample supplied artwork in lid coordinates. The white die-cut border
// is part of the hand texture, so only the surrounding gray is discarded.
struct Texture {
 int w,h;
 vector<unsigned char> data;
 void load(const char* name,int width,int height){
  w=width;h=height;data.resize(w*h*3);
  FILE* f=fopen(name,"rb");
  if(!f || fread(data.data(),1,data.size(),f)!=data.size())exit(2);
  fclose(f);
 }
 V sample(float u,float v)const{
  int i=3*(int(sat(u)*(w-1))+w*int(sat(v)*(h-1)));
  return V{float(data[i]),float(data[i+1]),float(data[i+2])};
 }
} comic,hand,fatec;

// Shared silhouette with the header mark, in a 60 by 100 artboard.
float segment(float x,float y,float a,float b,float c,float d){
 float dx=c-a,dy=d-b;
 float k=sat(((x-a)*dx+(y-b)*dy)/(dx*dx+dy*dy));
 return hypotf(x-a-k*dx,y-b-k*dy);
}
V charge(V metal,float x,float y,float t){
 if(abs(x)>.49||abs(y-1)>.72)return metal;
 float u=x*106+30,v=(y-1)*106+50;
 constexpr float X[]={53,12,23,3,28,12,57,35,48,32};
 constexpr float Y[]={1,40,40,62,55,99,43,47,31,34};
 bool inside=false;
 float edge=200;
 for(int i=0,j=9;i<10;j=i++){
  if((Y[i]>v)!=(Y[j]>v) && u<X[i]+(v-Y[i])*(X[j]-X[i])/(Y[j]-Y[i]))inside=!inside;
  edge=min(edge,segment(u,v,X[i],Y[i],X[j],Y[j]));
 }
 float flash=glow((v-130*(t+.94f))*.068);
 float grain=.5f+.5f*sin(1.3*u+.77*v+2*sin(.9*v)+sin(v*.4+u*1.4));
 const V gold{255,177,14},hot{255,240,151};
 if(inside){
  float core=min(segment(u,v,51,3,23,42),min(segment(u,v,23,42,41,48),segment(u,v,41,48,12,99)));
  return gold*(.78+.19*grain)+hot*(.78*glow(edge*1.2)+.55*glow(core*.52)+.47*flash);
 }
 float sparks=0;
 for(int i=0;i<6;i++){
  float side=i%2?1:-1;
  float a=(i*17)%61+18,dx=side*(u-(31-(a-50)*.46f));
  if(dx<4||dx>36)continue;
  float dy=v-a-(i%3-1)*.66f*dx-1.65f*sin(.53f*dx+i)-.84f*sin(dx*1.3f+i);
  sparks+=glow(dy*2)*glow((dx-17)*.07)*glow((a-130*(t+.95f))*.05);
 }
 float fade=ease(abs(x),.49,.33)*ease(abs(y-1),.72,.51);
 return metal+(gold*(.46*glow(edge*.24)+.19*glow(edge*.08)+.43*flash*glow(edge*.15))+hot*(sparks*2))*fade;
}
V vinyl(V c,float x,float y,float yaw,float time){
 c=charge(c,x,y,time);
 float sheen=glow((x+.45*y+2*yaw)*7);
 V ink{};
 for(int i=0;i<3;i++){
  float X=x-.012f*i,Y=y-.014f*i;
  float a=X+.96,b=Y-.71;
  float u=(a-.16*b)/1.04+.5,v=(b+.16*a)/1.04+.5;
  float r=hypotf(u-.5,v-.5);
  if(r<.48)ink=r>.449?V{250,250,250}:comic.sample(u,v);

  else {
   a=X-.98;b=Y-.62;
   u=(a+.09*b)/1.04+.5;v=(b-.09*a)/.51+.5;
   if(edge(u-.5,v-.5,.5,.5,.06)>0)ink=fatec.sample((u-.5)*1.06+.5,(v-.5)*1.23+.5);
   else {
    a=X-.89;b=Y-1.41;
    u=(a-.19*b)/.95+.5;v=(b+.19*a)/.95+.5;
    if(u<0||u>1||v<0||v>1)continue;
    ink=hand.sample(u,v);
    if(abs(ink.x-ink.y)<12&&ink.x>170&&ink.x<247)continue;
   }
  }
  if(i)return c*(i==1?.25:.67);
  return ink*(.87+.1*sheen)+V{42,47,53}*sheen;
 }
 return c;
}
