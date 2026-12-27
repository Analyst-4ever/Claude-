// Playback, camera and page. Story data is in story.js, the model in world.js.
let saga='lotr',beat=0,talk=-1,prog=1,leg=null,PR={},STEPS=[],playing=false,speed=1,sel=null,follow=true,talkT=0,W=1,H=1,anim=null;
const pg=k=>PR[k]??1,ON={go:true,say:true,cr:true,ic:true,pg:true},over=$('over');
$('faces').innerHTML='<clipPath id="disc"><circle r="11.6"/></clipPath><clipPath id="tile"><rect x="-11.6" y="-11.6" width="23.2" height="23.2" rx="3"/></clipPath>'+Object.entries(FACE).map(([k,d])=>`<symbol id="f-${k}" viewBox="-12 -12 24 24"><g clip-path="url(#${VILLAIN.has(k)?'tile':'disc'})">${d}</g></symbol>`).join('');
const film=()=>FILMS[ST[saga][beat][0]];

/* ---------- camera: looks at (x,z) from distance d, turned by yaw, raised by el ---------- */
const FOV=38*Math.PI/180,cam0={x:420,z:300,d:1500,yaw:0,el:.95};let aim={...cam0},turn=0,held=false,fix=0; // turn: how far the viewer has rotated the model themselves
const now0={...cam0};
const limit=a=>{a.d=clip(a.d,70,1900);a.el=clip(a.el,.3,1.45);a.x=clip(a.x,X0+60,X1-60);a.z=clip(a.z,Y0+60,Y1-60);return a};
const right=y=>[Math.cos(y),-Math.sin(y)],near2=y=>[Math.sin(y),Math.cos(y)]; // screen right, and towards the viewer, on the ground
let topH=64,dockH=0,headR=440; // the stage ends where the dock begins
function fit(pts,min,el,yaw){const r=right(yaw),f=near2(yaw),u=pts.map(p=>p[0]*r[0]+p[1]*r[1]),v=pts.map(p=>p[0]*f[0]+p[1]*f[1]),a=Math.min(...u),b=Math.max(...u),c=Math.min(...v),e=Math.max(...v),t=2*Math.tan(FOV/2),free=Math.max(.4,(H-dockH-topH)/H),side=W<600?.7:W>=820&&legShown()?.68:.76,mu=(a+b)/2,mv=(c+e)/2;
 const d=Math.max(min,(b-a)/(t*W/H*side)+(e-c)*.5,(e-c)*Math.sin(el)/(t*free*.62)+(e-c)*.3);return{x:mu*r[0]+mv*f[0],z:mu*r[1]+mv*f[1],d,el,yaw}}
const VIEW={'lotr 15':-1.05,'lotr 28':-1.05}; // these scenes are seen from the west, facing the Black Gate
const sway=()=>VIEW[saga+' '+beat]??Math.sin(beat*2.399+(saga==='lotr'?1:0))*.32;
let ride=false; // on a phone a long journey does not fit the screen, so the camera travels along
function look(pts,min,el=.86,me){ride=false;if(!follow||sel)return;let n=fit(pts,min,tip??el,sway()+turn);n.d*=own;const cap=W<600?560:1900;if(leg&&!me&&n.d>cap){ride=true;n.d=clip(n.d*.7,470,840)}
 if(me){const r=right(n.yaw),f=near2(n.yaw),h=Math.tan(FOV/2)*n.d,dx=me[0]-n.x,dz=me[1]-n.z,u=dx*r[0]+dz*r[1],v=dx*f[0]+dz*f[1],mu=h*W/H*(W<600?.12:.42),mv=h*.28,a=u-clip(u,-mu,mu),b=v-clip(v,-mv,mv);n.x+=r[0]*a+f[0]*b;n.z+=r[1]*a+f[1]*b}
 limit(n);if(ride){travel(n);if(held)aim=n;else aim={...n};held=false;return}if(!held&&Math.hypot(n.x-aim.x,n.z-aim.z)<n.d*.05&&Math.abs(n.d/aim.d-1)<.08)return;held=false;aim=n}
const travel=a=>{const at=leg.ks.map(k=>cut(trips[saga][k][beat],along(prog,k)).at(-1));a.x=at.reduce((s,p)=>s+p[0],0)/at.length;a.z=at.reduce((s,p)=>s+p[1],0)/at.length;limit(a)};
const whole=()=>{aim=fit([[-300,-400],[1235,-400],[1235,995],[-300,995]],600,1.02,0);aim.d=Math.min(1900,aim.d*.93)};
function camera(dt){const k=calm.matches?1:1-Math.exp(-dt*2.6);for(const q of['x','z','el'])cam0[q]+=(aim[q]-cam0[q])*k;cam0.d*=Math.pow(aim.d/cam0.d,k);cam0.yaw+=(aim.yaw-cam0.yaw)*k;
 const{x,z,d,yaw,el}=cam0,y=clip(height(x,z),0,20)*.6,f=near2(yaw);cam.position.set(x+f[0]*Math.cos(el)*d,y+Math.sin(el)*d,z+f[1]*Math.cos(el)*d);const g=height(cam.position.x,cam.position.z)+8;if(cam.position.y<g)cam.position.y=g;cam.lookAt(x,y,z);cam.near=Math.max(4,d*.08);cam.far=d+3200;cam.setViewOffset(W,H,W>=820&&legShown()?-46:0,(dockH-topH*.6)/2,W,H);cam.updateMatrixWorld();cam.updateProjectionMatrix();
 const s=clip(d*.8,110,small?420:760);sun.target.position.set(x,0,z);sun.position.set(x-s*.75,s*1.25,z+s*.35);const c=sun.shadow.camera;if(Math.abs(c.right-s)>1){c.left=c.bottom=-s;c.right=c.top=s;c.near=1;c.far=s*3.4;c.updateProjectionMatrix()}}
const v3=V3(),project=(x,y,z)=>{v3.set(x,y,z).project(cam);return[(v3.x+1)/2*W,(1-v3.y)/2*H,v3.z<1]};
const ppu=()=>H/(2*Math.tan(FOV/2)*cam0.d); // screen pixels to a mile, at the point looked at

/* ---------- figures ---------- */
const TOK=new Map(),EXTRA=new Map(),faceE=m=>{const e=document.createElement('div');e.className='face'+(VILLAIN.has(m)?' sq':'');e.style.background=COL[m]||'';e.innerHTML=`<svg viewBox="0 0 24 24"><use href="#f-${m}" width="24" height="24"/></svg>`;over.append(e);return e};
const drop=(map,k)=>{const t=map.get(k);if(!t)return;if(t.o)scene.remove(t.o);if(t.ride)scene.remove(t.ride);t.e?.remove();map.delete(k)};
const SHARE=new Set(['sled','boat','ship','swan','uruks','ent','flock']),ALT={flock:13,black:5.4,fellbeast:3,sled:2,pony:4.2,horse:5.4,white:5.4,grey:5.4,shadowfax:5.4,elk:6.6,warg:4.6,whitewarg:4.6,eagle:3,boat:1.6,ship:4.4,swan:4.4,barrel:1.6,uruks:6.5,ent:17},SOLO=new Set(['trolls','giant','bear','eagle','ship']);
const chaserAt=()=>{const g=prog<.8?.13:.13*(1-(prog-.8)/.2);return cut(trips.hobbit.co[1],Math.max(0,along(prog,'co')-g)).at(-1)};
const AFLOAT=()=>Math.min(S,1.15); // boats never grow wider than the river
const ROW=20.5; // from one row of people to the next: far enough that the icons in front do not hide those behind
let S=1,C=1,floor=null,APRON={}; // S: size of the people; C: size of creatures and armies; floor: the underground stage, when there is one
// Everyone keeps the place they were given: people who arrive later take a free one, so nobody has to move over for them. Places on lower ground than the mountains around come first
const SLOT=new Map();
function seats(c,id,most,GAP,ROW,scales,r,f){const lim=W<600?2:4,g0=ground(...c.at),inside=(WILD[saga][beat]||[]).some(w=>w[0].startsWith('hall'))&&Math.hypot(c.at[0]-pt(ST[saga][beat][1])[0],c.at[1]-pt(ST[saga][beat][1])[1])<24*S,climb=(x,row)=>inside?0:scales.reduce((n,s)=>n+clip((ground(c.at[0]+(r[0]*x*GAP+f[0]*row*ROW)*s,c.at[1]+(r[1]*x*GAP+f[1]*row*ROW)*s)-g0-3)/6,0,1),0),taken=[];
 for(const t of c.t){const q=SLOT.get(t.key);t.slot=q?.id===id?q:null;if(t.slot)taken.push(q)}
 for(const[k,q]of SLOT)if(q.id===id&&!c.t.some(t=>t.key===k))taken.push(q); // places kept for those still on their way
 const put=(t,x,row)=>{t.slot={id,at:c.at,x,row,bad:t.bad};SLOT.set(t.key,t.slot);taken.push(t.slot)},free=()=>{let n=0;while(taken.some(q=>q.row===n))n++;return n};
 for(const bad of[false,true]){const T=c.t.filter(t=>t.bad===bad),N=T.filter(t=>!t.slot);if(!N.length)continue;
  if(N.length===T.length&&!taken.some(q=>q.bad===bad))for(let i=0,R;i<N.length;i+=R.length){R=N.slice(i,i+most);const w=N.findIndex(t=>t.w),row=free();if(w>i&&w<i+R.length&&N.length>i+R.length)R=N.slice(i,w); // those who are about to leave together stand together
   let best=1e9,shift=0;for(const d of W<600?[0,-.5,.5]:[0,-.5,.5,-1,1,-1.5,1.5,-2,2,-2.5,2.5]){const n=R.reduce((n,_,j)=>n+climb(j-(R.length-1)/2+d,row),0)*1.5+Math.abs(d)*.4;if(n<best-1e-6){best=n;shift=d}}R.forEach((t,j)=>put(t,j-(R.length-1)/2+shift,row))}
  else for(const t of N){let best=1e9,to=[0,free()];const next=free();best=1.3+climb(0,next)*1.5;for(const row of new Set(taken.filter(q=>q.bad===bad).map(q=>q.row))){const Q=taken.filter(q=>q.row===row);if(Q.length>=most)continue;for(let n=-8;n<=8;n++){const x=Q[0].x+n;if(Math.abs(x)>lim||Q.some(q=>Math.abs(q.x-x)<.9))continue;const v=Math.abs(x)*.25+climb(x,row)*1.5;if(v<best){best=v;to=[x,row]}}}put(t,...to)}}
 return Math.max(...c.t.map(t=>t.slot.row))+1}
