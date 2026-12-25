/* ---------- mapa em 3D ----------
   Maquete feita com as mesmas posições do mapa desenhado. WebGL puro, sem biblioteca.
   Só é montada quando o cliente chega perto do mapa. Sem suporte, fica o desenho. */
let quer3d=!(navigator.connection?.saveData),M3=null;
const LUG3={pedra:[196,96,118],campo:[121,6,301],camping:[62,10,772],entrada:[256,20,790],salao:[190,30,432],palco:[166,24,508],hotel:[-16,24,680],mirante:[214,8,614],quiosque:[262,20,388],banheiros:[196,34,534],chuveiros:[196,34,500],cozinha:[222,34,456],vagas:[314,12,508]};
const suave=(a,b,v)=>{v=Math.max(0,Math.min(1,(v-a)/(b-a)));return v*v*(3-2*v)};
const chao=(x,z)=>24*suave(222,282,x)*suave(655,560,z)+16*suave(348,400,x)*suave(700,600,z)-16*suave(560,720,z)+26*suave(178,90,z)-7*suave(20,-55,x);

function cena3d(){
 const V=[];let ox=0,oy=0,oz=0,co=1,se=0,s=5;
 const r=()=>(s=(s*16807)%2147483647)/2147483647;
 const cor=h=>typeof h==="string"?[1,3,5].map(i=>parseInt(h.substr(i,2),16)/255):h;
 const em=(x,z,g=0,y=chao(x,z))=>{ox=x;oy=y;oz=z;co=Math.cos(g*Math.PI/180);se=Math.sin(g*Math.PI/180)};
 const P=([x,y,z])=>[ox+x*co-z*se,oy+y,oz+x*se+z*co];
 const tri=(a,b,c,k)=>{a=P(a);b=P(b);c=P(c);k=cor(k);const u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[c[0]-a[0],c[1]-a[1],c[2]-a[2]];let n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];const l=Math.hypot(...n)||1;n=n.map(q=>q/l);for(const p of[a,b,c])V.push(...p,...n,...k)};
 const quad=(a,b,c,d,k)=>{tri(a,b,c,k);tri(a,c,d,k)};
 const caixa=(x,y,z,w,h,d,k,topo=k)=>{const a=x-w/2,b=x+w/2,e=z-d/2,f=z+d/2,t=y+h;quad([a,y,f],[b,y,f],[b,t,f],[a,t,f],k);quad([b,y,e],[a,y,e],[a,t,e],[b,t,e],k);quad([b,y,f],[b,y,e],[b,t,e],[b,t,f],k);quad([a,y,e],[a,y,f],[a,t,f],[a,t,e],k);quad([a,t,f],[b,t,f],[b,t,e],[a,t,e],topo)};
 /* viga entre dois pontos do terreno */
 const viga=(a,b,e,k)=>{const d=[b[0]-a[0],b[2]-a[2]],l=Math.hypot(...d)||1,n=[-d[1]/l*e/2,d[0]/l*e/2];em(0,0,0,0);const q=(p,s1,h)=>[p[0]+n[0]*s1,p[1]+h,p[2]+n[1]*s1];quad(q(a,1,0),q(b,1,0),q(b,1,e),q(a,1,e),k);quad(q(b,-1,0),q(a,-1,0),q(a,-1,e),q(b,-1,e),k);quad(q(a,1,e),q(b,1,e),q(b,-1,e),q(a,-1,e),k)};
 const telhado=(x0,x1,d,y,h,k,k2,emp)=>{quad([x0,y,d],[x1,y,d],[x1,y+h,0],[x0,y+h,0],k);quad([x1,y,-d],[x0,y,-d],[x0,y+h,0],[x1,y+h,0],k2);for(const[x,i]of[[x0+2,0],[x1-2,1]]){const a=[x,y,-d+2],b=[x,y,d-2],c=[x,y+h-1,0];i?tri(b,a,c,emp):tri(a,b,c,emp)}
  quad([x1,y,d],[x0,y,d],[x0,y+h-1,0],[x1,y+h-1,0],"#5a3526");quad([x0,y,-d],[x1,y,-d],[x1,y+h-1,0],[x0,y+h-1,0],"#5a3526")};
 const cone=(x,y,z,R,h,n,k,g=0)=>{for(let i=0;i<n;i++){const a=(i+g)/n*2*Math.PI,b=(i+1+g)/n*2*Math.PI;tri([x+Math.cos(b)*R,y,z+Math.sin(b)*R],[x+Math.cos(a)*R,y,z+Math.sin(a)*R],[x,y+h,z],k)}};
 const f=(1+Math.sqrt(5))/2,IV=[[-1,f,0],[1,f,0],[-1,-f,0],[1,-f,0],[0,-1,f],[0,1,f],[0,-1,-f],[0,1,-f],[f,0,-1],[f,0,1],[-f,0,-1],[-f,0,1]].map(v=>v.map(q=>q/1.902)),IF=[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]];
 const copa=(x,y,z,R,h,k)=>{const j=IV.map(v=>{const m=.86+r()*.28;return[x+v[0]*R*m,y+v[1]*h*m,z+v[2]*R*m]}),c=cor(k);for(const[a,b,d]of IF){const m=.94+r()*.12;tri(j[a],j[b],j[d],c.map(q=>q*m))}};

 /* pedra: domo largo com a cabeça arredondada no alto */
 em(200,38,0,8);{const N=38,A=20,H=172,pt=(i,j)=>{const t=j/A,a=i/N*2*Math.PI,q=Math.sin(a*2+1)*.05+Math.sin(a*3+t*4)*.03+Math.sin(a*7+t*11)*.012;return[Math.cos(a)*t*(170+q*300)+t*(1-t)*20,H*Math.pow(Math.max(0,1-Math.pow(t,1.75)),.92)*(1+q*t*1.4)-t*t*6,Math.sin(a)*t*(96+q*140)]};
  for(let j=0;j<A;j++)for(let i=0;i<N;i++){const a=pt(i,j),b=pt(i+1,j),c=pt(i+1,j+1),d=pt(i,j+1),t=j/A,v=suave(.62,.98,t+Math.sin(i*.9)*.07+r()*.08)*.9+(1-suave(.08,.42,t+Math.sin(i*1.7)*.07))*.55+(r()>.86?.35:0),m=.9+r()*.13-([4,11,12,17,26,33].includes(i)&&t>.15+i%3*.12&&t<.75?.13:0),k=[.53,.465,.40].map((q,w)=>(q+([.36,.47,.29][w]-q)*Math.min(1,v))*m);if(j)tri(a,b,c,k);tri(a,c,d,k)}
  copa(18,H+3,-2,23,19,"#85776a");copa(-14,H-4,2,9,6,"#5d7345")}
 em(0,0,0,0);

 /* chalés: tijolo, telha de barro e varanda virada para a rua de terra */
 for(const c of chales){const w=c.ad?20:27;em(c.x,c.y);caixa(4,-6,0,w*2-6,7.500,25,"#8d8a82");caixa(5,1,0,w*2-12,11,21,"#b5613f","#7a3f2a");telhado(-w+7,w+3,14,11.500,8.500,"#c26a45","#a85536","#b5613f");
  quad([-w+5,10,13],[-w+9,11.500,13],[-w+9,11.500,-13],[-w-7,9,-13],"#a85536");quad([-w-7,8.600,13],[-w+9,11.600,13],[-w+9,11.600,-13],[-w-7,8.600,-13],"#b9603d");caixa(-w+1,-6,0,14,7,25,"#a19d94");
  for(const z of[-11.500,11.500])caixa(-w-5,1,z,1.300,8,1.300,"#5b3d29");for(const y of[3,5])caixa(-w-5,y,-6.500,.9,.9,10,"#6f4c33"),caixa(-w-5,y,8,.9,.9,7,"#6f4c33");
  caixa(-w+10.700,1,1,.8,8,7,"#ffe3a0");caixa(-w+10.500,1,1,.8,8,.7,"#5b3d29");caixa(5,4.500,10.400,7,5,.8,"#ffe3a0");
  if(c.ad){quad([w-1,.8,4],[w+16,-1,4],[w+16,-1,11],[w-1,.8,11],"#e6eaea")}}

 /* salão, cozinha e palco: telhado curvo de duas alturas */
 {const bz=(p,t)=>{const u=1-t;return[0,1].map(i=>u*u*u*p[0][i]+3*u*u*t*p[1][i]+3*u*t*t*p[2][i]+t*t*t*p[3][i])},A=[[230,360],[176,380],[138,434],[160,538]],M=[[245,392],[196,412],[170,450],[184,532]],B=[[260,424],[210,456],[198,492],[206,530]],N=18,g=4,y=(p,h)=>[p[0],g+h,p[1]],R="#a83a36",R2="#93302d";em(0,0,0,0);
  for(let i=0;i<N;i++){const t=i/N,u=(i+1)/N,a=bz(A,t),a2=bz(A,u),m=bz(M,t),m2=bz(M,u),b=bz(B,t),b2=bz(B,u),palco=t>.62,h=palco?19:12;
   quad(y(a,h),y(a2,h),y(m2,23),y(m,23),"#e9eded");quad(y(m,29),y(m2,29),y(b2,25),y(b,25),"#b7b1a5");quad(y(m,23),y(m2,23),y(m2,29),y(m,29),R2);quad(y(b2,-10),y(b,-10),y(b,25),y(b2,25),R);
   if(palco){quad(y(a,-6),y(a2,-6),y(a2,4),y(a,4),R);quad(y(a,4),y(a2,4),y(m2,4),y(m,4),"#cbb49a");quad(y(m,4),y(m2,4),y(m2,23),y(m,23),"#c4504a")}else{quad(y(a,-6),y(a2,-6),y(a2,12),y(a,12),R);const q=k=>[a[0]+(a2[0]-a[0])*k-.6,a[1]+(a2[1]-a[1])*k-.3];quad(y(q(.18),3),y(q(.82),3),y(q(.82),9),y(q(.18),9),"#f3e3b4")}}
  for(const[t,i]of[[0,0],[1,1]]){const a=bz(A,t),m=bz(M,t),b=bz(B,t),h=i?19:12,q=[[y(a,-10),y(m,-10),y(m,23),y(a,h)],[y(m,-10),y(b,-10),y(b,25),y(m,29)]];for(const w of q)i?quad(...w,R2):quad(w[1],w[0],w[3],w[2],R2)}
  for(const t of[.62,.8,1]){const a=bz(A,t);em(a[0]+1,a[1],0,g);caixa(0,0,0,1.500,19,1.500,"#d7dcdc")}}

 /* campo com alambrado, traves e cerca viva */
 {const C=[[94,206],[214,258],[142,396],[28,338]],p=(a,b,t,h)=>{const x=a[0]+(b[0]-a[0])*t,z=a[1]+(b[1]-a[1])*t;return[x,chao(x,z)+h,z]};
  for(let i=0;i<4;i++){const a=C[i],b=C[(i+1)%4],n=Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])/15);for(let k=0;k<n;k++){const q=p(a,b,k/n,0);em(q[0],q[2]);caixa(0,0,0,1.100,14,1.100,"#f2f4f3");for(const h of[6.500,13])viga(p(a,b,k/n,h),p(a,b,(k+1)/n,h),.8,"#eef1f0")}}
  for(const[a,b]of[[C[0],C[1]],[C[3],C[2]]]){const e=a===C[0]?[-3,7]:[3,-7],q=t=>{const w=p(a,b,t,0);return[w[0]+e[0],w[1],w[2]+e[1]]},u=q(.42),v=q(.58);for(const w of[u,v]){em(w[0],w[2]);caixa(0,0,0,1.300,8,1.300,"#ffffff")}viga([u[0],u[1]+7,u[2]],[v[0],v[1]+7,v[2]],1.300,"#ffffff")}
  for(const[a,b]of[[[218,264],[146,402]],[[146,402],[28,344]],[[216,282],[239,332]],[[204,302],[222,350]],[[181,346],[194,372]]]){const n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/12);for(let k=0;k<n;k++){const q=p(a,b,(k+.5)/n,0);em(q[0]+3,q[2]+3);copa(0,2,0,6.500,4,k%2?"#b7bd45":"#a4b13d")}}}

 /* quiosque, casa do caseiro e recepção */
 em(262,388,62);for(const x of[-17,0,17])for(const z of[-9,9])caixa(x,-4,z,1.500,14,1.500,"#5b3d29");telhado(-21,21,13,10,8,"#c26a45","#a85536","#8a4c33");caixa(0,-4,0,36,4.600,18,"#b9b3a8");
 const casinha=(x,z,g,w,d)=>{em(x,z,g);caixa(0,-5,0,w,16,d,"#ead9bd");telhado(-w/2-3,w/2+3,d/2+3,11,7,"#c26a45","#a85536","#ead9bd");caixa(0,0,d/2+.2,5,8,.6,"#5b3d29");caixa(-w*.3,4,d/2+.2,5,4,.6,"#6f8f9a")};
 casinha(-14,566,42,44,20);casinha(256,790,0,22,16);

 /* mirante de madeira, meia-lua sobre as quaresmeiras */
 {const y=chao(214,598)+3;em(214,600,0,y);for(let i=0;i<10;i++){const a=i/10*Math.PI,b=(i+1)/10*Math.PI,q=(w,h)=>[Math.cos(w)*30,h,Math.sin(w)*27];tri(q(b,0),q(a,0),[0,0,0],"#c08e5c");quad(q(b,-2.500),q(a,-2.500),q(a,0),q(b,0),"#7d5a3a")}
  for(let i=0;i<=10;i++){const a=i/10*Math.PI;em(214+Math.cos(a)*29,600+Math.sin(a)*26,0,y);caixa(0,-20,0,1.500,28,1.500,"#6b4f33");if(i<10){const b=(i+1)/10*Math.PI;for(const h of[4,7.500])viga([214+Math.cos(a)*29,y+h,600+Math.sin(a)*26],[214+Math.cos(b)*29,y+h,600+Math.sin(b)*26],1.100,"#8a6a45")}}}

 /* camping e hotel de barracas */
 for(const[x,z,k]of[[-40,762,"#3d638c"],[-12,772,"#c4533c"],[-30,790,"#f4bd1f"],[56,734,"#c4533c"],[106,772,"#f4bd1f"],[100,797,"#3d638c"],[134,792,"#c4533c"],[14,798,"#f7f6f1"],[18,742,"#3d638c"]]){em(x,z,r()*60);cone(0,0,0,11,11,4,k,.5);tri([4,0,8.200],[-4,0,8.200],[0,7,3.200],"#22332f")}
 for(const[x,z]of[[-34,680],[4,690]]){em(x,z,-12);caixa(0,-4,0,30,6,26,"#a97b4d","#c39763");em(x,z,-12,chao(x,z)+2);for(let i=0;i<10;i++){const a=i/10*2*Math.PI,b=(i+1)/10*2*Math.PI,q=(w,R,h)=>[Math.cos(w)*R,h,Math.sin(w)*R];quad(q(b,11.500,0),q(a,11.500,0),q(a,11,6),q(b,11,6),i===2?"#f4bd1f":"#efe2be");tri(q(b,12.500,6),q(a,12.500,6),[0,17,0],"#f7edd0")}}

 /* carros */
 const carro=(x,z,g,k)=>{em(x,z,g);caixa(0,1.200,0,20,4,9.500,k);caixa(-1,5.200,0,11,3.600,8.500,"#2c3f42",k);for(const a of[-6,6])for(const b of[-4.300,4.300])caixa(a,0,b,4,3,1.400,"#23282a")};
 for(const[x,z,k]of[[-38,262,"#f7f8f8"],[-38,281,"#b5473f"],[-38,300,"#f7f8f8"],[-38,319,"#3d638c"],[-38,338,"#f7f8f8"],[4,262,"#5f7571"],[-6,290,"#f7f8f8"],[-26,232,"#f4bd1f"]])carro(x,z,0,k);
 carro(300,524,90,"#3d638c");carro(326,526,90,"#f7f8f8");

 /* árvores: mata, eucaliptos na base da pedra e quaresmeiras */
 const VD=["#4c8259","#58905f","#3f7650","#6a9a5c"];
 for(const[x,z,t]of ARV){if(z<178){em(x,z);const h=24+r()*16;caixa(0,-3,0,1.800,h*.6,1.800,"#8a7a64");copa(0,h*.72,0,t*.8,h*.42,VD[Math.floor(r()*3)]);continue}em(x,z);const h=t*(.95+r()*.5);copa(0,h*.75,0,t*1.080,h,VD[Math.floor(r()*4)])}
 for(let i=0;i<54;i++){const x=-52+i*8.300,z=128+r()*30+Math.abs(x-190)*-.1;em(x,z);const h=26+r()*18;caixa(0,-4,0,1.800,h*.6,1.800,"#8a7a64");copa(0,h*.7,0,7+r()*3,h*.42,VD[Math.floor(r()*3)])}
 for(const[x,z]of QUA){em(x,z);caixa(0,-2,0,1.600,9,1.600,"#6b5442");copa(0,11,0,8,6.500,["#c777c0","#b663b4","#d58ccd"][Math.floor(r()*3)])}
 for(const[x,z]of[[74,196],[62,223],[50,250],[38,277],[26,304]]){em(x-7,z);copa(0,6,0,7,7,"#7fae55")}
 return new Float32Array(V)}

