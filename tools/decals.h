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

bool bolt(float u,float v){
 const float X[]={.61,.04,.45,.32,.98,.58},Y[]={0,.55,.55,1,.35,.35};
 bool inside=false;
 for(int i=0,j=5;i<6;j=i++)
  if((Y[i]>v)!=(Y[j]>v) && u<X[i]+(v-Y[i])*(X[j]-X[i])/(Y[j]-Y[i]))inside=!inside;
 return inside;
}
V vinyl(V c,float x,float y,float yaw){
 float sheen=glow((x+.45*y+2*yaw)*7);
 V ink{};
 for(int i=0;i<3;i++){
  float X=x-.012f*i,Y=y-.014f*i;
  float a=X+.96,b=Y-.71;
  float u=(a-.16*b)/1.04+.5,v=(b+.16*a)/1.04+.5;
  float r=hypotf(u-.5,v-.5);
  if(r<.48)ink=r>.449?V{250,250,250}:comic.sample(u,v);
  else if(bolt(X/.59+.5,(Y-1)/.82+.5))ink=V{255,201,26};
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