// A journey is planned once, when it starts: where everyone stands before it, one order to travel in, and the places kept for them at the end. On the way they only glide from one to the next, so nobody changes places
let JN=null,opened=0;
function onWay(key,p,s,r,f){const a=JN.s.get(key),m=JN.f.get(key),b=JN.e.get(key),u=1-ease(0,.26,p),v=ease(.74,1,p),q=[0,1,2,3].map(i=>a[i]*u+m[i]*(1-u-v)+b[i]*v);return[q[0]+(r[0]*q[2]+f[0]*q[3])*s,q[1]+(r[1]*q[2]+f[1]*q[3])*s,q[2]*s,q[3]*s]}
function journey(L,WAY,cluster,arrange,S1,r,f){const S0=S;S=S1;JN={s:new Map,f:new Map,e:new Map,G:[]};const spot=(t,p)=>cut(trips[saga][t.k][beat],along(p,t.k)).at(-1),still=(p,M)=>[...L.filter(t=>!WAY.includes(t)&&!t.go),...WAY].map(t=>WAY.includes(t)?{...t,at:spot(t,p),u:along(p,t.k),go:false,ride:null,w:true}:{...t}),note=(to,C)=>{for(const c of C){arrange(c);for(const t of c.t)if(t.w)to.set(t.key,[c.at[0]-t.at[0],c.at[1]-t.at[1],t.x/S,t.z/S])}};
 note(JN.s,cluster(still(0)));
 // whoever is already there sets off from the very spot where they stand
 for(const t of WAY){const o=TOK.get(t.key),q=spot(t,0);if(!o)continue;const x=o.o.position.x-q[0],z=o.o.position.z-q[1];if(Math.hypot(x,z)<70*Math.max(S0,S1))JN.s.set(t.key,[0,0,(r[0]*x+r[1]*z)/S0,(f[0]*x+f[1]*z)/S0])}
 const x0=t=>JN.s.get(t.key)[2];
 // two on one horse stay next to each other, in their own order
 const pair=t=>t.ride?.endsWith('+')?WAY.filter(u=>u.ride===t.ride).slice(0,2):[t],key=t=>Math.min(...pair(t).map(x0));const ord=new Map(WAY.map((t,i)=>[t,i]));WAY.sort((a,b)=>a.bad-b.bad||key(a)-key(b)||ord.get(a)-ord.get(b));
 for(const t of WAY)SLOT.delete(t.key);note(JN.e,cluster(still(1)));
 const near=(a,b)=>[...Array(13).keys()].some(i=>{const p=spot(a,i/12),q=spot(b,i/12);return Math.hypot(p[0]-q[0],p[1]-q[1])<24*S}),left=[...WAY],most=W<600?5:6;
 while(left.length){const g=[left.shift()];for(let i=0;i<g.length;i++)for(let j=left.length;j--;)if(near(g[i],left[j]))g.push(...left.splice(j,1));g.sort((a,b)=>WAY.indexOf(a)-WAY.indexOf(b));let row=0;const gap=9.4*(g.some(t=>t.ride&&!SHARE.has(t.ride))?1.32:1);
  for(const bad of[false,true]){const T=g.filter(t=>t.bad===bad);for(let i=0;i<T.length;i+=most){const R=T.slice(i,i+most);R.forEach((t,j)=>JN.f.set(t.key,[0,0,(j-(R.length-1)/2)*gap,row*ROW]));row++}}
  for(const t of g){const[a,b]=pair(t);if(b&&a===t){for(const m of[JN.s,JN.f,JN.e]){if(m===JN.e)continue;const p=m.get(a.key),q=m.get(b.key),n=p.map((v,i)=>(v+q[i])/2);m.set(a.key,n);m.set(b.key,n)}}}
  JN.G.push({k:g.map(t=>t.key),rows:row})}S=S0}
// Which way a scene faces is settled when it opens. Turning the map afterwards turns the view only: nobody on the ground moves
let lay=0,layTo=0;
function people(dt){lay+=(layTo-lay)*(calm.matches?1:1-Math.exp(-dt*2.6));if(Math.abs(layTo-lay)<.001)lay=layTo;const r=right(lay),f=near2(lay),px=clip(28+W/90,32,44)*(cam0.d>900?.8:1);S=C=(px+5)/(9.4*ppu());const GAP=9.4;roadW.value=clip(S*.62,.3,5);
 const L=[];const fl=leg?fleet(27*S,k=>pg(k)):null;for(const k in PARTY[saga]){const at=where(k);if(!at)continue;const ride=moving(k)||trips[saga][k][beat]?.length>1&&pg(k)>0&&pg(k)<1&&!halted(k)&&!(saga==='lotr'&&beat===13&&talk>0&&!leg)&&!(saga==='hobbit'&&beat===10&&k==='co'&&talk>2&&!leg)?pick(RIDE[saga][beat][k],k):null;let mem=onMap(saga,k,beat);
  for(const m of mem){let p=at,lag=false;const b=fl?.boats.find(b=>b.crew.some(q=>q[0]===k&&q[1]===m));if(b){L.push({key:k+':'+m,m,k,fl:true,at:b.at,ride:null,boat:b.afloat?b:null,bad:VILLAIN.has(m)});continue}if(m==='co'&&chasing()){p=chaserAt();lag=true}if(lost(m))p=LOST;L.push({key:k+':'+m,m,k,at:p,ride:lag?null:mount(m,ride,k),lag,bad:VILLAIN.has(m)})}}
 for(const[m,n,w]of cast(saga,beat))if(there(n))L.push({key:'guest:'+n,m,at:pt(w),bad:VILLAIN.has(m),c:GUEST[n][1],guest:n});
 // whoever already stands somewhere comes first, and travellers join them
 const rank=t=>t.go?2:SLOT.get(t.key)?.id.startsWith('at')?0:1;for(const t of L)t.go=!!t.k&&moving(t.k);L.sort((a,b)=>rank(a)-rank(b));const scales=[215,800].map(d=>(px+5)*2*Math.tan(FOV/2)*d/(9.4*H));
 const S1=S*clip(aim.d/cam0.d,.2,5),out=t=>t.lag||t.fl||t.boat?false:outside(t.k,t.u??(t.k?pg(t.k):0)),cluster=L=>{const cl=[];for(const t of L){const c=!t.lag&&t.m!=='crebain'&&cl.find(c=>!c.lag&&c.t[0].m!=='crebain'&&(c.boat||null)===(t.boat||null)&&Math.hypot(c.at[0]-t.at[0],c.at[1]-t.at[1])<(c.out===out(t)?24:9)*S1);if(c)c.t.push(t);else cl.push({out:out(t),at:!t.go&&SLOT.get(t.key)?.id.startsWith('at')&&Math.hypot(SLOT.get(t.key).at[0]-t.at[0],SLOT.get(t.key).at[1]-t.at[1])<24*S1?SLOT.get(t.key).at:t.at,t:[t],lag:t.lag,boat:t.boat})}return cl};
 const seen=new Set,used=new Set;
 const arrange=c=>{let row=0;if(!ON.ic&&!c.boat&&!c.t.some(t=>t.ride))c.t.sort((a,b)=>topOf(b.m)-topOf(a.m)); // without icons the tall ones stand at the back
  const act=floor?.act&&!c.boat&&Math.hypot(c.at[0]-floor.x,c.at[1]-floor.z)<20?floor.act:null,out=act?25*floor.s+(W<600?15:9)*S:floor?.door&&!c.boat&&Math.hypot(c.at[0]-floor.x,c.at[1]-floor.z)<20?15*floor.s:0,most=W<600?5:6; // while there is a fight in an underground hall, everyone steps down in front of it so that it can be seen
  const near0=c.t.find(t=>!t.go)||c.t[0],id=c.lag?'lag':c.boat?'boat':near0.go?'on '+near0.k:'at '+Math.round(c.at[0])+','+Math.round(c.at[1]),gap=(near0.go&&c.t.some(t=>t.ride&&!SHARE.has(t.ride))?1.32:1)*GAP*S;
  row=seats(c,id,most,GAP,ROW,scales,r,f);c.wl=c.wr=gap/2;for(const t of c.t){t.x=t.slot.x*gap;t.z=out+t.slot.row*ROW*S;t.seat=0;c.wl=Math.max(c.wl,gap/2-t.x);c.wr=Math.max(c.wr,gap/2+t.x)}
  {const T=seated(c.t,t=>t.ride);T.forEach((t,j)=>{const u=T[j+1];if(t.ride?.endsWith('+')&&!t.seat&&u?.ride===t.ride){t.x=u.x=(t.x+u.x)/2;u.z=t.z;const front=u.m==='pi'?-1:1;t.seat=front;u.seat=-front;t.side=-1;u.side=1}})}
  c.rows=row;if(act==='hallbalrog')for(const t of c.t)if(t.m==='ga'){t.x=-13*floor.s;t.z=0} // Gandalf stays to face the Balrog
  if(c.boat){const m=Math.hypot(...c.boat.dir)||1,n=c.t.length;c.t.forEach((t,j)=>{const d=((n-1)/2-j)*(n>3?14/n:5)*AFLOAT();t.sit=[c.boat.dir[0]/m*d,c.boat.dir[1]/m*d];t.nth=j-(n-1)/2});
   const key='boat:'+c.boat.i;let b=EXTRA.get(key);if(!b){b={o:beast('boat')};scene.add(b.o);EXTRA.set(key,b)}b.live=frameN;b.o.position.set(c.at[0],ground(...c.at)+.3,c.at[1]);b.o.scale.setScalar(AFLOAT());b.o.rotation.y=Math.atan2(...c.boat.dir)}};
 const WAY=L.filter(t=>t.go&&!t.lag&&!t.fl&&t.m!=='crebain');if(WAY.length&&(!JN||WAY.some(t=>!JN.f.has(t.key))))journey(L,[...WAY],cluster,arrange,S1,r,f);const cl=cluster(L.filter(t=>!WAY.includes(t)));cl.forEach(arrange);
 if(WAY.length)for(const g of JN.G){const T=g.k.map(k=>WAY.find(t=>t.key===k)).filter(Boolean);if(!T.length)continue;const c={at:T[0].at,t:T,way:true,rows:g.rows,wl:4.7*S,wr:4.7*S};for(const t of T){t.off=onWay(t.key,prog,S,r,f);t.x=t.off[2];t.z=t.off[3];t.seat=0;c.wl=Math.max(c.wl,4.7*S-t.x);c.wr=Math.max(c.wr,4.7*S+t.x)}
  for(const t of T){const u=t.ride?.endsWith('+')&&!t.seat&&T.find(u=>u!==t&&u.ride===t.ride&&!u.seat);if(u){const front=u.m==='pi'?-1:1;t.seat=front;u.seat=-front;t.side=-1;u.side=1}}cl.push(c)}
 muster(cl,r,f);
 for(const c of cl)for(const t of c.t){let o=TOK.get(t.key);const A0=t.off?t.at:c.at,fg=t.fight,wx=fg?fg.x-t.at[0]:t.off?t.off[0]:t.sit?t.sit[0]:A0[0]+r[0]*t.x+f[0]*t.z-t.at[0],wz=fg?fg.z-t.at[1]:t.off?t.off[1]:t.sit?t.sit[1]:A0[1]+r[1]*t.x+f[1]*t.z-t.at[1]; // travellers keep to their own path, whoever they stood next to
  if(!o){o={o:figure(t.m,t.c),e:faceE(t.m),dx:wx,dz:wz,born:performance.now(),face:lay,rk:null};if(t.c)o.e.style.background=COL[t.m]||t.c;scene.add(o.o);TOK.set(t.key,o)}
  seen.add(t.key);const e=calm.matches?1:1-Math.exp(-dt*(t.fl?1.8:performance.now()-opened<1600?3:7));if(!!fg!==!!o.fg){o.fg=!!fg;if(!calm.matches&&performance.now()-o.born>400)o.j={t:performance.now(),x:o.dx,z:o.dz}}
  let leap=0;const ju=o.j?(performance.now()-o.j.t)/800:1;if(ju<1){const v=ease(0,1,ju);o.dx=lerp(o.j.x,wx,v);o.dz=lerp(o.j.z,wz,v);leap=Math.sin(ju*Math.PI)*11*S}else{o.j=null;o.dx+=(wx-o.dx)*e;o.dz+=(wz-o.dz)*e} // a jump into the fight, and back again
  const x=t.at[0]+o.dx,z=t.at[1]+o.dz,go=t.k&&moving(t.k);let y=fg?.sit?ground(x,z):Math.min(ground(x,z),ground(...(fg?.at||A0))+(fg?7:5)*S),to=lay,up0=0;if(floor){const u=(x-floor.x)*r[0]+(z-floor.z)*r[1],v=(x-floor.x)*f[0]+(z-floor.z)*f[1];if(Math.abs(u)<29*floor.s&&v>-13*floor.s&&v<floor.front)up0=floor.y-y}o.lift=o.lift===undefined||calm.matches?up0:o.lift+(up0-o.lift)*(1-Math.exp(-dt*5));y+=o.lift;
  if(go){const q=trips[saga][t.k][beat],p=along(prog,t.k),A=cut(q,Math.max(0,p-.015)).at(-1),B=cut(q,Math.min(1,p+.015)).at(-1);if(Math.hypot(B[0]-A[0],B[1]-A[1])>.01)to=Math.atan2(B[0]-A[0],B[1]-A[1])}
  if(fg)to=lay-(fg.s||0)*1.15;
  if(t.sit){y=ground(...c.at)+.9*AFLOAT();to=Math.atan2(...c.boat.dir)}
  let da=((to-o.face+Math.PI*3)%(Math.PI*2))-Math.PI;o.face+=da*(calm.matches?1:Math.min(1,dt*6));
  const want=t.ride&&t.m!=='smaug'?t.ride.replace('+',''):null,own=want&&!SHARE.has(want)&&!(t.seat<0)?want:null;if(o.rk!==own){if(o.ride)scene.remove(o.ride);o.ride=own?beast(own,{ridden:1,gallop:1}):null;if(o.ride)scene.add(o.ride);o.rk=own}
  const mt=want&&(own||t.seat)&&!SHARE.has(want)?want==='pony'?1.06:1.3:1,sm=mt>1?.8:.88,seen3=ON.pg||t.m==='smaug'||t.m==='treebeard';o.o.visible=seen3;if(o.o.userData.base)o.o.userData.base.visible=!want&&!t.sit; // riders sit without their stand, on a mount large enough to be seen
  let up=want?ALT[want]*S*mt*(mt>1?.94:1):0;o.up=o.up===undefined||calm.matches?up:o.up+(up-o.up)*(1-Math.exp(-dt*10));up=o.up;if(want==='eagle')y+=(10+24*Math.sin(Math.PI*prog))*S;if(t.m==='smaug')y+=fg?.sit?heft('smaugsit'):15*S;
  const hop=leap?leap:fg&&!fg.sit&&!calm.matches?Math.abs(Math.sin(clock*5+fg.i*1.9))*1.1*S:calm.matches||t.ride||t.sit?0:go?Math.abs(Math.sin(clock*7+t.x))*.8*S:o.on&&!ON.ic?Math.abs(Math.sin(clock*4.5))*.7*S:0,pop=calm.matches?1:clip((performance.now()-o.born)/350),s=(t.sit?AFLOAT()*.8:S)*pop;
  if(want&&SHARE.has(want)&&!used.has(t.k)&&!(cl.some(q=>q===c&&[...used].some(u=>q.t.some(v=>v.k===u))))){used.add(t.k);const key='share:'+want;let b=EXTRA.get(key);if(!b){b={o:want==='uruks'?host('uruk',0,{na:12,flags:false}):beast(want,{ridden:1})};scene.add(b.o);EXTRA.set(key,b)}b.live=frameN;const n=c.t.filter(v=>v.ride===t.ride).length;b.o.position.set(A0[0],ground(...A0),A0[1]);b.o.scale.setScalar(S*(want==='uruks'?.95:want==='ent'?1:clip(n*.36,1.1,1.5)));b.o.rotation.y=o.face-(want==='uruks'?Math.PI/2:0)}
  {const d=(t.seat||0)*2*S*mt+(fg&&!fg.sit&&!leap&&!calm.matches?Math.max(0,Math.sin(clock*5+fg.i*1.9))*2*S:0);if(fg?.torch&&!o.torch)o.o.add(o.torch=torch());if(o.torch){o.torch.visible=!!fg;o.torch.userData.tick(clock)}o.o.position.set(x+Math.sin(o.face)*d,y+up+hop,z+Math.cos(o.face)*d)}o.o.scale.setScalar(s*(t.m==='smaug'?1.9:t.m==='treebeard'?1:sm));o.o.rotation.y=o.face;o.o.userData.tick?.(clock);if(o.ride){o.ride.position.set(x,y,z);o.ride.scale.setScalar(s*mt);o.ride.rotation.y=o.face;o.ride.userData.tick?.(clock)}
  const top=!seen3?(want?2:0):(t.m==='smaug'?fg?.sit?2:34:t.m==='treebeard'?33:topOf(t.m)*sm)*S,q=project(x,y+up+top,z);o.px=px;o.sx=q[0]+(t.seat?t.side*px*.53:0); // two on one horse: faces side by side
  o.sy=q[1]-px/2-1;if(!ON.ic){o.px=5.4*S*ppu();o.sx=q[0];o.sy=q[1]+o.px/2}else if(t.sit){const h=project(c.at[0],ground(...c.at)+(ON.pg?10:4)*AFLOAT(),c.at[1]);o.sx=h[0]+t.nth*(px+3);o.sy=h[1]-px*.75}o.ok=q[2];o.key=t.key;o.nth2=t.nth||0;o.m=t.m;o.name=NAME[t.m]||t.guest;o.col=t.c;o.k=t.k;o.go=t.go;o.guest=t.guest;o.fight=fg;o.c=c;o.foot=project(x,y,z)[1];o.fy=y}
 for(const k of[...TOK.keys()])if(!seen.has(k)){drop(TOK,k);SLOT.delete(k)}if(ON.ic){easeApart(dt);const q=TOK.get('cb:crebain');if(q?.ok)for(let i=0;i<40&&[...TOK.values()].some(t=>t!==q&&t.ok&&Math.hypot(t.sx-q.sx,t.sy-q.sy)<t.px);i++)q.sy-=5} // the crows' icon flies above the others
 // an army files out behind its leader
 if(leg&&ON.cr)for(const k of leg.ks){const b=pick(ESCORT[saga][beat]?.[k],k);if(!b)continue;const q=trips[saga][k][beat],len=span(q),hs=C*(HOST[b]?W<600?.8:1.08:.84),need=34*hs,far=along(prog,k)*len;if(far<need*.35)continue;let e=EXTRA.get('army:'+k);if(!e){e={o:creature(b,{march:1})};scene.add(e.o);EXTRA.set('army:'+k,e)}e.live=frameN;const p=Math.max(0,(far-need)/len),a=cut(q,p).at(-1),d=cut(q,Math.min(1,p+.02)).at(-1);e.o.position.set(a[0],ground(...a),a[1]);e.o.rotation.y=HOST[b]?Math.atan2(-(d[1]-a[1]),d[0]-a[0]):Math.atan2(d[0]-a[0],d[1]-a[1]);e.o.scale.setScalar(hs*Math.min(1,far/need));
  // the Black Riders ride in single file, each on the path and facing along it
  if(b==='nazgul'){const w=hs*Math.min(1,far/need),y0=ground(...a);e.o.rotation.y=0;e.o.children.forEach((r,i)=>{const s=far-need*.62-i*17*hs;r.visible=s>0;if(s<=0)return;const p=cut(q,s/len).at(-1),A=cut(q,Math.max(0,s-3*hs)/len).at(-1),B=cut(q,Math.min(len,s+3*hs)/len).at(-1);r.position.set((p[0]-a[0])/w,0,(p[1]-a[1])/w);r.userData.y=(ground(...p)-y0)/w;r.rotation.y=Math.atan2(B[0]-A[0],B[1]-A[1])})}}
 for(const[k,e]of EXTRA)if(e.live!==frameN){scene.remove(e.o);EXTRA.delete(k)}else e.o.userData.tick?.(clock);return cl}