/* chão: relevo com o desenho do mapa por cima */
function terreno3d(){const V=[],X=46,Z=92,p=(i,j)=>{const x=-60+i*10,z=-70+j*10;return[x,chao(x,z),z]},põe=(a,b,c,k)=>{const u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[c[0]-a[0],c[1]-a[1],c[2]-a[2]],n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],l=Math.hypot(...n);for(const q of[a,b,c])V.push(...q,n[0]/l,n[1]/l,n[2]/l,...k)},T=[-1,0,0],B=[.36,.27,.2];
 for(let j=0;j<Z;j++)for(let i=0;i<X;i++){const a=p(i,j),b=p(i+1,j),c=p(i+1,j+1),d=p(i,j+1);põe(a,d,c,T);põe(a,c,b,T)}
 const lado=(a,b)=>{const c=[b[0],-46,b[2]],d=[a[0],-46,a[2]];põe(a,d,c,B);põe(a,c,b,B)};
 for(let i=0;i<X;i++){lado(p(i,Z),p(i+1,Z));lado(p(i+1,0),p(i,0))}for(let j=0;j<Z;j++){lado(p(X,j+1),p(X,j));lado(p(0,j),p(0,j+1))}
 return new Float32Array(V)}
function pintura3d(){const c=document.createElement("canvas");c.width=1024;c.height=2048;const g=c.getContext("2d"),k=1024/460;g.setTransform(k,0,0,k,60*k,70*k);
 const F=(d,f)=>{g.fillStyle=f;g.fill(new Path2D(d))},S=(d,w,f)=>{g.strokeStyle=f;g.lineWidth=w;g.lineCap=g.lineJoin="round";g.stroke(new Path2D(d))},L=P=>"M"+pts(P);
 g.fillStyle="#4d7a4c";g.fillRect(-60,-70,460,920);
 F("M62 168 250 152 262 140H392L396 480 392 610 330 632 212 622 130 560 14 436 12 340 50 250z","#8db667");
 F("M236 168C262 200 268 300 278 440L300 470 296 560 262 540C236 520 262 440 270 420L246 340C226 290 222 220 236 168z","#94955c");
 F("M276 160C290 138 330 138 346 160 366 190 384 400 388 480 392 540 384 600 336 622L214 616C204 590 204 560 208 520L240 470 262 440 280 470 262 520 268 548C300 572 352 560 352 500 350 470 312 456 296 430 280 360 262 230 276 160z","#cf8f5b");
 F("M284 480h60v62h-60z","#dba774");
 F("M94 206 214 258 142 396 28 338z","#69a34b");F("M94 206 124 219 54 351 28 338zM154 232 184 245 112 381 84 366z","#79b358");S("M94 206 214 258 142 396 28 338z",2.5,"#fff");S("M154 232 84 367",1.5,"#fff");g.beginPath();g.arc(119,300,14,0,7);g.stroke();
 F("M24 350 138 408C136 450 144 500 160 548L120 524 20 420z","#80b957");F("M218 270 244 330 224 366C196 376 170 394 154 420L148 400z","#93c06b");
 S(L(ALAMEDA),18,"#8e8a80");S(L(ALAMEDA),14,"#c1bcae");S("M-60 830C80 820 280 820 400 832",14,"#cf8f5b");S("M228 794 238 824",12,"#cf8f5b");
 F(L(BRITA)+"z","#cfcbc1");S("M2 424 22 432",16,"#c1bcae");S(L(RUA_CASEIRO),9,"#cf8f5b");F(L(CAMPING)+"z","#aac874");
 return c}

