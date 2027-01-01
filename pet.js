/* Buzzget. Copyright (c) 2026 Chayodom-Tommy. All rights reserved. See LICENSE */
/* สัตว์ประจำแอป: clay animals drawn by one small WebGL shader (no library). Each animal sets its own ears, tail, face and colours. */
const PETS=['dog','cat','rabbit','bear','panda','pig','bee'];
/* what it can wear, one for each savings goal reached: 1 sprout 2 bow 3 glasses 4 scarf 5 party hat 6 crown */
const WEARS=[1,2,3,4,5,6];
const PETSHADER=`precision highp float;
#if PET==1
#define COAT vec3(.66,.66,.78)
#define CREAM vec3(1.,.96,.93)
#define EARC vec3(.60,.60,.73)
#define MZ vec3(0.,.12,.50)
#define MR vec3(.17,.115,.13)
#define NP vec3(0.,.19,.625)
#define NR vec3(.046,.033,.03)
#define NOSE vec3(.93,.42,.46)
#define MF .55
#define SC .97
#elif PET==2
#define COAT vec3(1.,.90,.90)
#define CREAM vec3(1.,.97,.95)
#define EARC vec3(1.,.88,.88)
#define MZ vec3(0.,.13,.50)
#define MR vec3(.15,.12,.12)
#define NP vec3(0.,.20,.617)
#define NR vec3(.044,.032,.03)
#define NOSE vec3(.95,.42,.48)
#define MF .54
#define SC .86
#elif PET==3
#define COAT vec3(.76,.50,.34)
#define CREAM vec3(1.,.88,.74)
#define EARC vec3(.70,.44,.29)
#define MZ vec3(0.,.11,.54)
#define MR vec3(.21,.15,.15)
#define NP vec3(0.,.195,.688)
#define NR vec3(.070,.050,.045)
#define NOSE vec3(.10,.055,.05)
#define MF .58
#define SC .90
#elif PET==4
#define COAT vec3(1.,.98,.97)
#define CREAM vec3(1.,.98,.97)
#define EARC vec3(.20,.18,.26)
#define MZ vec3(0.,.11,.54)
#define MR vec3(.20,.145,.14)
#define NP vec3(0.,.195,.678)
#define NR vec3(.062,.044,.04)
#define NOSE vec3(.08,.06,.08)
#define MF .58
#define SC .90
#elif PET==5
#define COAT vec3(1.,.68,.70)
#define CREAM vec3(1.,.80,.80)
#define EARC vec3(.97,.54,.58)
#define MZ vec3(0.,.10,.47)
#define MR vec3(.16,.13,.12)
#define NP vec3(0.,.17,.60)
#define NR vec3(.15,.12,.09)
#define NOSE vec3(.98,.55,.60)
#define MF .50
#define SC .98
#elif PET==6
#define COAT vec3(1.,.74,.22)
#define CREAM vec3(1.,.93,.74)
#define EARC vec3(.20,.115,.075)
#define MZ vec3(0.,.12,.44)
#define MR vec3(.14,.10,.10)
#define NP vec3(0.,.22,.60)
#define NR vec3(.03,.02,.02)
#define NOSE vec3(.20,.115,.075)
#define MF .45
#define SC .90
#else
#define COAT vec3(.93,.62,.36)
#define CREAM vec3(1.,.93,.82)
#define EARC vec3(.74,.43,.24)
#define MZ vec3(0.,.12,.57)
#define MR vec3(.20,.155,.19)
#define NP vec3(0.,.205,.745)
#define NR vec3(.078,.056,.05)
#define NOSE vec3(.075,.045,.06)
#define MF .60
#define SC 1.
#endif
#if PET==0
#define HEAD vec3(.56,.49,.47)
#define CHK .23
#elif PET==1
#define HEAD vec3(.57,.455,.46)
#define CHK .225
#elif PET==2
#define HEAD vec3(.50,.475,.47)
#define CHK .215
#elif PET==3
#define HEAD vec3(.56,.50,.47)
#define CHK .24
#elif PET==4
#define HEAD vec3(.60,.51,.475)
#define CHK .245
#elif PET==5
#define HEAD vec3(.54,.475,.47)
#define CHK .23
#elif PET==6
#define HEAD vec3(.56,.49,.47)
#define CHK .23
#endif
uniform vec2 R;uniform vec4 A,B,C,E;uniform float D;
#define YAW A.x
#define PH A.y
#define WK A.z
#if PET==6
#define SIT 0.
#else
#define SIT A.w
#endif
#define HOP B.x
#define SQ B.y
#define HY B.z
#define HP B.w
#define TILT C.x
#define BLINK C.y
#define WAG C.z
#define TNG C.w
#define ROLL E.x
#define TK E.y
#define UP E.z
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float el(vec3 p,vec3 r){float a=length(p/r),b=length(p/(r*r));return a*(a-1.)/b;}
float cap(vec3 p,vec3 a,vec3 b,float r){vec3 q=p-a,d=b-a;return length(q-d*clamp(dot(q,d)/dot(d,d),0.,1.))-r;}
float sm(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
#if PET==2
#define HT vec3(0.,.72,.30)
#define HR .34
#elif PET==1
#define HT vec3(0.,.77,.14)
#define HR .06
#else
#define HT vec3(0.,.765,.14)
#define HR .08
#endif
#if PET==3||PET==4||PET==0
#define GZ .615
#else
#define GZ .60
#endif
#if ACC==3||ACC==6
#define ACCSH (m>6.5&&m<8.5)
#else
#define ACCSH false
#endif
#if PET==6
#define SWG 0.
#else
#define SWG WAG
#endif
float id;vec3 HQ,BQ,EQ,AQ,PQ;float FT,LG;
float map(vec3 p){
  p/=SC;p.y-=HOP;p.y/=SQ;p.xz*=sqrt(SQ);
#if PET==3
  p.xy=rot(sin(PH)*.12*WK)*p.xy;
#elif PET==4
  /* rolls head over heels in a ball */
  p.y-=.70-.16*TK*abs(sin(ROLL));p.yz=rot(ROLL)*p.yz;p.y+=.70;
#elif PET==5
  p.xz=rot(sin(PH)*.13*WK)*p.xz;
#endif
  float s=p.x<0.?-1.:1.,pa=PH+(s>0.?0.:3.1416),sw=sin(pa)*WK,lfa=max(0.,cos(pa))*WK,lba=max(0.,-cos(pa))*WK,bob=0.,HA=0.,CR=.355,CA=-.42,d;
  vec3 HO,CP,GP,b;
#if PET==0
  /* dog: four sturdy legs, trots */
  bob=abs(sin(PH))*.05*WK;
  b=p-vec3(0.,.62-.10*SIT+bob,-.06-.10*SIT);b.yz=rot(.62*SIT)*b.yz;BQ=b;
  d=el(b,vec3(.38,.37,.52));
  /* legs */
  float fz=.27-.05*SIT;
  vec3 ff=vec3(.20*s,.11+max(0.,cos(PH+(s>0.?0.:3.1416)))*.10*WK,fz+sw*.20+.03);
  float leg=cap(p,vec3(.20*s,.50,fz),ff,.125);
  vec3 bf=vec3((.21+.09*SIT)*s,.11+max(0.,-cos(PH+(s>0.?0.:3.1416)))*.10*WK,-.36-sw*.20+.42*SIT);
  leg=min(leg,cap(p,vec3(.21*s,.50-.14*SIT,-.36+.10*SIT),bf,.13));
  FT=min(length(p-ff-vec3(0.,-.01,.05)),length(p-bf-vec3(0.,-.01,.05)));
  leg=sm(leg,FT-.145,.06);
  if(SIT>.01)leg=sm(leg,el(p-vec3(.29*s,.30,-.22),vec3(.19,.25,.30)*SIT+.001),.08);
  LG=leg;d=sm(d,leg,.10);
  vec3 t=p-vec3(0.,.80-.34*SIT+bob,-.52-.06*SIT);t.xy=rot(WAG)*t.xy;t.yz=rot(-.7*D)*t.yz;
  float tl=cap(t,vec3(0.),vec3(0.,.24,-.12),.11);tl=sm(tl,cap(t,vec3(0.,.24,-.12),vec3(0.,.40,.02),.115),.08);tl=sm(tl,length(t-vec3(0.,.36,.13))-.10,.08);
  d=sm(d,tl,.06);
  HO=vec3(0.,1.02+bob*1.3+.06*SIT-.10*D,.22-.10*SIT);CP=vec3(0.,.93+bob+.04*SIT-.06*D,.14-.08*SIT);CA=-.42+.25*SIT;GP=vec3(0.,.77+bob+.05*SIT-.05*D,.56-.05*SIT);
#elif PET==1
  /* cat: long and slim, paws in one line, tail held high; rests as a loaf with its paws tucked in */
  bob=abs(sin(PH))*.016*WK;
  b=p-vec3(0.,mix(.60,.35,SIT)+bob,-.14);BQ=b;
  d=el(b,mix(vec3(.265,.255,.50),vec3(.40,.34,.50),SIT));
  d=sm(d,el(p-vec3(0.,mix(.65,.41,SIT)+bob,.18),mix(vec3(.25,.28,.25),vec3(.34,.33,.28),SIT)),.16);
  float lx=.145-.012*WK;
  vec3 ff=mix(vec3(lx*s,.08+lfa*.08,.25+sw*.25),vec3(.15*s,.10,.40),SIT),bf=mix(vec3(lx*s,.08+lba*.08,-.46-sw*.23),vec3(.26*s,.14,-.30),SIT);
  float leg=min(cap(p,vec3(.13*s,mix(.50,.24,SIT),.22),ff,.082),cap(p,vec3(.14*s,mix(.50,.24,SIT),-.44),bf,.088));
  FT=min(length(p-ff-vec3(0.,-.005,.035)),length(p-bf-vec3(0.,-.005,.035)));leg=sm(leg,FT-.100,.05);LG=leg;d=sm(d,leg,.08);
  float tw=WAG*.55;
  vec3 a0=mix(vec3(0.,.68+bob,-.58),vec3(.12,.22,-.56),SIT),a1=mix(vec3(.10+tw*.2,.92-.3*D,-.80),vec3(.46,.12,-.42),SIT),a2=mix(vec3(.30+tw*.6,1.22-.5*D,-.80),vec3(.55,.10,-.04),SIT),a3=mix(vec3(.56+tw,1.40-.6*D,-.66),vec3(.47,.10,.28+tw*.12),SIT);
  float tl=cap(p,a0,a1,.078);tl=sm(tl,cap(p,a1,a2,.074),.06);tl=sm(tl,cap(p,a2,a3,.070),.06);d=sm(d,tl,.05);
  HO=vec3(0.,mix(.97,.70,SIT)+bob*.5-.08*D,mix(.34,.28,SIT));CP=vec3(0.,HO.y-.09,HO.z-.10);CR=.30;GP=vec3(0.,HO.y-.25,mix(.53,.57,SIT));
#elif PET==2
  /* rabbit: big haunches, long hind feet, small front paws; stretches out in the air, stands up on its hind legs to rest */
  float ar=clamp(HOP/.26,0.,1.)*(1.-SIT);
  b=p-mix(vec3(0.,.40,-.20),vec3(0.,.38,-.08),SIT);BQ=b;
  d=el(b,mix(vec3(.37,.36,.41),vec3(.41,.39,.37),SIT));
  vec3 ch=mix(vec3(0.,.52+.05*ar,.12+.06*ar),vec3(0.,.68,.0),SIT);d=sm(d,el(p-ch,mix(vec3(.28,.29,.31),vec3(.30,.36,.28),SIT)),.16);
  vec3 th=mix(vec3(.27*s,.29,-.18),vec3(.30*s,.26,-.02),SIT),hf=mix(vec3(.24*s,.075,.0),vec3(.20*s,.20,-.66),ar);hf=mix(hf,vec3(.27*s,.08,.20),SIT);
  float leg=el(p-th,vec3(.155,.22,.25));leg=sm(leg,cap(p,th,hf,.085),.06);
  vec3 fq=p-hf;fq.yz=rot(-1.0*ar)*fq.yz;leg=sm(leg,el(fq,vec3(.105,.078,.25)),.05);
  vec3 fp=mix(mix(vec3(.15*s,.075,.36),vec3(.14*s,.36,.70),ar),vec3(.115*s,.60+.02*WAG,.37),SIT);
  float ap=cap(p,vec3(.17*s,ch.y+.02,ch.z+.15),fp,.074);ap=sm(ap,length(p-fp)-.088,.04);LG=min(leg,ap);FT=min(length(fq*vec3(1.,1.,.5)),length(p-fp));
  d=sm(d,leg,.07);d=sm(d,ap,.05);
  d=min(d,length(p-mix(vec3(0.,.46,-.64),vec3(0.,.26,-.46),SIT))-.155);
  HO=mix(vec3(0.,.90+.04*ar,.26+.07*ar),vec3(0.,1.08,.10),SIT)-vec3(0.,.08*D,0.);CP=HO-vec3(0.,.09,.08);CR=.30;GP=mix(vec3(0.,.67+.04*ar,.52+.06*ar),vec3(0.,.86-.06*D,.40),SIT);
#elif PET==3
  /* bear: walks upright on two feet, swaying; sits down on its bottom with its soles out */
  bob=abs(sin(PH))*.03*WK;float by=mix(.62,.43,SIT)+bob;
  b=p-vec3(0.,by,-.04);BQ=b;
  d=el(b,vec3(.45,.45,.40));d=sm(d,el(b-vec3(0.,.30,.02),vec3(.34,.27,.30)),.15);
  vec3 ft=mix(vec3(.21*s,.09+lfa*.11,.08+sw*.19),vec3(.31*s,.17,.47),SIT);PQ=p-ft;
  float leg=cap(p,vec3(.21*s,mix(.34,.20,SIT),mix(0.,.08,SIT)),ft-vec3(0.,0.,.05),.15);leg=sm(leg,el(PQ,mix(vec3(.15,.095,.21),vec3(.16,.17,.10),SIT)),.05);
  vec3 hnd=mix(vec3(.55*s,by-.02,.14-sw*.26),vec3(.40*s,by-.05,.38),SIT);hnd=mix(hnd,vec3((.66+.04*sin(WAG*4.))*s,by+.78,.14),UP);
  float arm=cap(p,vec3(.34*s,by+.31,.02),hnd,.105);arm=sm(arm,length(p-hnd)-.128,.05);
  LG=min(leg,arm);FT=9.;d=sm(d,leg,.09);d=sm(d,arm,.05);d=sm(d,length(p-vec3(0.,by-.20,-.43))-.11,.05);
  HO=vec3(0.,by+.52-.08*D,.10);CP=vec3(0.,by+.43-.05*D,.04);CA=-.20;CR=.33;GP=vec3(0.,by+.25-.05*D,.43);
#elif PET==4
  /* panda: round as a ball, sits and eats bamboo */
  float by=mix(mix(.58,.44,SIT),.50,TK);
  b=p-vec3(0.,by,-.05);BQ=b;
  d=el(b,vec3(.48,.45,.43));
  vec3 ft=mix(mix(vec3(.24*s,.09,.10),vec3(.34*s,.17,.46),SIT),vec3(.27*s,.30,.38),TK);PQ=p-ft;
  float leg=cap(p,vec3(.24*s,by-.20,.05),ft-vec3(0.,0.,.05),.15);leg=sm(leg,el(PQ,mix(vec3(.15,.095,.20),vec3(.165,.175,.105),max(SIT,TK))),.05);
  float et=UP*(1.-TK);
  vec3 hnd=mix(mix(vec3(.52*s,by-.04,.14),vec3(.42*s,by+.0,.38),SIT),vec3(.26*s,.62,.46),TK);hnd=mix(hnd,s>0.?vec3(.27,by+.36,.66):vec3(-.24,by+.10,.50),et);
  float arm=cap(p,vec3(.36*s,by+.27,.04),hnd,.112);arm=sm(arm,length(p-hnd)-.130,.05);
  LG=min(leg,arm);FT=9.;d=sm(d,leg,.07);d=sm(d,arm,.04);d=sm(d,length(p-vec3(0.,by-.18,-.47))-.11,.05);
  HO=mix(vec3(0.,by+.49-.08*D,.10),vec3(0.,.62,.08),TK);HA=.55*TK+.05*et;CP=vec3(0.,by+.42-.05*D,.04);CA=-.20;CR=.34;GP=mix(vec3(0.,by+.24-.05*D,.46),vec3(0.,by+.10,.42),TK);
#elif PET==5
  /* pig: a barrel on four short legs, quick little steps; flops down on its belly */
  bob=abs(sin(PH))*.035*WK;float by=mix(.51,.33,SIT)+bob;
  b=p-vec3(0.,by,-.14);BQ=b;
  d=el(b,mix(vec3(.43,.40,.57),vec3(.48,.33,.59),SIT));
  vec3 ff=mix(vec3(.23*s,.085+lfa*.07,.20+sw*.12),vec3(.33*s,.09,.44),SIT),bf=mix(vec3(.24*s,.085+lba*.07,-.46-sw*.12),vec3(.45*s,.09,-.46),SIT);
  float leg=min(cap(p,vec3(.23*s,mix(.36,.20,SIT),.16),ff,.105),cap(p,vec3(.24*s,mix(.36,.20,SIT),-.42),bf,.11));
  FT=min(length(p-ff-vec3(0.,-.01,.02)),length(p-bf-vec3(0.,-.01,.02)));leg=sm(leg,FT-.120,.04);LG=leg;d=sm(d,leg,.08);
  vec3 t=p-vec3(0.,by+.17,-.68);t.xy=rot(WAG)*t.xy;
  float tl=cap(t,vec3(0.),vec3(.05,.08,-.10),.035);tl=sm(tl,cap(t,vec3(.05,.08,-.10),vec3(-.05,.15,-.12),.034),.03);tl=sm(tl,cap(t,vec3(-.05,.15,-.12),vec3(.04,.20,-.16),.03),.03);
  d=sm(d,tl,.03);
  HO=vec3(0.,mix(.80,.58,SIT)+bob*.6-.05*D,mix(.34,.38,SIT));CP=HO-vec3(0.,.07,.14);CR=.33;GP=vec3(0.,HO.y-mix(.20,.27,SIT),mix(.56,.80,SIT));
#else
  /* bee: an egg that hangs under the head, a sting, and three pairs of small legs */
b=p-vec3(0.,.92,-.02);b.yz=rot(.16+1.15*WK)*b.yz;b.y+=.36;BQ=b;
  float eg=1.+.36*smoothstep(.0,-.48,b.y);d=el(vec3(b.x*eg,b.y,b.z*eg),vec3(.40,.46,.38))*.8;
  float sk=clamp(-(b.y+.43)/.15,0.,1.);float sg=(length(vec3(b.x,b.y+.43+.15*sk,b.z+.03*sk))-mix(.070,.010,sk))*.8;
  d=sm(d,sg,.03);LG=9.;FT=9.;
  HO=vec3(0.,1.02-.10*D,.22);CP=vec3(0.,.93-.06*D,.14);GP=vec3(0.,.735+.25*WK-.05*D,.475-.55*WK);
#endif
  vec3 q=p-HO;
  q.xz=rot(HY)*q.xz;q.yz=rot(HP+HA+.22*D)*q.yz;q.xy=rot(TILT)*q.xy;HQ=q;
  vec3 h=vec3(abs(q.x),q.yz);
  d=sm(d,el(q-vec3(0.,.30,.12),HEAD),.12);
  d=sm(d,length(h-vec3(.27,.14,.32))-CHK,.18);
  d=sm(d,el(q-MZ,MR),.10);
  id=0.;
  /* ears */
  float flap=.12*sin(PH*2.)*WK+HOP*1.6;
#if PET==1
  vec3 e=h-vec3(.31,.62,.05);e.xy=rot(-.10-.6*D-flap*.3)*e.xy;float k=clamp(e.y/.34,0.,1.);
  float er=(length(vec3(e.x,e.y-.34*k,e.z*1.6))-mix(.185,.03,k))*.72;
#elif PET==2
  vec3 e=h-vec3(.17,.66,.02);e.xy=rot(-.13-1.0*D-flap*.35)*e.xy;e.yz=rot(-.9*clamp(HOP/.26,0.,1.)*(1.-SIT))*e.yz;e.z+=e.y*e.y*.22*(.4+D);float k=clamp(e.y/.60,0.,1.);
  float er=(length(vec3(e.x,e.y-.60*k,e.z*1.5))-mix(.085,.115,smoothstep(0.,.6,k)))*.75;
#elif PET==3||PET==4
  vec3 e=h-vec3(.42,.66-.05*D,.05);float er=el(e,vec3(.175,.175,.115));
#elif PET==6
  vec3 e=h-vec3(.25,.66,.12);e.xy=rot(-.40-.75*D-flap*.18)*e.xy;e.yz=rot(-.12)*e.yz;
  float er=cap(e,vec3(0.,.0,0.),vec3(-.015,.17,.02),.028);er=sm(er,cap(e,vec3(-.015,.17,.02),vec3(.05,.31,.07),.026),.03);er=sm(er,length(e-vec3(.07,.34,.085))-.072,.03);
#elif PET==5
  vec3 e=h-vec3(.33,.64,.12);e.xy=rot(.42+.4*D+flap*.4)*e.xy;e.yz=rot(-.55)*e.yz;float k=clamp(e.y/.26,0.,1.);
  float er=(length(vec3(e.x,e.y-.26*k,e.z*1.9))-mix(.15,.03,k))*.62;
#else
  vec3 e=h-vec3(.43,.62,.06);e.xy=rot(.62-.34*D+flap)*e.xy;
  float er=el(e-vec3(.02,-.24,.02),vec3(.095,.30,.19));er=sm(er,length(e-vec3(0.,-.04,.02))-.10,.08);
#endif
  EQ=e;if(er<d)id=5.;d=sm(d,er,.035);
#if PET==6
  /* two pairs of wings, beating with WAG */
  vec3 wv=vec3(abs(p.x),p.yz)-vec3(.10,.90,-.26);wv.xz=rot(.30)*wv.xz;vec3 w1=wv,w3=wv;
  w1.xy=rot(.66+WAG*.95-.75*D)*w1.xy;w3.xy=rot(.02+WAG*.65-.35*D)*w3.xy;
  float wg=el(w1-vec3(.50,0.,0.),vec3(.47,.255,.050));wg=min(wg,el(w3-vec3(.36,0.,-.03),vec3(.34,.18,.045)));
  if(wg<d){d=wg;id=9.;AQ=w1.y*w1.y<w3.y*w3.y?w1-vec3(.50,0.,0.):(w3-vec3(.36,0.,0.))*1.38;}
#endif
#if PET==6
  vec3 lv=vec3(abs(b.x),b.yz);float sl=sin(PH*.6+(s>0.?0.:1.3))*.05*WK+.02*sin(WAG*3.);
  float lg=min(min(cap(lv,vec3(.27,.10,.24),vec3(.375,.03+sl,.37),.050),cap(lv,vec3(.30,-.06,.20),vec3(.415,-.145-sl,.30),.050)),cap(lv,vec3(.24,-.21,.18),vec3(.325,-.31+sl,.27),.048));
  lg=min(lg,min(min(length(lv-vec3(.385,.02+sl,.38)),length(lv-vec3(.425,-.155-sl,.31))),length(lv-vec3(.332,-.322+sl,.278)))-.066);
  if(lg<d)id=5.;d=sm(d,lg,.025);
#endif
  /* collar and coin */
  vec3 c=p-CP;c.yz=rot(CA)*c.yz;
#if ACC==4
  float co=(length(vec2(length(c.xz*vec2(1.,1.02))-CR-.015,c.y*.74))-.115);AQ=c;if(co<d){d=co;id=7.;}
  vec3 sc=p-GP-vec3(.20,-.07,-.05);sc.xy=rot(-.16+SWG*.10+sin(PH)*.12*WK)*sc.xy;sc.yz=rot(-.22)*sc.yz;
  vec3 sb=abs(sc)-vec3(.075,.17,.018);float tl2=length(max(sb,0.))+min(max(sb.x,max(sb.y,sb.z)),0.)-.028;if(tl2<d){d=tl2;id=8.;AQ=sc;}
#else
  float co=length(vec2(length(c.xz*vec2(1.,1.02))-CR,c.y))-.055;if(co<d){d=co;id=2.;}
#endif
  vec3 g=p-GP;g.xy=rot(sin(PH)*.25*WK+SWG*.25)*g.xy;
#if ACC==2
  g.y-=.055;g.z-=.01;vec3 w2=vec3(abs(g.x),g.yz);float bw=(length(vec3(w2.x-.135,w2.y,w2.z*1.7)/vec3(1.25,mix(.62,1.12,clamp(w2.x/.24,0.,1.)),1.))-.098)*.6;
  if(bw<d){d=bw;id=7.;AQ=g;}float kn=el(g,vec3(.052,.062,.06));if(kn<d){d=kn;id=8.;}
#elif ACC!=4
  float cn=max(length(g.xy)-.115,abs(g.z)-.022)-.018;if(cn<d){d=cn;id=3.;}
#endif
#if PET==4
  if(UP>.05&&TK<.5){vec3 ba=vec3(.40,by+.10,.62),bz=vec3(.06,by+.62,.90);float bm=cap(p,ba,bz,.050*UP),u2=dot(p-ba,bz-ba)/dot(bz-ba,bz-ba);bm-=.012*smoothstep(.06,.0,abs(fract(u2*3.)-.5))*UP;vec3 bl=p-mix(ba,bz,.30)-vec3(.13,.10,.02);bl.xy=rot(.75)*bl.xy;bm=min(bm,el(bl,vec3(.17,.055,.03)*UP+.001));if(bm<d){d=bm;id=9.;}}
#endif
  /* face */
#if PET==5
  vec3 w=q-NP;float n=max(length(w.xy*vec2(1.,1.2))-.125,abs(w.z)-.05)-.03;
#elif PET==6
  float n=9.;
#else
  float n=el(q-NP,NR);
#endif
  if(n<d){d=n;id=6.;}
  float ey=el(h-vec3(.215,.30,PET==4?.562:.535),vec3(.078,.092*BLINK+.008,.055));if(ey<d){d=ey;id=1.;}
  /* on the head */
#if ACC==1||ACC==5||ACC==6
  vec3 t6=q-HT;t6.yz=rot(HR)*t6.yz;
#endif
#if ACC==1
  float st=cap(t6,vec3(0.,-.06,0.),vec3(0.,.17,0.),.024);if(st<d){d=st;id=8.;}
  vec3 lf=vec3(abs(t6.x)-.125,t6.y-.225,t6.z);lf.xy=rot(.42)*lf.xy;float le=el(lf,vec3(.145,.052,.085));if(le<d){d=le;id=7.;AQ=lf;}
#elif ACC==5
  t6.xy=rot(.16)*t6.xy;float hk=clamp(t6.y/.34,0.,1.),hd=max((length(t6.xz)-mix(.205,.012,hk))*.88,max(-t6.y-.05,t6.y-.34))-.012;if(hd<d){d=hd;id=7.;AQ=t6;}
  float pm=length(t6-vec3(0.,.35,0.))-.062;if(pm<d){d=pm;id=8.;}
#elif ACC==6
  float an=atan(t6.x,t6.z),tp=.085+.10*pow(abs(cos(an*2.5)),1.4),rr=.215+.10*t6.y;
  float cr=max(abs(length(t6.xz)-rr)-.020,max(-t6.y-.06,t6.y-tp))*.62-.010;if(cr<d){d=cr;id=7.;AQ=vec3(an,t6.y,tp);}
#endif
#if ACC==3
  vec3 gl=h-vec3(.212,.305,GZ);gl.xz=rot(-.22)*gl.xz;float rg=length(vec2(length(gl.xy)-.142,gl.z))-.021;
  rg=min(rg,cap(q,vec3(-.075,.335,GZ+.02),vec3(.075,.335,GZ+.02),.018));rg=min(rg,cap(h,vec3(.345,.325,GZ-.05),vec3(.485,.34,.30),.017));if(rg<d){d=rg;id=7.;}
#endif
#if PET==6
#define TO el(q-vec3(0.,.088-.012*TNG,.560),vec3(.046,.044*TNG+.008,.035))
#else
#define TO el(q-vec3(0.,(PET==5?-.075:.005)-.05*TNG,MZ.z+.085-(PET==5?.02:0.)),vec3(.072,.085*TNG+.01,.035))
#endif
  if(TNG>.02){float to=TO;if(to<d){d=to;id=4.;}}
  return d*SC;
}
vec3 nrm(vec3 p){vec2 e=vec2(.004,-.004);return normalize(e.xyy*map(p+e.xyy)+e.yyx*map(p+e.yyx)+e.yxy*map(p+e.yxy)+e.xxx*map(p+e.xxx));}
void main(){
  vec2 u=(gl_FragCoord.xy*2.-R)/R.y;
  vec3 ro=vec3(0.,1.55,6.2),rd=normalize(vec3(u*.246,-1.));rd.yz=rot(.105)*rd.yz;
  float cy=cos(YAW),sy=sin(YAW);mat2 Y=mat2(cy,sy,-sy,cy);
  vec3 o=ro,r=rd;o.xz=Y*o.xz;r.xz=Y*r.xz;
  float t=4.4,md=9.,mt=0.;bool hit=false;
  for(int i=0;i<64;i++){float d=map(o+r*t);float k=d/t;if(k<md){md=k;mt=t;}if(d<.002){hit=true;break;}t+=d*.85;if(t>8.2)break;}
  float px=.246*2.6/R.y,al=hit?1.:1.-smoothstep(0.,px,md);
  vec3 col=vec3(0.);
  if(al>.01){
    vec3 p=o+r*(hit?t:mt),n=nrm(p);map(p);float m=id;vec3 q=HQ,b=BQ;float ft=FT;vec3 h=vec3(abs(q.x),q.yz);
    vec3 a=COAT,aq=AQ;
    if(m<.5){
      float w=smoothstep(.10,-.05,el(q-MZ+vec3(0.,.04,.05),MR+vec3(.10,.05,.09)));
#if PET!=2&&PET!=5
      w=max(w,smoothstep(.06,-.03,el(h-vec3(.28,.10,.38),vec3(.20,.17,.22)))*(PET==3?0.:1.));
#endif
#if PET==0
      w=max(w,smoothstep(.055,.03,length((h-vec3(.165,.50,.50))*vec3(1.,1.4,.6))));
#endif
#if PET==1
      w=max(w,smoothstep(.10,-.04,el(b-vec3(0.,.0,.42),vec3(.17,.24,.20))));
#elif PET==3
      w=max(w,smoothstep(.07,-.05,el(b-vec3(0.,-.02,.34),vec3(.27,.31,.20))));
#elif PET==0
      w=max(w,smoothstep(.10,-.04,el(b-vec3(0.,-.22,.24),vec3(.26,.24,.40))));
#endif
#if PET==0||PET==1
      w=max(w,smoothstep(PET==1?.15:.20,PET==1?.11:.15,ft));
#endif
#if PET==2||PET==1
#endif
#if PET==6
      w=0.;
#endif
      a=mix(COAT,CREAM,w);
#if PET==6
float bs=smoothstep(-.12,.12,sin((b.y+.055)*16.5))*step(q.y,-.10)*smoothstep(.19,.15,b.y);a=mix(a,vec3(.20,.115,.075),max(bs,smoothstep(-.42,-.44,b.y)));
#endif
#if PET==1
      float st1=smoothstep(.035,.015,abs(h.x-.0))+smoothstep(.035,.015,abs(h.x-.13));if(q.z>-.1)a=mix(a,vec3(.47,.47,.62),clamp(st1,0.,1.)*smoothstep(.50,.58,q.y));
      a=mix(a,vec3(.47,.47,.62),smoothstep(.55,.85,sin(b.z*19.+.6))*smoothstep(.02,.16,b.y)*step(b.z,.12)*step(q.y,-.05)*smoothstep(.05,.09,LG));
#endif
#if PET==4
      a=mix(a,vec3(.20,.18,.26),max(smoothstep(.05,.005,LG),smoothstep(.13,.19,b.y)*smoothstep(-.02,-.06,q.y)));
      a=mix(a,vec3(.62,.50,.56),max(SIT,TK)*smoothstep(1.,.86,min(length((PQ-vec3(0.,-.035,0.)).xy/vec2(.075,.065)),min(length((PQ-vec3(0.,.075,0.)).xy)/.033,length((vec3(abs(PQ.x),PQ.yz)-vec3(.075,.045,0.)).xy)/.033)))*smoothstep(.05,.08,PQ.z)*step(LG,.03));
      vec3 ep=h-vec3(.225,.275,.50);ep.xy=rot(-.5)*ep.xy;a=mix(a,vec3(.27,.24,.34),smoothstep(1.,.86,length(ep/vec3(.125,.165,.22))));
#endif
#if PET==3
      a=mix(a,vec3(.93,.70,.56),SIT*smoothstep(1.,.86,min(length((PQ-vec3(0.,-.035,0.)).xy/vec2(.075,.065)),min(length((PQ-vec3(0.,.075,0.)).xy)/.033,length((vec3(abs(PQ.x),PQ.yz)-vec3(.075,.045,0.)).xy)/.033)))*smoothstep(.05,.08,PQ.z)*step(LG,.03));
#endif
#if PET==5
      a=mix(a,vec3(.90,.46,.50),smoothstep(.17,.13,ft));
#endif
      a=mix(a,vec3(1.,.50,.50),.5*smoothstep(.10,.02,length((h-vec3(.38,.145,.50))*vec3(1.,1.35,.5))));
#if PET==6
      float mx=abs(h.x),ly=q.y-(.135+4.2*mx*mx);if(q.z>.42&&h.x<.115)a=mix(a,vec3(.30,.14,.09),smoothstep(.016,.005,abs(ly)));
      a=mix(a,vec3(1.,.42,.36),.55*smoothstep(.12,.03,length((h-vec3(.36,.165,.48))*vec3(1.,1.35,.5))));
#elif PET==5
      float mx=abs(h.x),ly=q.y-(-.045+1.6*mx*mx);if(q.z>.42&&h.x<.14)a=mix(a,vec3(.45,.16,.20),smoothstep(.015,.005,abs(ly)));
#else
      float mx=abs(h.x-.055),ly=q.y-(.075+7.2*mx*mx);
      if(q.z>MF&&h.x<.13)a=mix(a,vec3(.25,.11,.10),smoothstep(.014,.004,abs(ly)));
      if(q.z>MF&&q.y<NP.y-.03&&q.y>.075)a=mix(a,vec3(.25,.11,.10),smoothstep(.011,.003,h.x));
#endif
    }else if(m<1.5)a=vec3(.075,.045,.06);
    else if(m<2.5)a=vec3(.30,.70,.44);else if(m<3.5)a=vec3(1.,.80,.36);else if(m<4.5)a=vec3(.98,.50,.52);
    else if(m<5.5){a=EARC;
#if PET==1
      a=mix(a,vec3(1.,.66,.68),smoothstep(.095,.07,abs(EQ.x)+EQ.y*.26)*step(0.,EQ.z)*step(.02,EQ.y));
#elif PET==2
      a=mix(a,vec3(1.,.62,.66),smoothstep(.066,.045,abs(EQ.x))*step(0.,EQ.z)*smoothstep(.02,.10,EQ.y)*smoothstep(.66,.58,EQ.y));
#elif PET==3
      a=mix(a,CREAM,smoothstep(.115,.09,length(EQ.xy))*step(0.,EQ.z));
#endif
    }else if(PET==4&&m>8.5){a=mix(vec3(.34,.68,.26),vec3(.55,.82,.36),clamp(n.y,0.,1.));
    }else if(m>8.5){float wr=length(aq.xy/vec2(.47,.255));a=mix(vec3(.78,.92,1.),vec3(1.,1.,1.),smoothstep(.55,.95,wr));
    }else if(m>6.5){
#if ACC==1
      a=m<7.5?mix(vec3(.36,.74,.36),vec3(.58,.88,.46),smoothstep(.012,.0,abs(aq.y))):vec3(.42,.68,.34);
#elif ACC==2
      a=m<7.5?vec3(.97,.40,.50):vec3(.86,.28,.40);
#elif ACC==3
      a=vec3(.20,.14,.13);
#elif ACC==4
      float sr=m<7.5?atan(aq.x,aq.z)*2.55:aq.y*9.+1.2;a=mix(vec3(.93,.36,.34),vec3(1.,.93,.84),smoothstep(-.12,.12,sin(sr*3.)-.35));
#elif ACC==5
      a=m<7.5?mix(vec3(.50,.68,.98),vec3(1.,.88,.42),smoothstep(-.1,.1,sin(aq.y*34.+atan(aq.x,aq.z)*1.))):vec3(1.,.55,.62);
#elif ACC==6
      a=vec3(1.,.76,.24);float jx=abs(fract(aq.x*2.5/3.14159+.5)-.5);a=mix(a,vec3(.93,.28,.36),smoothstep(1.,.75,length(vec2(jx/.13,(aq.y-.012)/.030))));
#endif
    }else{a=NOSE;
#if PET==5
      vec2 ns=vec2(abs(q.x)-.052,q.y-NP.y);a=mix(a,vec3(.62,.24,.30),smoothstep(1.,.8,length(ns/vec2(.026,.042)))*step(NP.z,q.z));
#endif
    }
    vec3 L=vec3(-.50,.72,.62),V=-r;L.xz=Y*L.xz;L=normalize(L);
    float nl=dot(n,L),df=smoothstep(-.35,1.,nl);
    float sh=1.,st=.06;for(int i=0;i<9;i++){float d=map(p+n*.02+L*st);sh=min(sh,.5+.5*d/(.16*st+.02));if(sh<0.)break;st+=clamp(d,.05,.25);}sh=smoothstep(0.,1.,max(sh,0.));
    float ao=clamp(.35+map(p+n*.12)/.12*.65,0.,1.)*clamp(.5+map(p+n*.35)/.35*.5,0.,1.);
    float fr=pow(1.-max(dot(n,V),0.),3.);vec3 H=normalize(L+V);float sp=pow(max(dot(n,H),0.),(m>.5&&m<1.5)||(m>2.5&&m<3.5)||(m>5.5&&m<6.5)||ACCSH?60.:14.);
    col=a*(vec3(1.18,1.05,.92)*df*mix(.45,1.,sh)+vec3(.42,.45,.47)*(.6+.4*n.y)*ao+vec3(.16,.10,.06)*(.5-.5*n.y));
    if(PET==6&&m>8.5)col=mix(col,a*1.02,.5);
    col+=a*fr*.45*ao;col+=sp*(m>.5&&m<1.5?.9:m>2.5&&m<3.5?.7:ACCSH?.55:m>5.5&&m<6.5?(PET==5?.12:.6):.07);
    if(m>.5&&m<1.5&&q.y>.25&&BLINK>.5)col+=smoothstep(.028,.017,length(h.xy-vec2(.195,.34)))*.95;
    col=col/(1.+.18*dot(col,vec3(.33)));col=pow(clamp(col,0.,1.),vec3(.4545));col=mix(col,col*col*(3.-2.*col),.35);
  }
  /* shadow on the floor */
  float fl=-ro.y/rd.y;vec3 f=ro+rd*fl;vec3 g=f;g.xz=Y*g.xz;float w=1./(1.+HOP*2.5),sd=rd.y<0.?exp(-dot(g.xz*vec2(2.1,1.45)*w,g.xz*vec2(2.1,1.45)*w)*1.5)*.34*w:0.;
  gl_FragColor=vec4(col*al+vec3(.10,.20,.14)*sd*(1.-al),al+sd*(1.-al));
}`;
const petGL=c=>{
  const g=c.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false,powerPreference:'low-power',preserveDrawingBuffer:!!window.__keep});if(!g)return null;
  let P=null,u;g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);
  const load=(kind,acc=0)=>{const N=g.createProgram();
    for(const[k,x]of[[g.VERTEX_SHADER,'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'],[g.FRAGMENT_SHADER,`#define PET ${Math.max(0,PETS.indexOf(kind))}\n#define ACC ${acc|0}\n`+PETSHADER]]){const h=g.createShader(k);g.shaderSource(h,x);g.compileShader(h);if(!g.getShaderParameter(h,g.COMPILE_STATUS)){console.warn(g.getShaderInfoLog(h));return false}g.attachShader(N,h)}
    g.bindAttribLocation(N,0,'p');g.linkProgram(N);if(!g.getProgramParameter(N,g.LINK_STATUS))return false;if(P)g.deleteProgram(P);P=N;g.useProgram(P);u=Object.fromEntries([...'RABCDE'].map(n=>[n,g.getUniformLocation(P,n)]));return true};
  const draw=s=>{g.viewport(0,0,c.width,c.height);g.uniform2f(u.R,c.width,c.height);g.uniform4f(u.A,s.yaw+(s.tw||0),s.ph,s.wk,s.sit);g.uniform4f(u.B,s.hop,s.sq,s.hy,s.hp);g.uniform4f(u.C,s.tilt,s.blink,s.wag,s.tng);g.uniform1f(u.D,s.sad);g.uniform4f(u.E,s.roll||0,s.tk||0,s.up||0,0);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT);g.drawArrays(g.TRIANGLES,0,3)};
  return{load,draw}};