// faces that would cover each other are eased apart on the screen
function easeApart(dt){const L=[...TOK.values()].filter(t=>t.ok),d0=L.map(t=>[t.sx,t.sy]);for(let n=0;n<8;n++){let hit=false;for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const a=L[i],b=L[j],want=(a.px+b.px)/2*.94;let x=b.sx-a.sx,y=b.sy-a.sy,d=Math.hypot(x,y);if(d>=want)continue;if(d<.01){x=1;y=0;d=1}const p=(want-Math.hypot(b.sx-a.sx,b.sy-a.sy))/2/d,u=a.go===b.go?1:a.go?2:0,v=2-u;a.sx-=x*p*u;a.sy-=y*p*u;b.sx+=x*p*v;b.sy+=y*p*v;hit=true}if(!hit)break}
 L.forEach((t,i)=>{const x=t.sx-d0[i][0],y=t.sy-d0[i][1],d=Math.hypot(x,y),m=t.px*(t.go?2.6:1.1),q=d>m?m/d:1,e=calm.matches||!t.ap?1:1-Math.exp(-dt*7);t.ap??=[0,0];t.ap[0]+=(x*q-t.ap[0])*e;t.ap[1]+=(y*q-t.ap[1])*e;t.sx=d0[i][0]+t.ap[0];t.sy=d0[i][1]+t.ap[1]})}
// Nothing hides the characters: the whole scene is drawn, and then the people, their mounts and the creatures once more on top of hills, walls, trees and paths
const raise=o=>{if(!o||o.userData.raised)return;o.userData.raised=true;o.traverse(q=>q.layers.enable(1))};
scene.traverse(o=>{if(o.isLight)o.layers.enable(1)});
// a gold ring on the ground marks whoever is talking
const SPOT=mesh([['cyl','#ffd75e',0,.12,0,8.6,.3,8.6]],glow);scene.add(SPOT);
function draw(){const T=leg?null:[...TOK.values()].find(t=>t.on&&t.ok);SPOT.visible=!!T&&T.o.visible&&T.m!=='smaug';if(T){SPOT.position.set(T.o.position.x,T.fy,T.o.position.z);SPOT.scale.set(S,S,S);raise(SPOT)}for(const t of TOK.values()){raise(t.o);raise(t.ride)}for(const e of EXTRA.values())raise(e.o);for(const[k,b]of BEASTIES)if(!/^(hall|giant|dam)/.test(k)){raise(b.o);raise(b.web)}
 gl.render(scene,cam);gl.autoClear=false;gl.shadowMap.autoUpdate=false;gl.clearDepth();cam.layers.set(1);gl.render(scene,cam);cam.layers.set(0);gl.autoClear=true;gl.shadowMap.autoUpdate=true}

/* ---------- creatures and battles ---------- */
// how much larger than life next to the people
const GROW={flock:1,crows:1,giant:1,ship:1.1,smaug:2,smaugsit:1.25,eagle:1.65,worm:1.6,watcher:1.5,nazgul:1.5,flood:1.5,smaugfall:2,rider:1.6,bear:1.6,trolls:1.4,trollsalive:1.4,warg:1.45,whitewarg:1.45,shelob:1.35,spider:2,lake:1.15};
const BEASTIES=new Map(),rock=mesh([['ball','#8f8a7c',0,0,0,7,6,6.4]]);rock.visible=false;scene.add(rock);
const cue=()=>leg?leg.cue:talk,awake=w=>{const n=cue();return n>=w[4][0]&&n<=w[4][1]&&(!w[6]||!!leg?.ks.includes(w[6]))};
// where a creature stands: beside its place (side -1 or 1), or in front of it (0). Everything keeps clear of the row of figures
function lair(w,cl,yaw,s){const[k,,side,at]=w,fixed=Array.isArray(at),base=fixed?warp(at):trips[saga][at]?where(at):pt(at||ST[saga][beat][1]);if(!base)return null;if(fixed)return base;if(k==='smaugsit')return summit();
 const r=right(yaw),f=near2(yaw),c=cl?.find(c=>Math.hypot(c.at[0]-base[0],c.at[1]-base[1])<24*s),half=(side<0?c?.wl:c?.wr)||9*s,front=!side||k==='smaugfall',rows=open(k)&&!k.startsWith('hall')?1+Math.max(-1,...(c?.t||[]).filter(t=>!brawl(saga,beat)?.slice(2).flat().includes(t.m)).map(t=>t.slot?.row??0)):c?.rows,wide=HOST[k]?22:k==='nazgul'||k==='flood'?22:SOLO.has(k)?16:k==='spider'?24:13;if(front){const d=(HOST[k]?20:k==='smaugfall'?17:k.startsWith('hall')?-17.6:k.startsWith('trolls')?22:17)*s+(c?(rows-1)*ROW*s:0);return[base[0]+f[0]*d,base[1]+f[1]*d]}const d=side*(half+wide*s*(W<600?.75:1));return[base[0]+r[0]*d,base[1]+r[1]*d]}