function mapa3d(){
 const cx=document.createElement("div");cx.className="m3d";cx.innerHTML=`<canvas tabindex="0" role="img" aria-label="Maquete em 3D do complexo. Use as setas para girar e as teclas mais e menos para aproximar."></canvas><div class="rot"></div><div class="ctl"><button data-m3="+" aria-label="Aproximar">+</button><button data-m3="-" aria-label="Afastar">−</button><button data-m3="0" aria-label="Voltar à vista inicial">${ico("volta")}</button></div>`;
 const cv=cx.firstChild,rot=cx.children[1],gl=cv.getContext("webgl2",{antialias:true,alpha:true,powerPreference:"low-power"});if(!gl)return null;
 const prog=(v,f)=>{const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const h=gl.createShader(t);gl.shaderSource(h,"#version 300 es\nprecision highp float;precision highp sampler2DShadow;\n"+s);gl.compileShader(h);gl.attachShader(p,h)}gl.bindAttribLocation(p,0,"p");gl.bindAttribLocation(p,1,"n");gl.bindAttribLocation(p,2,"c");gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error("3D: "+gl.getProgramInfoLog(p));return p};
 const pS=prog("in vec3 p;uniform mat4 L;void main(){gl_Position=L*vec4(p,1.);}","void main(){}"),
 pC=prog("in vec3 p,n,c;uniform mat4 M,L;out vec3 N,C,W;out vec4 S;void main(){N=n;C=c;W=p;S=L*vec4(p+n*1.2,1.);gl_Position=M*vec4(p,1.);}",
 `in vec3 N,C,W;in vec4 S;uniform sampler2D T;uniform sampler2DShadow D;uniform vec3 sol;out vec4 o;void main(){vec3 n=normalize(N),k=C.r<0.?texture(T,vec2((W.x+60.)/460.,(W.z+70.)/920.)).rgb:C;k=pow(k,vec3(2.2));vec3 s=S.xyz*.5+.5;float l=0.;for(int i=0;i<4;i++)l+=texture(D,vec3(s.xy+vec2(float(i&1)-.5,float(i>>1)-.5)/1400.,s.z-.0012));l=mix(1.,l*.25,step(s.z,1.));float d=max(dot(n,sol),0.)*l;vec3 a=mix(vec3(.24,.21,.19),vec3(.44,.52,.62),n.y*.5+.5);k*=a+vec3(1.18,1.05,.84)*d;o=vec4(pow(min(k,1.),vec3(1./2.2)),1.);}`);
 const monta=a=>{const v=gl.createVertexArray();gl.bindVertexArray(v);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,a,gl.STATIC_DRAW);for(let i=0;i<3;i++){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,3,gl.FLOAT,false,36,i*12)}return[v,a.length/9]};
 const partes=[monta(terreno3d()),monta(cena3d())],pinta=()=>{for(const[v,n]of partes){gl.bindVertexArray(v);gl.drawArrays(gl.TRIANGLES,0,n)}};
 /* contas de câmera */
 const mul=(a,b)=>{const o=new Float32Array(16);for(let i=0;i<4;i++)for(let j=0;j<4;j++)for(let k=0;k<4;k++)o[i*4+j]+=b[i*4+k]*a[k*4+j];return o},sub=(a,b)=>a.map((q,i)=>q-b[i]),nor=a=>{const l=Math.hypot(...a);return a.map(q=>q/l)},cru=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],pto=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
 const olha=(e,t,u)=>{const z=nor(sub(e,t)),x=nor(cru(u,z)),y=cru(z,x);return new Float32Array([x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-pto(x,e),-pto(y,e),-pto(z,e),1])};
 const sol=nor([-.62,.78,.42]),ct=[170,40,390],Ls=mul(new Float32Array([1/520,0,0,0,0,1/520,0,0,0,0,-1/700,0,0,0,0,1]),olha([ct[0]+sol[0]*600,ct[1]+sol[1]*600,ct[2]+sol[2]*600],ct,[0,1,0]));
 /* a luz não muda: a sombra é calculada uma vez só */
 Ls[14]-=600/700;const TS=2048,ds=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,ds);gl.texImage2D(gl.TEXTURE_2D,0,gl.DEPTH_COMPONENT24,TS,TS,0,gl.DEPTH_COMPONENT,gl.UNSIGNED_INT,null);for(const[a,b]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE]])gl.texParameteri(gl.TEXTURE_2D,a,b);
 const fb=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,ds,0);gl.drawBuffers([gl.NONE]);gl.enable(gl.DEPTH_TEST);gl.viewport(0,0,TS,TS);gl.clear(gl.DEPTH_BUFFER_BIT);gl.useProgram(pS);gl.uniformMatrix4fv(gl.getUniformLocation(pS,"L"),false,Ls);pinta();gl.bindFramebuffer(gl.FRAMEBUFFER,null);
 const tx=gl.createTexture();gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,tx);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,pintura3d());gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
 gl.useProgram(pC);const U=n=>gl.getUniformLocation(pC,n);gl.uniformMatrix4fv(U("L"),false,Ls);gl.uniform3fv(U("sol"),sol);gl.uniform1i(U("D"),0);gl.uniform1i(U("T"),1);const uM=U("M");

 const INI={g:-.2,i:.8,z:.86,x:172,y:20,w:428},C={...INI};let W=0,H=0,M,base=1500,pede=0;
 const olho=(d,c=C)=>[c.x+Math.sin(c.g)*Math.cos(c.i)*d,c.y+Math.sin(c.i)*d,c.w+Math.cos(c.g)*Math.cos(c.i)*d];
 const mat=(d,c=C)=>{const f=1/Math.tan(.29),n=d*.15,l=d*3;return mul(new Float32Array([f*H/W,0,0,0,0,f,0,0,0,0,(l+n)/(n-l),-1,0,0,2*l*n/(n-l),0]),olha(olho(d,c),[c.x,c.y,c.w],[0,1,0]))};
 const proj=([x,y,z],m=M)=>{const w=m[3]*x+m[7]*y+m[11]*z+m[15];return[(m[0]*x+m[4]*y+m[8]*z+m[12])/w,(m[1]*x+m[5]*y+m[9]*z+m[13])/w,w]};
 const cantos=[[-60,-10,850],[400,-10,850],[-60,10,-70],[400,20,-70],[214,215,36]];
 const cabe=()=>{for(base=600;base<4000;base+=20){const m=mat(base,INI);if(cantos.every(p=>{const q=proj(p,m);return Math.abs(q[0])<.97&&q[1]<.9&&q[1]>-.97}))break}};
 /* nomes por cima da maquete: os que não cabem ficam escondidos até aproximar */
 const nomes=[["lug","pedra"],...chales.map(c=>["ch",c.n]),...Object.keys(LUG3).filter(k=>k!=="pedra").map(k=>["lug",k])].map(([t,k])=>{const b=document.createElement("button"),c=t==="ch"&&un(k);b.dataset[t]=k;b.textContent=c?k:k==="vagas"?"P":LUGAR[k][0];b.setAttribute("aria-label",c?`Chalé ${k}${c.ad?", adaptado para cadeirantes":""}`:LUGAR[k][0]);if(c)b.className="n";return[b,c?[c.x,chao(c.x,c.y)+25,c.y]:[LUG3[k][0],chao(LUG3[k][0],LUG3[k][2])*(k==="pedra"?0:1)+LUG3[k][1],LUG3[k][2]],,c?[c.x,chao(c.x,c.y)+7,c.y]:null]});
 for(const[t,p]of[["Estacionamento",[-8,8,372]],["Casa do caseiro",[-14,18,566]]]){const b=document.createElement("span");b.textContent=t;nomes.push([b,p])}
 nomes.forEach(n=>rot.append(n[0]));let med=null;
 const desenha3=()=>{pede=0;if(!cx.isConnected||!W)return;M=mat(base*C.z);gl.viewport(0,0,cv.width,cv.height);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.uniformMatrix4fv(uM,false,M);pinta();
  med=med||nomes.map(n=>[n[0].offsetWidth,n[0].offsetHeight]);const ja=[];
  nomes.forEach((n,i)=>{const q=proj(n[1]),[w,h]=med[i],x=(q[0]*.5+.5)*W,y=(.5-q[1]*.5)*H-h/2,cxs=[x-w/2-3,y-h/2-2,x+w/2+3,y+h/2+2];n[2]=[x,y+h/2];if(n[3]){const o=proj(n[3]);n[2]=[(o[0]*.5+.5)*W,(.5-o[1]*.5)*H]}
   const some=x<w/2+2||x>W-w/2-2||y<h/2||y>H-h/2||cxs[2]>W-60&&cxs[3]>H-164||ja.some(o=>cxs[0]<o[2]&&cxs[2]>o[0]&&cxs[1]<o[3]&&cxs[3]>o[1]);n[0].style.visibility=some?"hidden":"";if(!some)ja.push(cxs);n[0].style.transform=`translate(${(x-w/2).toFixed(1)}px,${(y-h/2).toFixed(1)}px)`})};
 const pedir=()=>{pede||(pede=requestAnimationFrame(desenha3))};
 const lim=()=>{C.i=Math.max(.3,Math.min(1.45,C.i));C.z=Math.max(.28,Math.min(1.1,C.z));C.x=Math.max(-20,Math.min(370,C.x));C.w=Math.max(60,Math.min(790,C.w))};
 let anim=0;const parado=matchMedia("(prefers-reduced-motion:reduce)").matches;
 const vai=(alvo,ms=450)=>{cancelAnimationFrame(anim);if(parado){Object.assign(C,alvo);lim();return desenha3()}const de={...C},t0=performance.now(),q=t=>{const k=Math.min(1,(t-t0)/ms),e=1-Math.pow(1-k,3);for(const p in alvo)C[p]=de[p]+(alvo[p]-de[p])*Math.max(0,e);lim();pedir();if(k<1)anim=requestAnimationFrame(q)};anim=requestAnimationFrame(q)};
 const zoom=f=>vai({z:Math.max(.28,Math.min(1.1,C.z*f))},250);
 const arrasta=(dx,dy)=>{const k=base*C.z*.6/H,a=Math.cos(C.g),b=Math.sin(C.g);C.x-=(dx*a+dy*b/Math.sin(C.i))*k;C.w-=(-dx*b+dy*a/Math.sin(C.i))*k};
 const ded=new Map();let andou=0,preso=false;
 cx.addEventListener("pointerdown",e=>{if(e.target.closest(".ctl"))return;cancelAnimationFrame(anim);if(!ded.size)andou=0;ded.set(e.pointerId,[e.clientX,e.clientY])});
 addEventListener("pointermove",e=>{const a=ded.get(e.pointerId);if(!a)return;const dx=e.clientX-a[0],dy=e.clientY-a[1];andou+=Math.abs(dx)+Math.abs(dy);
  if(ded.size===2){const o=[...ded].find(([i])=>i!==e.pointerId)[1],l0=Math.hypot(a[0]-o[0],a[1]-o[1]),l1=Math.hypot(e.clientX-o[0],e.clientY-o[1]);C.z*=l0/Math.max(20,l1);arrasta(dx/2,dy/2)}
  else if(e.shiftKey)arrasta(dx,dy);else{C.g-=dx*.007;if(e.pointerType==="mouse")C.i+=dy*.005}
  ded.set(e.pointerId,[e.clientX,e.clientY]);lim();pedir()});
 for(const t of["pointerup","pointercancel"])addEventListener(t,e=>ded.delete(e.pointerId));
 cx.addEventListener("touchmove",e=>{if(e.touches.length>1)e.preventDefault()},{passive:false});
 cx.addEventListener("wheel",e=>{if(!e.ctrlKey)return;e.preventDefault();C.z*=Math.exp(e.deltaY*.002);lim();pedir()},{passive:false});
 cv.addEventListener("keydown",e=>{const k={ArrowLeft:()=>C.g-=.15,ArrowRight:()=>C.g+=.15,ArrowUp:()=>C.i+=.1,ArrowDown:()=>C.i-=.1,"+":()=>C.z*=.85,"=":()=>C.z*=.85,"-":()=>C.z*=1.18}[e.key];if(k){e.preventDefault();k();lim();pedir()}});
 /* toque no botão, no nome ou direto na maquete; arrastar não abre janela */
 cx.addEventListener("click",e=>{const b=e.target.closest("[data-m3]");if(b){e.stopPropagation();const k=b.dataset.m3;return k==="+"?zoom(.72):k==="-"?zoom(1.39):vai({...INI,g:INI.g+Math.round((C.g-INI.g)/(2*Math.PI))*2*Math.PI},600)}
  if(andou>8&&e.detail){e.stopPropagation();return e.preventDefault()}
  if(e.target===cv){const q=cv.getBoundingClientRect(),x=e.clientX-q.left,y=e.clientY-q.top,p=nomes.filter(n=>n[0].tagName==="BUTTON").map(n=>[n,Math.hypot(n[2][0]-x,n[2][1]-y)]).sort((a,b)=>a[1]-b[1])[0];if(p[1]<34){e.stopPropagation();const d=p[0][0].dataset;d.lug?jLugar(d.lug):jChale(+d.ch)}}},true);
 const mede=()=>{const w=cx.clientWidth,h=cx.clientHeight;if(!w||w===W&&h===H)return;W=w;H=h;const d=Math.min(devicePixelRatio||1,2);cv.width=w*d;cv.height=h*d;med=null;INI.z=C.z=w/h>.9?.96:.86;cabe();desenha3()};
 new ResizeObserver(mede).observe(cx);
 return{el:cx,gl,C,vai,mede,nomes,partes,desenha3,entra(){if(parado)return;Object.assign(C,{g:0,i:1.4});vai({...INI},1300)}}}