// how large a creature or a battle is drawn
const heft=k=>C*(k==='spider'&&W<600?1.5:HOST[k]||k.startsWith('hall')?(HOST[k]?(W<600?.76:1.08)*(/^f(helm|breach)$/.test(k)?1.3:1):.95):GROW[k]||1.25);
// the top of the Lonely Mountain
let top0=null;const summit=()=>{if(top0)return[...top0];let h=-1;for(let x=-45;x<=45;x+=1.5)for(let z=-75;z<=10;z+=1.5){const y=ground(P.erebor[1]+x,P.erebor[2]+z);if(y>h){h=y;top0=[P.erebor[1]+x,P.erebor[2]+z]}}return[...top0]};
// people leave the group and take their places in the fight
const open=k=>HOST[{hallgoblin:'fgoblin',halltroll:'fmoria'}[k]||k]?.[2].nb===0;
function muster(cl,r,f){const B=ON.cr&&brawl(saga,beat);if(!B||B[0][0]==='hallbalrog')return;const[w,side,who,foes]=B,k=w[0],hall=k.startsWith('hall'),sc=heft(k),at=lair(w,cl,lay,hall?C:Math.max(S,C*1.2));if(!at)return;const all=cl.flatMap(c=>c.way||c.boat||c.lag?[]:c.t).filter(t=>!t.go);
 for(const[s,L]of[[side,who],[-side,foes]]){const T=L.map(m=>all.find(t=>t.m===m)).filter(Boolean);T.forEach((t,i)=>{if(k==='smaugsit'){t.fight={x:at[0],z:at[1],at,sit:1};return}
  const near=open(k)&&s===side,x=s*(open(k)&&s!==side?11*sc+i*10*S:near?5.5*sc+(i>>1)*10.5*S+i%2*5*S:5*sc+i%4*10.5*S),z=near?(T.length>1?(i%2?-1:1)*8.5*S:0)-(hall?1:0)*sc:(hall?10:/^f(helm|breach)$/.test(k)?16:12)*sc+(i>>2)*ROW*.8*S;t.fight={x:at[0]+r[0]*x+f[0]*z,z:at[1]+r[1]*x+f[1]*z,at,i,s,torch:k==='fweather'}})}}
const torch=()=>{const g=group(mesh(once('torch',()=>geo([bone('#6b4a2c',[3.4,4.4,1.5],[4.6,8.4,3],.55)])))),f=flame(1,.75);f.position.set(4.6,8,3);g.add(f);g.userData.tick=f.userData.tick;return g};
function creatures(cl){const L=ON.cr?(WILD[saga][beat]||[]).filter(awake):[],live=new Set,giants=[];floor=null;
 L.forEach(w=>{const k=w[0];if([...TOK.values()].some(t=>t.rk===k&&k!=='warg')||(k==='smaug'&&[...TOK.values()].some(t=>t.m==='smaug'&&t.k)))return;const key=k+'/'+w[3]+'/'+w[2]+saga+beat;live.add(key);let b=BEASTIES.get(key);if(!b){b={o:creature(k),born:performance.now()};b.box=k==='smaugfall'||k==='flood'?new THREE.Box3(new THREE.Vector3(-16,0,-10),new THREE.Vector3(16,k==='flood'?16:27,10)):new THREE.Box3().setFromObject(b.o);if(open(k))b.box.max.x=Math.max(b.box.max.x,26);if(k==='spider'){b.web=null}scene.add(b.o);BEASTIES.set(key,b)}
  const big=HOST[k]||k.startsWith('hall'),sz=heft(k),at=lair(w,cl,lay,k.startsWith('hall')?C:Math.max(S,C*1.2)),u=calm.matches?1:clip((performance.now()-b.born)/450),pop=1+2.2*(u-1)**3+1.2*(u-1)**2;if(!at)return;const orth=k.startsWith('orth');if(orth){at[0]=MARK.isengard.position.x;at[1]=MARK.isengard.position.z}const s=(orth?MARK.isengard.scale.x:k==='giant'?1.8:sz)*Math.max(.01,pop),o=b.o;let y=ground(...at);
  if(k.startsWith('hall')){const a=right(lay);for(const q of[-24,-12,12,24])for(const e of[-10,4,18,30,42].filter(e=>e<20||APRON.key===saga+beat&&e<APRON.to))y=Math.max(y,ground(at[0]+a[0]*q*sz+Math.sin(lay)*e*sz,at[1]+a[1]*q*sz+Math.cos(lay)*e*sz));y+=1.5;floor={x:at[0],z:at[1],s:sz,y:y+.2,act:!['hall','halldoors','hallopen'].includes(k)&&k,door:/^hall(d|o)/.test(k)};
   // the platform reaches forward until everybody has room on it, and stays that long for the rest of the scene
   const f=near2(lay),r=a;if(APRON.key!==saga+beat)APRON={key:saga+beat,to:25};for(const c of cl)if(!c.lag&&!c.boat&&!c.way&&Math.hypot(c.at[0]-at[0],c.at[1]-at[1])<24*sz)for(const t of c.t)APRON.to=Math.max(APRON.to,((c.at[0]+r[0]*t.x+f[0]*t.z-at[0])*f[0]+(c.at[1]+r[1]*t.x+f[1]*t.z-at[1])*f[1]+6*S)/sz);
   floor.front=APRON.to*sz;if(!b.slab)b.o.add(b.slab=mesh(once('slab'+floor.door,()=>geo([['box',floor.door?'#7d7f6c':'#4a4650',0,-3,.5,58,4,1]]))));b.slab.position.z=24.9;b.slab.scale.z=Math.max(.01,APRON.to-24.9)}
  if(orth)y=MARK.isengard.position.y;o.position.set(at[0],y,at[1]);o.scale.setScalar(s);o.rotation.y=orth?0:lay+(big||k.startsWith('beacon')||['trollsalive','trolls','flood','nazgul','crows','spider','giant','lake'].includes(k)?0:w[2]?-w[2]*1.05:.5);o.userData.tick?.(clock);
  if(k==='giant'){o.rotation.y=0;giants.push(b)}if(k==='smaugsit'){o.position.y-=5*s;o.rotation.y=lay-.35}
  if(k==='spider'&&!b.web){b.web=cobwebs(at,lay,C);b.web.position.set(at[0],ground(...at),at[1]);scene.add(b.web);b.at=at;b.net=new THREE.Box3().setFromObject(b.web)}
  if(big&&!k.startsWith('hall')&&!o.userData.wall)for(const m of o.children){if(!m.isGroup&&!m.isMesh)continue;const p=m.position,c=Math.cos(o.rotation.y),n=Math.sin(o.rotation.y),g=(ground(at[0]+(p.x*c+p.z*n)*s,at[1]+(-p.x*n+p.z*c)*s)-y)/s;if(!/^f(helm|breach)$/.test(k))p.y=(m.userData.big?m.userData.y0||0:p.y)+clip(g,-6,9)}
  if(/^f(helm|breach)$/.test(k)){const a=right(lay);for(const q of[-18,0,18])o.position.y=Math.max(o.position.y,ground(at[0]+a[0]*q*sz,at[1]+a[1]*q*sz))}});
 for(const[k,b]of BEASTIES)if(!live.has(k)){scene.remove(b.o);if(b.web){scene.remove(b.web);b.web.geometry?.dispose()}BEASTIES.delete(k)}
 // the stone giants hurl boulders at each other in turn
 rock.visible=giants.length===2;if(rock.visible){const t=calm.matches?.6:clock/2.6,n=Math.floor(t)%2,u=t%1,A=giants[n].o,B=giants[1-n].o,s=B.position.z>A.position.z?1:-1;A.rotation.y=s>0?.4:Math.PI-.4;B.rotation.y=s>0?Math.PI-.4:.4;A.userData.arm.rotation.x=u<.35?-ease(0,.35,u)*2.9:-2.9+ease(.35,.5,u)*3.4-ease(.6,1,u)*.5;B.rotation.x=0;B.rotation.z=u>.72?Math.sin((u-.72)*22)*.14*(1-u)*3:0;
  const a=A.position,b=B.position,f=ease(.42,.74,u)*(u>.42?1:0);rock.position.set(lerp(a.x+12,b.x,f),lerp(a.y+61,b.y+30,f)+Math.sin(f*Math.PI)*22,lerp(a.z,b.z,f));rock.scale.setScalar(u>.74?Math.max(.01,1-(u-.74)*6):ease(0,.2,u));rock.rotation.set(t*7,t*5,0)}}

/* ---------- roads ---------- */
const RD=new THREE.Group;scene.add(RD);let roads=[];
function routes(){RD.traverse(o=>{o.geometry?.dispose();o.material?.dispose()});RD.clear();roads=[];const F=ST[saga][beat][0];for(const k in PARTY[saga]){const c=PARTY[saga][k][1];trips[saga][k].forEach((q,i)=>{if(!q||q.length<2||i>beat||ST[saga][i][0]!==F)return;if(i<beat)RD.add(ribbon(q,.75,c,.42));else{RD.add(ribbon(q,.95,'#ffffff',.65,4));const m=ribbon(q,1.35,c,1,0,1.7),e=ribbon(q,2,c==='#ffffff'?'#1c2a22':'#ffffff',1,0,1.45);RD.add(e,m);roads.push([k,m],[k,e])}})}}
const drawRoads=()=>{for(const[k,m]of roads)m.geometry.setDrawRange(0,Math.floor(m.userData.n/6*clip(pg(k)))*6);RD.scale.y=1};

/* ---------- labels and bubbles ---------- */
const PL=Object.entries(P).map(([id,p])=>{const e=document.createElement('button');e.className='place'+(p[3]>2?' minor':'');e.innerHTML=`<svg aria-hidden="true"><text y="1em">${p[0]}</text></svg>`;e.setAttribute('aria-label',p[0]);e.onclick=()=>{if(slid<=5)openPlace(id);slid=0};over.append(e);return{id,x:p[1],z:p[2],r:p[3],e,w:0,h:0}});
const measure=()=>PL.forEach(p=>{p.e.style.display='';const t=p.e.querySelector('text'),s=p.e.firstChild,b=t.getBBox();s.setAttribute('width',Math.ceil(b.width));s.setAttribute('height',Math.ceil(b.height));p.w=p.e.offsetWidth;p.h=p.e.offsetHeight});
const BB=new Map(),bub=(cls,html,style='')=>{const key=cls+html;let b=BB.get(key);if(!b){const e=document.createElement('div');e.className='bub '+cls;e.style.cssText=style;e.innerHTML=html;over.append(e);b={e,w:e.offsetWidth,h:e.offsetHeight};BB.set(key,b)}b.live=frameN;return b};
const inside2=t=>t.ok&&t.sx>-10&&t.sx<W+10&&t.foot>20&&t.sy<H-dockH+10;
let frameN=0,focus='hobbiton';
// A journey's bubble gets one place on the screen, clear of everyone along the whole way, and keeps it until they arrive
function berth(b,ks,taken){const now=performance.now(),key=[saga,beat,leg.from,ks,W,H,dockH,topH,ON.ic,ON.pg,legShown()].join(),view=held?[aim.x,aim.z,aim.d,aim.yaw,aim.el].map(v=>v.toFixed(2)).join():'';if(b.view!==view){b.view=view;b.since=now;b.due=b.key===key&&!!view}
 if(b.key===key&&!(b.due&&now-b.since>350))return b.at;const u=ppu(),was={...cam0},p0=prog,to={...aim},M=[],F=[],E=[],N=42,k=aim.d/cam0.d,r=right(layTo),f=near2(layTo);let mid=[W/2,H/2];
 for(let i=0;i<=N;i++){const p=b.key===key?p0+(1-p0)*i/N:i/N;prog=p;if(ride&&!held)travel(to);if(!i||ride){Object.assign(cam0,to);camera(0)}
  const FL=fleet(27*S*k,q=>leg.ks.includes(q)?along(p,q):pg(q));for(const t of TOK.values()){const go=t.k&&leg.ks.includes(t.k);if(!t.c||!go&&i&&!ride)continue;const v=t.c.t.find(v=>v.key===t.key);if(!v)continue;const lag=v.lag,boat=go&&FL?.boats.find(b=>b.crew.some(q=>q[0]===t.k&&q[1]===t.m)),sit=boat?boat.afloat:v.sit,nth=boat?boat.crew.findIndex(q=>q[0]===t.k&&q[1]===t.m)-(boat.crew.length-1)/2:t.nth2,at=go?(lag?chaserAt():boat?boat.at:cut(trips[saga][t.k][beat],along(p,t.k)).at(-1)):v.at,way=go&&!lag&&!boat&&JN?.f.has(v.key)?onWay(v.key,p,S*k,r,f):null,wx=way?way[0]:sit?0:(r[0]*v.x+f[0]*v.z)*k,wz=way?way[1]:sit?0:(r[1]*v.x+f[1]*v.z)*k,X=at[0]+wx,Z=at[1]+wz,g=Math.min(ground(X,Z),ground(...at)+5*S*k),fy=(floor&&Math.abs((X-floor.x)*r[0]+(Z-floor.z)*r[1])<29*floor.s&&(X-floor.x)*f[0]+(Z-floor.z)*f[1]>-13*floor.s&&(X-floor.x)*f[0]+(Z-floor.z)*f[1]<floor.front?floor.y:g)+(v.ride==='eagle'?(10+24*Math.sin(Math.PI*p))*S*k:0),q=project(X,fy,Z);if(!q[2])continue;
   const h=t.px/2+5,x=q[0]+(sit?nth*(t.px+3):0),y=q[1],tall=Math.max(0,t.foot-t.sy)+(t.m==='crebain'?70:0);if(!go||way||i<3||boat||v.sit||lag)(go?M:F).push([x-h,y-tall-h,x+h,y+6]);
   // on the way they form a row of their own, centred on the path
   if(go&&!boat&&!v.sit&&!lag){const G=[...TOK.values()].filter(o=>o.k&&leg.ks.includes(o.k)&&!(o.m==='co'&&chasing())),n=G.length,most=W<600?5:6,c=project(at[0],fy,at[1]),bad=G.filter(o=>VILLAIN.has(o.m)).length,rows=Math.ceil((n-bad)/most)+Math.ceil(bad/most)+(n>5?1:0),w=((Math.min(n,most)-1)/2+(n>6?2:n>5?1:0))*9.4*(v.ride&&!SHARE.has(v.ride)?1.32:1)*S*u,d=(rows-1)*ROW*S*u*Math.sin(to.el);M.push([c[0]-w-h,c[1]-tall-h,c[0]+w+h,c[1]+d+6]);const g=9.4*S*u;E.push([c[0]-w-h-g*2.5,c[1]-tall-h-10,c[0]+w+h+g*2.5,c[1]+d+6+ROW*S*u*Math.sin(to.el)]);
    // next to people who are standing still they may be nudged aside, or walk a row further down until they are clear of them
    if([...TOK.values()].some(o=>o.c&&!(o.k&&leg.ks.includes(o.k))&&o.c.t.some(w=>w.key===o.key&&Math.hypot(w.at[0]-at[0],w.at[1]-at[1])<30*S*k)))F.push([x-h,y-tall-h,x+h,y+6],[c[0]-w-h-t.px*.8,c[1]-tall-h-t.px*.9,c[0]+w+h+t.px*.8,c[1]+d+8+ROW*S*u*Math.sin(to.el)])}
   if(ks.includes(t.k)&&i===N/2)mid=[x,y-tall];
   // they join whoever is waiting at the end, so leave room for that row to grow
   if(go&&i===N)for(const o of TOK.values())if(o.c&&o!==t&&!(o.k&&leg.ks.includes(o.k))){const w=o.c.t.find(w=>w.key===o.key);if(w&&Math.hypot(w.at[0]-at[0],w.at[1]-at[1])<30*S*k){const e=project(w.at[0]+(r[0]*w.x+f[0]*w.z)*k,o.fy,w.at[1]+(r[1]*w.x+f[1]*w.z)*k),a=9.4*S*u,n=Math.min(3,leg.ks.length+1);F.push([e[0]-h-a*n,e[1]-tall-h,e[0]+h+a*n,e[1]+6+ROW*S*u*Math.sin(to.el)])}}}}
 prog=p0;Object.assign(cam0,was);camera(0);
 const lap=(L,l,t)=>L.reduce((n,q)=>n+Math.max(0,Math.min(l+b.w+4,q[2])-Math.max(l-4,q[0]))*Math.max(0,Math.min(t+b.h+4,q[3])-Math.max(t-4,q[1])),0),cost=(l,t)=>lap(taken,l,t)*40+lap(M,l,t)*4+lap(F,l,t)*8+lap(E,l,t)*.8;
 if(b.key===key&&cost(...b.at)<900){b.due=false;return b.at}
 let best=1e12,at=[8,topH];for(let t=topH;t<H-dockH-b.h-6;t+=10)for(let l=8;l<=W-b.w-8;l+=12){const far=Math.hypot(l+b.w/2-mid[0],t+b.h/2-mid[1]);if(far>=best)continue;const c=far+cost(l,t);if(c<best){best=c;at=[l,t]}}
 b.key=key;b.due=false;b.cost=best;return b.at=at}
// the legend, top left: the figures of everyone in this scene, photographed one by one with the same renderer
const PIC=new Map,SHOT=new THREE.Scene,LENS=new THREE.PerspectiveCamera(24,1,1,200);{const a=new THREE.HemisphereLight('#ffffff','#a39a80',2.2),b=new THREE.DirectionalLight('#fff4dc',2.4);b.position.set(-6,14,16);SHOT.add(a,b)}
const picKey=m=>m==='ga'&&white?'gw':m;
function photo(m,c){const n=112,o=m==='smaug'?beast('smaug'):figure(m,c),B=new THREE.Box3().setFromObject(o),tall=B.max.y,wide=m==='smaug'?46:7.6,h=Math.max(tall,wide),d=h/2/Math.tan(12*Math.PI/180)*1.04+3,e=document.createElement('canvas');e.width=e.height=n;
 o.rotation.y=m==='smaug'?-.9:-.3;SHOT.add(o);LENS.position.set(0,tall*.5+d*.2,d);LENS.lookAt(0,tall*.48,0);const r=gl.getPixelRatio(),v=n/r;gl.setViewport(0,0,v,v);gl.setScissor(0,0,v,v);gl.setScissorTest(true);gl.clear();gl.render(SHOT,LENS);e.getContext('2d').drawImage(gl.domElement,0,gl.domElement.height-n,n,n,0,0,n,n);gl.setScissorTest(false);gl.setViewport(0,0,W,H);SHOT.remove(o);return e.toDataURL()}
let legWho=[],legDue=false,legOpen=null,legBox=[0,0,0,0];try{legOpen=JSON.parse(localStorage.getItem('me3d-leg'))}catch{}
const legShown=()=>legOpen??(W>=1100&&H>=520);
function legend(){legDue=false;const on=legShown();$('legl').hidden=!on||!legWho.length;$('legb').setAttribute('aria-expanded',on);if(on){const L=legWho.map(([m,n,c])=>{if(m==='crebain')return`<li>${tile(m,c)}${n}</li>`;const k=picKey(m)+(c||'');if(!PIC.has(k))PIC.set(k,photo(m,c));return`<li><img src="${PIC.get(k)}" alt="">${n}</li>`}).join('');if($('legl').innerHTML!==L)$('legl').innerHTML=L}
 const e=$('leg');e.style.top=topH+4+'px';$('legl').style.maxHeight=Math.max(90,H-dockH-topH-70)+'px';legBox=[0,topH,e.offsetLeft+e.offsetWidth+6,topH+e.offsetHeight+10]}
// only the people who can be seen right now. The list waits until the picture has settled for a moment, so that it does not flicker
let legNew='',legAt=0;
function roll(){const now=new Map();for(const t of TOK.values())if(t.ok&&t.name&&t.sx>4&&t.sx<W-4&&t.sy>topH-10&&t.sy<H-dockH)now.set(t.name,[t.m,t.name,t.col]);const key=[...now.keys()].sort().join();if(key!==legNew){legNew=key;legAt=performance.now()}
 if(performance.now()-legAt<450)return;const old=legWho.filter(w=>now.has(w[1])).map(w=>now.get(w[1])),L=[...old,...[...now.values()].filter(w=>!old.includes(w))];if(L.map(w=>w[0]+w[1]).join()!==legWho.map(w=>w[0]+w[1]).join()){legWho=L;legDue=true}}
$('legb').onclick=()=>{legOpen=!legShown();try{localStorage.setItem('me3d-leg',JSON.stringify(legOpen))}catch{}legend()};
const LEAD=document.createElement('div');LEAD.className='lead';over.append(LEAD);let lineAt=0;
// where the creatures and battles are on the screen
const CORNER=V3();
function beastBoxes(){const o=[];for(const[k,b]of BEASTIES){if(k.startsWith('hall')||k.startsWith('lake'))continue;b.o.updateMatrixWorld();const B=b.box,x=[],y=[];for(let i=0;i<8;i++){CORNER.set(i&1?B.max.x:B.min.x,i&2?B.max.y:B.min.y,i&4?B.max.z:B.min.z).applyMatrix4(b.o.matrixWorld).project(cam);if(CORNER.z<1){x.push((CORNER.x+1)/2*W);y.push((1-CORNER.y)/2*H)}}if(!x.length)continue;const m=(Math.max(...x)-Math.min(...x))*.05,n=(Math.max(...y)-Math.min(...y))*.06;o.push(Object.assign([Math.min(...x)+m,Math.min(...y)+n,Math.max(...x)-m,Math.max(...y)-n],{o:b.o}));if(b.net){const N=b.net,q=[0,1,2,3,4,5,6,7].map(i=>project(i&1?N.max.x:N.min.x,i&2?N.max.y:N.min.y,i&4?N.max.z:N.min.z));o.push([Math.min(...q.map(p=>p[0])),Math.min(...q.map(p=>p[1])),Math.max(...q.map(p=>p[0])),Math.max(...q.map(p=>p[1]))])}}
 for(const t of TOK.values())if(t.m==='smaug'&&t.ok)o.push([t.sx-70,t.sy+t.px/2,t.sx+70,t.foot]);return o}