/* troca o desenho pela maquete, e volta quando o cliente pede */
let olho3d=null;
function liga3d(){const q=$("#lugar3d");olho3d?.disconnect();if(!q)return;const bt=$("#troca3d"),svg=q.querySelector(".mapa"),pode=typeof WebGL2RenderingContext!=="undefined"&&M3!==false;bt.hidden=!pode;
 const plano=()=>{q.querySelector(".m3d")?.remove();svg.style.display="";$("#dica3d").hidden=true;bt.textContent="Ver em 3D"};
 const monta=()=>{let novo=!M3;if(novo)try{M3=mapa3d()||false}catch(e){console.error(e);M3=false}if(!M3){bt.hidden=true;return plano()}if(novo)M3.el.firstChild.addEventListener("webglcontextlost",()=>{M3=false;const b=$("#troca3d");if(b){b.hidden=true;liga3d()}});svg.style.display="none";q.prepend(M3.el);M3.mede();M3.desenha3();if(novo)M3.entra();$("#dica3d").hidden=false;bt.textContent="Ver em desenho"};
 plano();if(!pode)return;bt.onclick=()=>{quer3d=!q.querySelector(".m3d");olho3d?.disconnect();quer3d?monta():plano()};
 if(quer3d){if(M3)return monta();olho3d=new IntersectionObserver(v=>{if(v.some(x=>x.isIntersecting)){olho3d.disconnect();monta()}},{rootMargin:"250px"});olho3d.observe(q)}}