// the camera moves over a little, so that creatures and battles are in the picture together with the speaker
const talking=()=>{const q=TALK[saga][beat][talk],n=q&&speaker(q[0]);return n&&[...TOK.values()].find(t=>t.name===n)}; // who is speaking now, even in the first moment of a scene
function frameIn(){if(leg||!follow||held||sel||Math.abs(cam0.d/aim.d-1)>.15)return;const was={...cam0},there0=Math.hypot(cam0.x-aim.x,cam0.z-aim.z)*ppu()<25;for(let n=0;n<3;n++){Object.assign(cam0,aim);camera(0);const sp=talking()?.o.position,B=beastBoxes().filter(b=>!b.o||!sp||Math.hypot(b.o.position.x-sp.x,b.o.position.z-sp.z)<80);for(const t of TOK.values())if(t.fight&&!t.fight.sit){const q=project(t.o.position.x,t.fy,t.o.position.z);B.push([q[0]-t.px/2,q[1]-t.foot+t.sy-t.px/2,q[0]+t.px/2,q[1]])}if(atCrater(talk)){const x=P.doom[1],z=P.doom[2]-30*CRAG,p=[[-9,0],[9,0],[0,-8],[0,8]].map(([a,b])=>project(x+a*CRAG,height(x,z)+3,z+b*CRAG));B.push([Math.min(...p.map(q=>q[0])),Math.min(...p.map(q=>q[1])),Math.max(...p.map(q=>q[0])),Math.max(...p.map(q=>q[1]))])}const t=talking(),me=t&&project(t.o.position.x,t.fy??t.o.position.y,t.o.position.z);if(!B.length&&!(there0&&me?.[2]&&Math.abs(me[0]-W/2)<W&&Math.abs(me[1]-H/2)<H))break;const h=t?t.foot-t.sy+t.px/2:0;if(me)B.push([me[0]-30,me[1]-h,me[0]+(t&&spun()?W<600?95:30:30),me[1]]);
  const lim=[W>=820&&legShown()?legBox[2]+10:10,topH+8,W-72,H-dockH-10],u=[0,1].map(a=>{const lo=Math.min(...B.map(b=>b[a])),hi=Math.max(...B.map(b=>b[a+2])),A=lim[a],Z=lim[a+2];let s=hi-lo>Z-A?(A+Z-lo-hi)/2:lo<A?A-lo:hi>Z?Z-hi:0;if(me){const p=a?me[1]:me[0],l=a?h+50:34,hi2=!a&&W<600&&spun()?108:34;s=clip(s,A+l-p,Z-(a?4:hi2)-p)}return s});if(Math.abs(u[0])<3&&Math.abs(u[1])<3)break;const k=1/ppu(),r=right(cam0.yaw),f=near2(cam0.yaw),q=u[1]*k/Math.max(.45,Math.sin(cam0.el));aim.x-=r[0]*u[0]*k+f[0]*q;aim.z-=r[1]*u[0]*k+f[1]*q;limit(aim)}Object.assign(cam0,was);camera(0)}
function words(){const hit=(a,L)=>L.some(b=>a[0]<b[2]&&a[2]>b[0]&&a[1]<b[3]&&a[3]>b[1]),taken=[[W-66,0,W,380],[0,0,W<600?W-66:headR,topH],[0,H-dockH,W,H],leg&&legShown()?[0,topH,Math.max(legBox[2],180),H-dockH]:legBox],faces=[];
 for(const t of TOK.values()){const h=t.px,on=!leg&&TALK[saga][beat][talk]&&speaker(TALK[saga][beat][talk][0])===t.name;t.e.style.display=ON.ic&&t.ok&&t.foot>topH*.8?'':'none';t.e.style.width=t.e.style.height=h+'px';t.e.style.transform=`translate(${t.sx-h/2}px,${t.sy-h/2}px)`;t.e.classList.toggle('on',on);t.e.style.zIndex=on?3:2;t.on=on;faces.push([t.sx-h/2,t.sy-h/2,t.sx+h/2,Math.max(t.sy+h/2,t.foot)])}
 for(const[k,b]of BEASTIES)if(k.startsWith('orth')){const o=b.o,s=o.scale.x,L=[[-7,24],[7,24],[-7,36],[7,36]].map(([x,y])=>project(o.position.x+x*s,o.position.y+y*s,o.position.z+2*s));taken.push([Math.min(...L.map(p=>p[0])),Math.min(...L.map(p=>p[1])),Math.max(...L.map(p=>p[0])),Math.max(...L.map(p=>p[1]))])} // nor off the top of Orthanc
 if(floor?.act){const r=right(lay),P=[-1,1].flatMap(n=>[0,13].map(h=>{const u=(floor.act==='hallbalrog'?8+n*9:n*21)*floor.s;return project(floor.x+r[0]*u,floor.y+h*floor.s,floor.z+r[1]*u)}));taken.push([Math.min(...P.map(p=>p[0])),Math.min(...P.map(p=>p[1])),Math.max(...P.map(p=>p[0])),Math.max(...P.map(p=>p[1]))])} // keep words off a fight in a hall
 if(floor?.door){const r=right(lay),f=near2(lay),P=[-9,9].flatMap(u=>[0,23].map(h=>project(floor.x+(r[0]*u-f[0]*9)*floor.s,floor.y+h*floor.s,floor.z+(r[1]*u-f[1]*9)*floor.s)));taken.push([Math.min(...P.map(p=>p[0])),Math.min(...P.map(p=>p[1])),Math.max(...P.map(p=>p[0])),Math.max(...P.map(p=>p[1]))])} // and off the Doors of Durin
 // above the speaker, or slid sideways or up a little, or below the group. The bubble must point at the one who speaks: nobody else's face may be nearer to its tip. For someone in a front row, below comes first
 const F=[...TOK.values()].filter(q=>q.ok&&q.e.style.display!=='none'),creeps=beastBoxes();
 const place=(b,t,low)=>{const perch=t.m==='smaug'&&beat===12,creeps=perch?[]:beastBoxes();if(perch&&!b.keep&&!b.good){b.good=performance.now();b.keep={off:W<600?[-b.w/2,104]:[90,-10]}}const x=t.sx,y=t.sy-t.px/2-3,all=[...taken,...faces,...creeps],near=(l,T,un)=>{const X=l+clip(x-l,16,b.w-16),Y=un?T:T+b.h,d=q=>Math.hypot(clip(X,q.sx-q.px/2,q.sx+q.px/2)-X,clip(Y,q.sy-q.px/2,un?q.foot:q.sy+q.px/2)-Y),mine=d(t);return F.every(q=>q===t||d(q)>=mine-1)},free=(l,T,L=all)=>T>4&&T+b.h<H-dockH-4&&!hit([l,T,l+b.w,T+b.h],L),at=(s,up,dn)=>[clip(x-b.w/2+s*b.w,8,W-b.w-8),dn==null?y-b.h-10-up:low+dn],fits=k=>{const[l,T]=at(...k);return free(l,T)&&near(l,T,k[2]!=null)};
  const still=calm.matches||b.seen||performance.now()-lineAt>1500||Math.hypot(cam0.x-aim.x,cam0.z-aim.z)*ppu()<12&&Math.abs(cam0.d/aim.d-1)<.025&&Math.abs(cam0.yaw-aim.yaw)<.03;b.e.style.opacity=still?'':0; // words wait until the camera has arrived
  let L,T,under=false,k=b.keep;if(k&&(k.off?free(x+k.off[0],y+k.off[1]):fits(k)))b.good=performance.now();else if(k&&performance.now()-b.good>(leg?0:450))k=b.keep=null; // and then keep their place
  if(!k){const behind=F.some(q=>q!==t&&q.sy<t.sy-t.px*.5&&t.sy-q.sy<t.px*2.6&&Math.abs(q.sx-t.sx)<t.px*1.3),S5=[0,-.3,.3,-.42,.42],up=[0,14,30,48].flatMap(u=>S5.map(s=>[s,u])),dn=[12,28,44].flatMap(d=>S5.map(s=>[s,0,d]));k=(behind?[...dn,...up]:[...up,...dn]).find(fits);
   if(!k){const lap=(L,l,T)=>L.reduce((n,q)=>n+Math.max(0,Math.min(l+b.w,q[2])-Math.max(l,q[0]))*Math.max(0,Math.min(T+b.h,q[3])-Math.max(T,q[1])),0);let best=1e12,to=[8,topH];for(let T=topH;T<H-dockH-b.h-6;T+=8)for(let l=8;l<=W-b.w-8;l+=12){const un=T+b.h/2>y,c=lap([...taken,...faces],l,T)*4+lap(creeps,l,T)*1.5+Math.hypot(clip(x,l,l+b.w)-x,un?T-low:T+b.h-y)*1.4+(near(l,T,un)?0:90);if(c<best){best=c;to=[l,T]}}k={off:[to[0]-x,to[1]-y]}} // nothing is free: the spot that covers least, and a line to the speaker
   if(still){b.keep=k;b.good=performance.now()}}
  if(k.off){L=clip(x+k.off[0],8,W-b.w-8);T=clip(y+k.off[1],topH,H-dockH-b.h-6);under=T+b.h/2>y}else{[L,T]=at(...k);under=k[2]!=null}if(still)b.seen=true;
  const X=clip(x-L,16,b.w-16);b.e.classList.toggle('under',under);b.e.style.setProperty('--tx',X);b.e.style.transform=`translate(${L}px,${T}px)`;b.e.style.zIndex=5;taken.push([L-4,T-4,L+b.w+4,T+b.h+8]);
  const x0=L+X,y0=under?T:T+b.h,y1=under?(t.foot<y0?t.foot-4:t.sy):y+3,len=Math.hypot(x-x0,y1-y0),line=still&&len>20;LEAD.style.display=line?'':'none';if(line){LEAD.style.background=b.e.style.getPropertyValue('--c');LEAD.style.height=len+'px';LEAD.style.transform=`translate(${x0-2}px,${y0}px) rotate(${Math.atan2(x0-x,y1-y0)}rad)`}LEAD.live=frameN};
 const rowTop=t=>Math.min(...[...TOK.values()].filter(q=>Math.abs(q.sx-t.sx)<120&&Math.abs(q.sy-t.sy)<t.px*.8).map(q=>q.sy-q.px/2)),rowLow=t=>Math.max(...[...TOK.values()].filter(q=>q.c===t.c).map(q=>q.foot));
 if(!leg&&ON.say){const q=TALK[saga][beat][talk],t=[...TOK.values()].find(t=>t.on&&inside2(t));if(q&&t)place(bub('say',`“${q[1]}”<b>${q[0]}</b>`,voice(q[0])),t,rowLow(t))}
 if(leg&&ON.go){const m=new Map();for(const k of leg.ks){const s=goText(k);if(s)m.set(s,[...(m.get(s)||[]),k])}for(const[s,ks]of m){const T=[...TOK.values()].filter(t=>ks.includes(t.k)&&!(t.m==='co'&&chasing())&&(inside2(t)||t.ok&&t.sx>-60&&t.sx<W+60&&t.foot>20&&t.sy<H-dockH+10));if(!T.length)continue;const b=bub('go',`<b>${folk(ks)}</b>${s}`),[L,U]=berth(b,ks,taken);b.e.style.transform=`translate(${L}px,${U}px)`;b.e.style.zIndex=5;taken.push([L-4,U-4,L+b.w+4,U+b.h+4])}
  if(chasing()&&ON.say){const t=TOK.get('co:co');if(t&&inside2(t))place(bub('say','“I have signed the contract!”<b>Bilbo</b>',voice('Bilbo')),t,t.foot)}}if(LEAD.live!==frameN)LEAD.style.display='none';
 for(const[k,b]of BB)if(b.live!==frameN){b.e.remove();BB.delete(k)}
 taken.push(...faces,...creeps);const here=sel||focus,used=new Set(Object.values(ST[saga][beat][4]).flat().filter(w=>typeof w==='string'));
 for(const p of PL.map(p=>({p,s:p.id===here?-9:p.r+(used.has(p.id)?-2:0)})).sort((a,b)=>a.s-b.s).map(q=>q.p)){const q=project(p.x,ground(p.x,p.z),p.z);let show=q[2]&&q[0]>10&&q[0]<W-10&&q[1]>10&&q[1]<H-dockH-6&&!(cam0.d>1000&&p.r>2&&p.id!==here)&&!(cam0.d>650&&p.r>3);
  if(show){show=false;for(const[dx,dy]of[[-p.w/2,8],[-p.w/2,26],[-p.w/2,46],[24,-6],[-p.w-24,-6],[-p.w/2,66]]){const a=[q[0]+dx,q[1]+dy,q[0]+dx+p.w,q[1]+dy+p.h];if(a[0]>4&&a[2]<W-4&&a[3]<H-dockH&&!hit(a,taken)){taken.push([a[0]-4,a[1]-2,a[2]+4,a[3]+2]);p.e.style.transform=`translate(${Math.round(a[0])}px,${Math.round(a[1])}px)`;show=true;break}}}
  p.e.style.display=show?'':'none';p.e.classList.toggle('here',p.id===here)}}

/* ---------- playing a scene ---------- */
// The story runs on one clock. A step is either a journey under way (anim) or a wait for the next step (wake). Pause freezes whichever it is, and Play carries on from the same moment
let paused=false,wake=null;
const busy=()=>!paused&&!!(anim||wake),button=()=>{const on=busy();$('goicon').setAttribute('d',on?'M6 4h4v16H6zM14 4h4v16h-4z':'M7 4l13 8-13 8z');$('go').setAttribute('aria-label',on?'Pause':'Play')};
function tock(){clearTimeout(talkT);if(wake){wake.at=performance.now();talkT=setTimeout(()=>{const f=wake.f;wake=null;f()},wake.left)}}
const later=(f,ms)=>{wake={f,left:ms};if(!paused)tock();button()};
function halt(){if(paused)return;paused=true;clearTimeout(talkT);if(wake)wake.left=Math.max(250,wake.left-(performance.now()-wake.at));button()}
function resume(){paused=false;tock();button()}
function closeUp(i){const T=TALK[saga][beat],all=T.map((_,j)=>spokenAt(j)),near=W<600?70:120,set=new Set([i]);for(let more=true;more;){more=false;all.forEach((p,j)=>{if(!set.has(j)&&[...set].some(n=>Math.hypot(p[0]-all[n][0],p[1]-all[n][1])<near)){set.add(j);more=true}})}
 const fires=(WILD[saga][beat]||[]).filter(w=>w[0].startsWith('beacon')&&i>=w[4][0]&&i<=w[4][1]);if(fires.length){focus=ST[saga][beat][1];look(fires.map(w=>warp(w[3])).concat([pt('minas'),pt('edoras')]),W<600?640:520,.7);return} // the whole chain of beacons
 const q=[...set].map(j=>all[j]),me=all[i];for(const w of WILD[saga][beat]||[])if([...set].some(j=>j>=w[4][0]&&j<=w[4][1])){if(Array.isArray(w[3])){const p=warp(w[3]);if(Math.hypot(p[0]-me[0],p[1]-me[1])<150)q.push([p[0]-(HOST[w[0]]?22:8),p[1]],[p[0]+(HOST[w[0]]?22:8),p[1]])}else if(!w[3]||trips[saga][w[3]]){const c=w[3]?me:pt(ST[saga][beat][1]);if(Math.hypot(c[0]-me[0],c[1]-me[1])<60){const u=w[2]*(HOST[w[0]]?34:24);q.push([c[0]+u,c[1]+(w[0].startsWith('hall')?-34:w[0].startsWith('orth')?-40:w[2]?0:26)]);if(/^hall[^do]/.test(w[0]))q.push([c[0],c[1]+38])}}}
 const n=[...PL].sort((a,b)=>Math.hypot(a.x-me[0],a.z-me[1])-Math.hypot(b.x-me[0],b.z-me[1]))[0];focus=Math.hypot(n.x-me[0],n.z-me[1])<30?n.id:ST[saga][beat][1];
 look(q.concat(q.map(p=>[p[0],p[1]-14])),W<600?205:215,.74,me);
 if(follow&&!sel&&(WILD[saga][beat]||[]).some(w=>w[0].startsWith('orth')&&i>=w[4][0]&&i<=w[4][1])){const o=MARK.isengard.position;Object.assign(aim,{x:o.x+(W<600?0:8),z:o.z+6,d:W<600?330:245,el:.5})} // the whole of Orthanc, from its top down to the people below
 if(follow&&!sel&&W<600&&spun())Object.assign(aim,{d:300});if(follow&&!sel&&atCrater(i))Object.assign(aim,limit({x:P.doom[1],z:P.doom[2]-14*CRAG,d:(W<600?300:250)/own,yaw:aim.yaw,el:.72}));if(follow&&!sel&&saga==='hobbit'&&beat===12&&TALK[saga][beat][i][2]!=='laketown')Object.assign(aim,limit({x:P.erebor[1],z:P.erebor[2]-30,d:(W<600?400:340)/own,yaw:0,el:.5}))}
const spun=()=>saga==='hobbit'&&beat===9&&(talk===2||talk===3); // among the spiders
const atCrater=i=>saga==='lotr'&&beat===29&&i>=3; // the last act happens at the edge of the fire
function step(n,force){clearTimeout(talkT);paused=false;wake=null;anim=null;const s=STEPS[n],T=TALK[saga][beat];setTo(n);if(force)held=true;
 const next=ms=>{if(n<STEPS.length-1)later(()=>step(n+1),ms/speed);else if(playing)later(()=>beat>=ST[saga].length-1?stop():show(beat+1),(ms+900)/speed);else button()};
 if(s.ks){leg=s;prog=0;JN=null;for(const k of s.ks)PR[k]=along(0,k);const q=s.ks.flatMap(k=>[...Array(13).keys()].map(n=>cut(trips[saga][k][beat],along(n/12,k)).at(-1))),to=ST[saga][beat][4][s.ks[0]].at(-1);focus=typeof to==='string'?to:ST[saga][beat][1];look(W<600?q.concat([0,12].flatMap(n=>[-36,36].map(d=>[q[n][0]+d,q[n][1]]))):q,W<600?230:260,.84);if(fleet(1,()=>0)&&FLEET[saga]?.[beat]&&follow&&!sel){ride=true;aim.d=W<600?330:300;travel(aim);held=false} // on a phone, leave room at both ends for the row of people there
 
  const said=Math.max(...s.ks.map(k=>goText(k)?.length||0)),ms=Math.min(10500,4600+Math.max(...s.ks.map(k=>span(trips[saga][k][beat])))*9*(s.to-s.from)),move=p=>{prog=p;for(const k of s.ks)PR[k]=along(p,k);drawRoads();if(ride&&!held&&follow)travel(aim)};if(calm.matches){move(1);next(1800+said*70);return}
  let t=0;move(0);anim=dt=>{t=Math.min(1,t+dt*1000*speed/ms);move(t<.5?2*t*t:1-2*(1-t)*(1-t));if(t>=1){anim=null;next(Math.max(2300,1800+said*70-ms))}};button();return}
 leg=null;prog=1;talk=s.say;lineAt=performance.now();closeUp(talk);drawRoads();next(Math.max(1800+T[talk][1].length*50,(WILD[saga][beat]||[]).some(w=>w[1]&&w[4][0]===talk)?4600:0)+700)}
function show(i,o={}){clearTimeout(talkT);own=1;beat=clip(i,0,ST[saga].length-1);if(robe())drop(TOK,'ga:ga');SLOT.clear();floor=null;opened=performance.now();sel=null;talk=-1;leg=null;PR={};anim=null;layTo=follow?sway()+turn:aim.yaw;plan();routes();fires();chrome();try{localStorage.setItem('me3d-at',JSON.stringify([saga,beat]))}catch{}step(o.jump?STEPS.findIndex(s=>s.say===0):0,true)}
function setSaga(s,i=0,o){if(s!==saga){saga=s;for(const k of[...TOK.keys()])drop(TOK,k)}show(i,o)}
function stop(){playing=false;wake=null;clearTimeout(talkT);button()}
const on=()=>{playing=playing&&busy()}; // going to another scene keeps the story playing, if it was
const FIRE={};function fires(){for(const[k,on,n,s,x,z,y]of[['laketown',saga==='hobbit'&&beat===13,7,1.3,2,-6,4],['pines',saga==='hobbit'&&beat===5,8,1.2,0,-14,0]]){if(on&&!FIRE[k]){const f=FIRE[k]=flame(n,s);f.position.set(P[k][1]+x,ground(P[k][1]+x,P[k][2]+z)+y*bulk(k),P[k][2]+z);scene.add(f)}if(FIRE[k])FIRE[k].visible=on}}

/* ---------- page ---------- */
const tile=(m,c)=>pic(m,c).replace(/<i (class="sq" )?/,(_,q)=>`<i class="p${q?' sq':''}" `);
function chrome(){const S0=ST[saga],b=S0[beat];for(const s of['hobbit','lotr'])$('s-'+s).setAttribute('aria-pressed',s===saga);$('scrub').max=S0.length-1;$('scrub').value=beat;$('scrub').setAttribute('aria-valuetext',b[2]);$('prev').disabled=!beat;$('next').disabled=beat===S0.length-1;for(const i of['prev','next'])$(i).style.opacity=$(i).disabled?.35:1;
 button();for(const i of['prev','next'])if($(i).disabled&&document.activeElement===$(i))$('go').focus({preventScroll:true});
 if(sel){const p=site(sel);$('info').innerHTML=`<h2 id="title">${p[0]}</h2><p id="text">${p[4]}${p[5]?` <span class="soft">Filmed at: ${p[5]}</span>`:''}</p><button class="link" id="back">Back to the story</button>`;$('back').onclick=()=>{home();if(left.ran)resume()}}
 else $('info').innerHTML=`<h2 id="title">${b[2]}</h2><p id="text" class="story"><span class="soft">${film()[0]}.</span> ${b[3]}</p>`;
 for(const k in PARTY[saga])PR[k]??=1;
 if(!$('drawer').hidden)drawer();size()}
const fold=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’']/g,'').toLowerCase();
function drawer(){const D=$('drawer'),v=$('q')?.value||'',top=D.scrollTop,at=D.contains(document.activeElement)?document.activeElement:null,back=at&&(at.id?'#'+at.id:at.dataset.i?`[data-i="${at.dataset.i}"]`:0);D.innerHTML=`<div class="head"><h2>Scenes and places</h2><button id="shut" aria-label="Close"><svg class="i" viewBox="0 0 24 24"><path d="M5 5l14 14M19 5L5 19"/></svg></button></div><input id="q" type="text" placeholder="Find a place" aria-label="Find a place" autocomplete="off"><div id="hits"></div>
 ${Object.entries(FILMS).filter(f=>f[1][2]===saga).map(([k,f])=>`<h3>${f[0]}, ${f[1]}</h3>${ST[saga].map((x,i)=>x[0]===k?`<button class="row" data-i="${i}" aria-current="${i===beat&&!sel}"><span>${x[2]}</span><small>${P[x[1]][0]}</small></button>`:'').join('')}`).join('')}
 <h3>Options</h3>${[['follow','Move the camera with the story',follow],['go','Journey bubbles',ON.go],['say','Speech bubbles',ON.say],['cr','Creatures and battles',ON.cr],['ic','Icons above the characters',ON.ic],['pg','3D figures',ON.pg]].map(([k,n,c])=>`<label class="check"><input type="checkbox" id="on-${k}" ${c?'checked':''}>${n}</label>`).join('')}
 <h3>Moving around</h3><p>Drag to move. Pinch or scroll to zoom. Turn and tilt with two fingers, the right mouse button, or Shift and drag.</p><p class="soft">Unofficial fan map. It follows the films, not the books; heights, distances and routes are approximate. Conversations mix famous lines, quoted from memory, with lines written for this map.</p>`;
 $('q').value=v;$('q').oninput=find;$('q').onkeydown=e=>{if(e.key==='Enter')$('hits').querySelector('button')?.click()};find();D.scrollTop=top;if(back)D.querySelector(back)?.focus({preventScroll:true})}
const find=()=>{const v=fold($('q').value.trim()),m=v?sites().filter(([,p])=>fold(p[0]).includes(v)):[];$('hits').innerHTML=!v?'':m.length?m.map(([k,p])=>`<button class="row" data-k="${k}"><span>${p[0]}</span></button>`).join(''):'<p>No place by that name.</p>'};
const shut=()=>{$('drawer').hidden=true;$('more').setAttribute('aria-expanded',false);$('more').focus({preventScroll:true})};
$('more').onclick=()=>{$('drawer').hidden=false;$('more').setAttribute('aria-expanded',true);drawer();$('shut').focus()};
$('drawer').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.id==='shut')return shut();if(b.dataset.i){on();show(+b.dataset.i);if(W<820)shut()}if(b.dataset.k){openPlace(b.dataset.k);if(W<820)shut()}};
$('drawer').onchange=e=>{const k=e.target.id.slice(3);if(k==='follow'){follow=e.target.checked;if(follow){held=true;const i=STEPS.findIndex(s=>s.say===talk);if(!leg&&i>=0)closeUp(talk)}}else if(k==='ic'||k==='pg')looks(k,e.target.checked);else if(k in ON)ON[k]=e.target.checked};
addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('drawer').hidden)shut()});
let left={}; // where the story was when a place was opened
function home(){sel=null;aim={...left.aim};held=left.held;chrome()}
function openPlace(id){if(!sel)left={ran:busy(),aim:{...aim},held};halt();sel=id;const p=site(id),land=id.startsWith('land'),far=['doom','gundabad','baraddur','erebor','caradhras','isengard','minas'].includes(id);aim=limit({x:p[1],z:p[2]-(land?0:far?18:9),d:(W<600?200:175)*(land?2.6:far?1.35:1),yaw:aim.yaw,el:.6});chrome()}
$('s-hobbit').onclick=()=>{on();setSaga('hobbit')};$('s-lotr').onclick=()=>{on();setSaga('lotr')};$('prev').onclick=()=>{on();show(beat-1)};$('next').onclick=()=>{on();show(beat+1)};
$('go').onclick=()=>{if(busy())return halt();playing=true;if(sel)home();if(anim||wake)resume();else show(beat>=ST[saga].length-1?0:beat+1)};
$('scrub').oninput=e=>{const i=+e.target.value;on();show(i,{jump:1})};
const SPEEDS=[1,1.5,2,.5],setSpeed=v=>{speed=SPEEDS.includes(v)?v:1;$('speed').textContent=(speed===.5?'½':speed)+'×';$('speed').setAttribute('aria-label',`Speed ${speed} times. Change speed`)};let sp=1;try{sp=+localStorage.getItem('me3d-speed')||1}catch{}setSpeed(sp);$('speed').onclick=()=>{setSpeed(SPEEDS[(SPEEDS.indexOf(speed)+1)%4]);try{localStorage.setItem('me3d-speed',speed)}catch{}};
// the round icons and the 3D figures can each be hidden, but not both, or nobody would be left on the map
const looks=(k,v)=>{ON[k]=v;if(!v)ON[k==='ic'?'pg':'ic']=true;SLOT.clear();for(const[q,name]of[['ic','me3d-icons'],['pg','me3d-pegs']]){$(q).setAttribute('aria-pressed',ON[q]);$(q).classList.toggle('off',!ON[q]);if($('on-'+q))$('on-'+q).checked=ON[q];try{localStorage.setItem(name,ON[q]?1:0)}catch{}}};
{const was=n=>{try{return localStorage.getItem(n)!=='0'}catch{return true}},p=was('me3d-pegs'),i=was('me3d-icons');looks('pg',p);if(p)looks('ic',i)}for(const k of['ic','pg'])$(k).onclick=()=>looks(k,!ON[k]);
let own=1,tip=null; // how far the viewer has zoomed in or out themselves in this scene, and their own tilt: the camera keeps both as it moves on
const zoom=f=>{const d=aim.d;aim.d*=f;limit(aim);own*=aim.d/d;held=true},spin=a=>{turn+=a;aim.yaw+=a};
$('zin').onclick=()=>zoom(.7);$('zout').onclick=()=>zoom(1.43);$('left').onclick=()=>spin(-Math.PI/6);$('right').onclick=()=>spin(Math.PI/6);$('tilt').onclick=()=>{tip=aim.el=aim.el>1.1?.42:aim.el>.6?1.3:.8;held=true};$('all').onclick=()=>{const d=aim.d;turn=0;tip=null;whole();own*=aim.d/d;held=true};

/* ---------- touch, mouse and keys ---------- */
let slid=0;const pts=new Map,pan=(dx,dy)=>{const k=1/ppu(),r=right(cam0.yaw),f=near2(cam0.yaw),q=dy*k/Math.max(.45,Math.sin(cam0.el));for(const a of[aim,cam0]){a.x-=r[0]*dx*k+f[0]*q;a.z-=r[1]*dx*k+f[1]*q;limit(a)}held=true};
stage.addEventListener('contextmenu',e=>e.preventDefault());
stage.addEventListener('pointerdown',e=>{const b=e.target.closest('button');if(b&&!b.matches('.place'))return;slid=0;if(!b)stage.setPointerCapture(e.pointerId);pts.set(e.pointerId,[e.clientX,e.clientY]);stage.classList.add('drag');aim={...aim,x:cam0.x,z:cam0.z}});
stage.addEventListener('pointermove',e=>{const p=pts.get(e.pointerId);if(!p)return;const n=[e.clientX,e.clientY];slid+=Math.hypot(n[0]-p[0],n[1]-p[1]);if(slid<=5&&e.target.closest('.place'))return;if(!stage.hasPointerCapture(e.pointerId))stage.setPointerCapture(e.pointerId);if(pts.size===1){if(e.buttons===2||e.shiftKey){spin((n[0]-p[0])*-.006);cam0.yaw+=(n[0]-p[0])*-.006;tip=aim.el=cam0.el=clip(cam0.el+(n[1]-p[1])*.005,.3,1.45);held=true}else pan(n[0]-p[0],n[1]-p[1])}
 else if(pts.size===2){const o=[...pts].find(q=>q[0]!==e.pointerId)[1],a0=Math.atan2(p[1]-o[1],p[0]-o[0]),a1=Math.atan2(n[1]-o[1],n[0]-o[0]),l0=Math.hypot(p[0]-o[0],p[1]-o[1]),l1=Math.hypot(n[0]-o[0],n[1]-o[1]);let a=a1-a0;if(a>Math.PI)a-=2*Math.PI;if(a<-Math.PI)a+=2*Math.PI;spin(a);cam0.yaw+=a;own/=cam0.d;aim.d=cam0.d=clip(cam0.d*l0/Math.max(1,l1),70,1900);own*=cam0.d;tip=aim.el=cam0.el=clip(cam0.el+(n[1]-p[1])*.0025,.3,1.45);held=true}pts.set(e.pointerId,n)});
for(const t of['pointerup','pointercancel'])stage.addEventListener(t,e=>{pts.delete(e.pointerId);if(!pts.size)stage.classList.remove('drag')});
stage.addEventListener('wheel',e=>{e.preventDefault();zoom(Math.exp(clip(e.deltaY,-160,160)*.0022))},{passive:false});
stage.addEventListener('keydown',e=>{const m={ArrowLeft:[60,0],ArrowRight:[-60,0],ArrowUp:[0,60],ArrowDown:[0,-60]}[e.key];if(m){pan(...m);e.preventDefault()}else if(e.key==='+'||e.key==='=')zoom(.8);else if(e.key==='-')zoom(1.25);else if(e.key==='q')spin(-.2);else if(e.key==='e')spin(.2)});

let slept=false;document.addEventListener('visibilitychange',()=>{if(document.hidden){slept=busy();if(slept)halt()}else if(slept){slept=false;resume()}});
addEventListener('keydown',e=>{if(e.key===' '&&!e.target.closest('input,button,#drawer')){e.preventDefault();$('go').click()}});

/* ---------- start ---------- */
function size(){stage.style.bottom=$('dock').offsetHeight+'px';W=stage.clientWidth||1;H=stage.clientHeight||1;{const h=document.querySelector('header').getBoundingClientRect();topH=h.bottom+6;headR=h.right+8}const r=Math.min(devicePixelRatio||1,small?1.6:2);if(gl.getPixelRatio()!==r)gl.setPixelRatio(r);const c=gl.domElement;if(c.width!==Math.floor(W*r)||c.height!==Math.floor(H*r)){gl.setSize(W,H,false);cam.aspect=W/H;legDue=true;if(frameN){camera(0);draw()}}}
const sizeRO=new ResizeObserver(size);const isNight=()=>{const t=document.documentElement.dataset.theme;return t?t==='dark':matchMedia('(prefers-color-scheme:dark)').matches};
let clock=0,last=0;
function frame(t){requestAnimationFrame(frame);const dt=Math.min(.1,(t-last)/1000||0);last=t;if(!calm.matches)clock+=dt;frameN++;if(!paused)anim?.(dt);camera(dt);const cl=people(dt);creatures(cl);frameIn();
 if(leg&&follow&&!held&&!sel&&!ride){const X=[...TOK.values()].filter(t=>t.go&&t.ok).map(t=>t.sx);if(X.length){const m=46,ml=W>=820&&legShown()?legBox[2]+30:m,lo=Math.min(...X),hi=Math.max(...X),d=lo<ml?lo-ml:hi>W-m?hi-W+m:0;if(d&&Math.abs(d)<240&&hi-lo<W-m-ml){const r=right(cam0.yaw),k=d/ppu()*Math.min(1,dt*3);aim.x+=r[0]*k;aim.z+=r[1]*k;limit(aim)}}} // travellers near the edge stay in view
 for(const f of TICK)f(clock);if(FIRE.laketown)FIRE.laketown.visible=saga==='hobbit'&&beat===13&&pg('sm')>.95;if(FIRE.pines)FIRE.pines.visible=saga==='hobbit'&&beat===5&&talk>=3;for(const k in FIRE)if(FIRE[k].visible)FIRE[k].userData.tick(clock);
 // the Dark Tower falls with the Ring
 const fall=saga==='lotr'&&(beat>29||beat===29&&!leg&&talk===TALK.lotr[29].length-1);MARK.baraddur.userData.y??=MARK.baraddur.position.y;const y0=MARK.baraddur.userData.y;MARK.baraddur.position.y+=((fall?y0-92*BIG:y0)-MARK.baraddur.position.y)*Math.min(1,dt*(fall?1.1:9));MARK.baraddur.rotation.z=fall?Math.sin(clock*30)*.012:0;
 roll();if(legDue)legend();draw();words()}
const bar=(n,s)=>new Promise(r=>{$('bar').style.width=n+'%';$('what').textContent=s;requestAnimationFrame(()=>setTimeout(r,20))});
(async()=>{await bar(15,'Raising the mountains');try{await Promise.race([Promise.all(['italic 30px Almendra','700 16px Almendra','500 17px "Alegreya Sans"'].map(f=>document.fonts.load(f))),new Promise(r=>setTimeout(r,2500))])}catch{}
 terrain();lettering();await bar(50,'Planting Mirkwood');forest();await bar(75,'Building Minas Tirith');landmarks();await bar(92,'Gathering the company');const dusk=()=>light(isNight());dusk();const themeMO=new MutationObserver(dusk);themeMO.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});matchMedia('(prefers-color-scheme:dark)').addEventListener('change',dusk);
 size();sizeRO.observe(stage);sizeRO.observe($('dock'));measure();document.fonts.ready.then(measure);let at=0;try{const s=JSON.parse(localStorage.getItem('me3d-at'));if(s&&ST[s[0]]?.[s[1]]){saga=s[0];at=s[1]}}catch{}
 whole();Object.assign(cam0,aim);show(at);requestAnimationFrame(frame);$('wait').style.opacity=0;setTimeout(()=>$('wait').remove(),550)})();
