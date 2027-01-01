/* Glimpses: ten small picture windows, one per project, for the website's window board.
   No words inside, just dots, blocks and ASCII art that hint at what the project does.
   Load before the site's main script, then add one to a scene:  +glimpse('narralink','left:3%;top:55%;--r:-2deg')
   Click (or Enter) makes something happen. With reduced motion it shows a finished still and a click moves to the next one. */
const glimpse=(()=>{
const CW=8,CH=16,DPR=3,TICK=100;
const rnd=n=>{const v=Math.sin(n*127.1+11.7)*43758.5453;return v-Math.floor(v)};
const lerp=(a,b,u)=>a+(b-a)*u,clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),ease=u=>{u=clamp(u);return u*u*(3-2*u)};
const mix=(a,b,u)=>{const p=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),A=p(a),B=p(b);return '#'+A.map((v,i)=>Math.round(lerp(v,B[i],u)).toString(16).padStart(2,'0')).join('')};

/* the drawing surface: character cells, plus a 2x4 grid of dots inside each cell */
class Ink{
  constructor(c,w,h){this.c=c;this.w=w;this.h=h}
  t(x,y,s,col){const c=this.c;c.fillStyle=col;c.font="700 13.33px 'JetBrains Mono',Consolas,monospace";c.textAlign='center';c.textBaseline='middle';[...s].forEach((ch,i)=>{if(ch!==' ')c.fillText(ch,(x+i+.5)*CW,(y+.5)*CH+.5)})}
  art(x,y,lines,col){lines.forEach((l,i)=>this.t(x,y+i,l,col))}
  big(x,y,ch,size,col){const c=this.c;c.fillStyle=col;c.font=`800 ${size}px 'JetBrains Mono',Consolas,monospace`;c.textAlign='center';c.textBaseline='middle';c.fillText(ch,x*CW,y*CH+1)}
  /* these four take plain pixels */
  poly(pts,col){const c=this.c;c.fillStyle=col;c.beginPath();pts.forEach(q=>c.lineTo(...q));c.closePath();c.fill()}
  path(pts,col,w=1,dash=[]){if(pts.length<2)return;const c=this.c;c.strokeStyle=col;c.lineWidth=w;c.lineJoin=c.lineCap='round';c.setLineDash(dash);c.beginPath();pts.forEach(q=>c.lineTo(...q));c.stroke();c.setLineDash([])}
  oval(x,y,rx,ry,col,w){const c=this.c;c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.ellipse(x,y,rx,ry,0,0,7);c.stroke()}
  pin(x,y,col,hole){const c=this.c;c.fillStyle=col;c.beginPath();c.arc(x,y-13,7,2.6,.54);c.lineTo(x,y);c.fill();c.fillStyle=hole;c.beginPath();c.arc(x,y-13,2.7,0,7);c.fill()}
  box(x,y,w,h,col,r=0){const c=this.c;c.fillStyle=col;c.beginPath();c.roundRect(x*CW,y*CH,w*CW,h*CH,r);c.fill()}
  frame(x,y,w,h,col,r=0,t=2){const c=this.c;c.strokeStyle=col;c.lineWidth=t;c.beginPath();c.roundRect(x*CW,y*CH,w*CW,h*CH,r);c.stroke()}
  dot(x,y,col,r=1.45){x=Math.round(x);y=Math.round(y);if(x<0||y<0||x>=this.w*2||y>=this.h*4)return;const c=this.c;c.fillStyle=col;c.beginPath();c.arc(x*4+2,y*4+2,r,0,7);c.fill()}
  line(x0,y0,x1,y1,col,u=1,gap=1){const n=Math.max(1,Math.round(Math.max(Math.abs(x1-x0),Math.abs(y1-y0))));for(let i=0;i<=n*u;i+=gap)this.dot(lerp(x0,x1,i/n),lerp(y0,y1,i/n),col)}
  disc(x,y,r,col,skip){for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++)if(i*i+j*j<=r*r+r*.6&&!(skip&&skip(i,j)))this.dot(x+i,y+j,col)}
  ring(x,y,r,col,from=0,to=1){const n=Math.ceil(r*7);for(let i=Math.round(n*from);i<n*to;i++)this.dot(x+Math.cos(i/n*6.283-1.57)*r,y+Math.sin(i/n*6.283-1.57)*r,col)}
}

/* draw(g, t, p, q): t = ticks since it appeared, p = number of clicks, q = ticks since the last click
   still(p): which [t,q] makes a good picture when nothing may move */
const SCENES={
narralink:{name:'NarraLink',bar:'#3a3470',bg:'#15172f',alt:'Photos, songs and messages fall into an open storybook under the moon.',
  still:p=>[150+p*31,170],
  draw(g,t,p,q){
    for(let i=0;i<22;i++){const x=rnd(i)*68,y=rnd(i+50)*24;g.dot(x,y,(t+i*7)%40<5?'#ffffff':'#5b62a8',(t+i*7)%40<5?1.8:1.1)}
    g.disc(55,10,7,'#ffe3a1',(i,j)=>(i-4)**2+(j+2)**2<36);
    g.box(3.4,7,27.2,4.55,'#8a4a2c',5);g.box(4.2,6.6,12.6,4.55,'#fdf3d9',3);g.box(17.2,6.6,12.6,4.55,'#f6e7c2',3);g.box(16.8,6.5,.4,4.7,'#c9a673');
    /* the story writes itself */
    const ink=q<14?q*5:(t*.55)%92,w=[10,9,10,5,10,8,10,6];let n=ink;
    w.forEach((len,i)=>{const k=clamp(Math.floor(n),0,len);n-=len;g.t(i<4?5.4:18.4,6.7+(i%4)*1.05,'~'.repeat(k),i%4?'#6a5a7d':'#c0562f')});
    const th=[['[o]','#7fd4ff'],['♪','#ff9ecb'],['@','#9df0b0'],['<3','#ff7a7a'],['#','#ffc857'],[':)','#c9b6ff']],N=q<26?6:4;
    for(let i=0;i<N;i++){const u=((t*(q<26?2:1)+i*60/N)%60)/60,x0=2+i*29/N,e=u*u;const [s,c]=th[(i+p)%6];if(u<.94)g.t(lerp(x0,16-s.length/2,e),lerp(-.6,6,u),s,c)}
    if(q<10)for(let i=0;i<12;i++){const a=i/12*6.283;g.dot(34+Math.cos(a)*(6+q*3),26+Math.sin(a)*(3+q*1.6),'#ffe3a1')}
  }},
osm:{name:'osm-ai-journey',bar:'#14122e',bg:'#0b0a1f',alt:'A city at night seen from above, with a glowing route running through the streets to a beacon.',
  still:p=>[60+p*9,[40,70,30,52][p%4]],
  draw(g,t,p,q){
    const A=23.6,Bk=12.1,ox=136,oy=53,P=(i,j,z=0)=>[ox+(i-j)*A,oy+(i+j)*Bk-z];
    for(let i=0;i<26;i++)g.dot(rnd(i+3)*68,rnd(i+31)*11,(t+i*7)%50<4?'#fff':'#4b4a86',(t+i*7)%50<4?1.6:.9);
    g.poly([P(-.3,-.3),P(5.3,-.3),P(5.3,5.3),P(-.3,5.3)],'#15133a');g.poly([P(-.3,5.3),P(5.3,5.3),P(5.3,5.3,-7),P(-.3,5.3,-7)],'#25205e');g.poly([P(5.3,-.3),P(5.3,5.3),P(5.3,5.3,-7),P(5.3,-.3,-7)],'#1b1748');
    /* river */
    g.poly([P(-.3,3.14),P(5.3,3.14),P(5.3,3.86),P(-.3,3.86)],'#0f4f86');for(let k=0;k<20;k++){const i=(k*.29+t*.012)%5.6-.3,j=3.22+(k*7%5)*.13;g.path([P(i,j),P(Math.min(5.3,i+.16),j)],'#56c8f2',1.3)}
    for(let n=0;n<6;n++){g.path([P(n,-.3),P(n,5.3)],'#37327a',4);g.path([P(-.3,n),P(5.3,n)],'#37327a',4)}
    const R=[[[0,5],[0,2],[2,2],[2,1],[5,1]],[[5,1],[5,4],[3,4],[3,5]],[[3,5],[3,2],[1,2],[1,0]],[[1,0],[1,3],[0,3],[0,5]]],k=(p+Math.floor(q/90))%4,r=R[k],kk=q%90;
    const len=r.slice(1).reduce((n,b,i)=>n+Math.abs(b[0]-r[i][0])+Math.abs(b[1]-r[i][1]),0),at=d=>{for(let i=1;i<r.length;i++){const a=r[i-1],b=r[i],L=Math.abs(b[0]-a[0])+Math.abs(b[1]-a[1]);if(d<=L||i===r.length-1){const u=clamp(d/L);return [lerp(a[0],b[0],u),lerp(a[1],b[1],u)]}d-=L}};
    const go=len*clamp(kk/56),trail=[];for(let d=0;d<go;d+=.1)trail.push(P(...at(d)));trail.push(P(...at(go)));
    const ahead=[];for(let d=go;d<=len;d+=.1)ahead.push(P(...at(d)));
    g.path(ahead,'#8a83d8',1.6,[2,5]);
    for(let n=0;n<7;n++){const u=(t*.018+n*.37)%1,l=n%6,a=n%2?P(l,5.3-u*5.6):P(-.3+u*5.6,l);g.c.fillStyle=n%2?'#ff6b6b':'#fff3b0';g.c.fillRect(a[0]-1.2,a[1]-1,2.4,1.8)}
    g.path(trail,'#ff2e9a55',9);g.path(trail,'#ff4fb0',3.4);g.path(trail,'#ffd6ee',1.2);
    /* buildings, back to front; a click makes them rise again in a wave */
    for(let s=0;s<9;s++)for(let i=0;i<5;i++){const j=s-i;if(j<0||j>4||j===3)continue;const n=i*5+j,a=i+.2,b=i+.8,c=j+.2,d=j+.8;
      if(n===12||n===4){g.poly([P(a,c),P(b,c),P(b,d),P(a,d)],'#1d6b4f');for(let m=0;m<5;m++){const [x,y]=P(a+.1+(m%3)*.2,c+.12+(m>>1)*.2);g.c.fillStyle=m%2?'#3ddc97':'#2aa876';g.c.beginPath();g.c.arc(x,y-4,3.4,0,7);g.c.fill()}continue}
      const up=p&&q<30?ease((q-(i+j)*1.6)/9):1,h=(7+rnd(n+2)*(s<4?34:s<6?19:11))*up+1,top=['#5a4fd0','#3f6fe0','#7a46c9','#2d8fd1'][n%4];
      g.poly([P(a,d),P(b,d),P(b,d,h),P(a,d,h)],mix(top,'#0b0a1f',.45));g.poly([P(b,c),P(b,d),P(b,d,h),P(b,c,h)],mix(top,'#0b0a1f',.66));g.poly([P(a,c,h),P(b,c,h),P(b,d,h),P(a,d,h)],top);g.path([P(a,d,h),P(b,d,h),P(b,c,h)],mix(top,'#ffffff',.45),.8);
      for(let f=5;f<h-2;f+=5)for(let w=0;w<3;w++){const on=rnd(n*31+f*3+w+Math.floor((t+n*13)/60))>.42;if(!on)continue;const e=.14+w*.19,q1=P(a+e,d,f),q2=P(b,d-e,f);g.c.fillStyle='#ffd777';g.c.fillRect(q1[0],q1[1]-1,2.1,2.4);g.c.fillStyle='#ffb04a';g.c.fillRect(q2[0]-1,q2[1]-1,1.7,2.4)}}
    g.path(trail,'#ff7cc455',2.2);
    const [ex,ey]=P(...r[r.length-1]),pulse=(t%24)/24,gr=g.c.createLinearGradient(0,ey-46,0,ey);gr.addColorStop(0,'#39f3ff00');gr.addColorStop(1,'#39f3ffcc');g.poly([[ex-5,ey-46],[ex+5,ey-46],[ex+2.5,ey],[ex-2.5,ey]],gr);
    g.oval(ex,ey,4+pulse*15,2+pulse*7.4,mix('#39f3ff','#15133a',pulse),1.6);g.pin(ex,ey-5-Math.abs(Math.sin(t*.16))*4,'#39f3ff','#0b0a1f');
    const [mx,my]=P(...at(go));g.c.fillStyle='#ff4fb033';g.c.beginPath();g.c.arc(mx,my,10,0,7);g.c.fill();g.c.fillStyle='#fff';g.c.beginPath();g.c.arc(mx,my-2,6.2,0,7);g.c.fill();g.t(mx/CW-.5,(my-2)/CH-.55,'@','#c2136f');
  }},
twinbot:{name:'twinbot',bar:'#1d2f6f',bg:'#f7efe0',alt:'A robot judge in a wig weighs the votes of a small jury on a pair of scales.',
  still:p=>[60,[60,26,62,35][p%4]],
  draw(g,t,p,q){
    const round=p*7+Math.floor(q/95),k=q%95,vote=i=>rnd(round*5+i+3)>.48,cast=Math.min(5,Math.floor(k/9));
    let a=0,b=0;for(let i=0;i<cast;i++)vote(i)?a++:b++;
    const done=cast===5,prev=cast?(vote(cast-1)?1:-1):0,lean=clamp((a-b)-(1-ease((k%9)/5))*(done?0:prev),-3,3),d=lean*2.2+(done&&k<60?Math.sin(k)*.8:0)+(p&&q<9?Math.sin(q*1.5+1)*(9-q)*.45:0),bang=p&&q<7;
    const ink='#1d2f6f',red='#cf3a2a',grn='#2d8659';
    g.line(34,13,34,34,ink);g.line(35,13,35,34,ink);g.line(28,35,41,35,ink);
    g.line(14,15+d,55,15-d,ink);g.line(14,16+d,55,16-d,ink);
    [[14,d,a,red],[55,-d,b,grn]].forEach(([x,o,n,c])=>{const y=16+o;g.line(x,y,x-7,y+11,'#8d93b5',1,2);g.line(x,y,x+7,y+11,'#8d93b5',1,2);for(let i=-8;i<=8;i++){g.dot(x+i,y+12,c);if(Math.abs(i)<6)g.dot(x+i,y+13,c)}
      for(let i=0;i<n;i++)g.disc(x-4+(i%3)*4+(i>2?2:0),y+9-(i>2?3:0),1,c)});
    g.t(13.2,-.1,'@@@@@@@','#b9bfd6');g.t(13.2,.75,'@','#b9bfd6');g.t(19.2,.75,'@','#b9bfd6');g.box(14.3,.85,5.1,1.35,ink,4);g.t(14.4,1,bang?'[O_O]':done?(a>b?'[>_<]':'[^_^]'):(t%38<3?'[-_-]':'[o_o]'),'#fff3c9');
    for(let i=0;i<5;i++){const on=i<cast,v=vote(i),x=1.6+i*6.4,j=on&&i===cast-1&&k%9<4&&!done?.25:0;g.box(x-.3,9.85-j,5.6,1.5,on?(v?red:grn):'#dccfb4',6);g.t(x,10.1-j,on?(v?'(>_<)':'(^_^)'):(t+i*9)%50<3?'(-_-)':'(o_o)',on?'#fff':'#6b6250')}
  }},
starkeep:{name:'starkeep-notes',bar:'#5b1a24',ink:'#f0dfb4',bg:'#17392d',alt:'Cream and dark note cards pinned to green felt with brass: a list, a graph, a star crest, a letter with a wax seal, a moon and a key.',
  still:p=>[70+p*13,99],
  draw(g,t,p,q){
    const c=g.c,gold='#c9a14a',pale='#ecd9a4',wine='#6d1f2b',navy='#1b2a49',cream='#f4ead2',inkc='#3a2f25';
    for(let y=0;y<192;y+=8)for(let x=(y/8%2)*4;x<272;x+=8){c.fillStyle='#1d4536';c.fillRect(x,y,2,2)}
    g.frame(.45,.24,33.1,11.52,gold,2,1.4);g.frame(.9,.46,32.2,11.08,'#8d7433',1,.7);
    const slot=[[1.9,1],[12.3,1.25],[22.6,.95],[2.1,6.45],[12.1,6.35],[22.5,6.55]],bg=[cream,navy,wine,'#efe2c4','#20302b',cream],where=(i,n)=>slot[(i*(n%2?5:1)+n*2)%6],u=p?ease(q/9):1;
    bg.forEach((b,i)=>{const A=where(i,Math.max(0,p-1)),B=where(i,p),x=lerp(A[0],B[0],u),y=lerp(A[1],B[1],u)-Math.sin(u*Math.PI)*.7,X=x*CW,Y=y*CH,dark=i===1||i===2||i===4;
      g.box(x+.35,y+.22,9.4,4.5,'#0000004d',1);g.box(x,y,9.4,4.5,b,1);g.frame(x+.35,y+.18,8.7,4.14,dark?gold:'#b9975a',0,.8);if(i!==2)g.frame(x+.55,y+.28,8.3,3.94,dark?'#c9a14a66':'#b9975a66',0,.6);
      const L=(pts,col,w=1.2)=>g.path(pts.map(([a,d])=>[X+a,Y+d]),col,w),scrawl=(x0,y0,n,col)=>{const pts=[];for(let k=0;k<=n;k++)pts.push([x0+k,y0+Math.sin(k*.95+x0+y0)*1.9*Math.sin(k*.23+1)]);L(pts,col,1.1)};
      if(i===0){L([[20,17],[56,17]],gold,1);[0,1,2].forEach(k=>{const on=k<((t/16)|0)%4;scrawl(20,28+k*13,[38,30,35][k],on?'#a99878':inkc);if(on)L([[9,27+k*13],[12,31+k*13],[17,22+k*13]],wine,1.8);else{c.strokeStyle=inkc;c.lineWidth=.9;c.strokeRect(X+9.5,Y+23.5+k*13,7,7)}});scrawl(22,13,30,wine)}
      if(i===1){for(let k=0;k<4;k++)L([[10,16+k*13],[65,16+k*13]],'#ffffff1c',.7);const v=k=>46-k*3.1-Math.sin(k*1.1+Math.floor(t/4)*.12)*6,pts=[...Array(11)].map((_,k)=>[11+k*5.2,v(k)]);g.poly([...pts.map(([a,d])=>[X+a,Y+d]),[X+63,Y+57],[X+11,Y+57]],'#c9a14a2e');L(pts,pale,1.7);const e=pts[10];c.fillStyle=pale;c.beginPath();c.arc(X+e[0],Y+e[1],2.6,0,7);c.fill();L([[10,57],[65,57]],gold,1)}
      if(i===2){const cx=X+37.6,cy=Y+34;for(const s of [-1,1])for(let k=0;k<7;k++){const a=2.5-k*.34,lx=cx+s*Math.sin(a)*24,ly=cy-Math.cos(a)*-0+Math.cos(a)*-22+0;c.save();c.translate(lx,ly);c.rotate(s*(a+.5));c.fillStyle=k%2?gold:'#a8853a';c.beginPath();c.ellipse(0,0,2.1,5,0,0,7);c.fill();c.restore()}
        const st=[];for(let k=0;k<10;k++){const a=k/10*6.283-1.571,r=k%2?5:12.5;st.push([cx+Math.cos(a)*r,cy-1+Math.sin(a)*r])}g.poly(st,pale);for(let k=0;k<5;k++){const a=k/5*6.283-1.571;g.path([[cx,cy-1],[cx+Math.cos(a)*12.5,cy-1+Math.sin(a)*12.5]],'#a8853a',.8)}if(t%40<8){const s=4*Math.sin(t%40/8*3.14);g.path([[cx+13-s,cy-15],[cx+13+s,cy-15]],'#fff',1.2);g.path([[cx+13,cy-15-s],[cx+13,cy-15+s]],'#fff',1.2)}}
      if(i===3){[0,1,2].forEach(k=>scrawl(11,15+k*10,[46,50,26][k],inkc));scrawl(12,54,26,navy);const wx=X+56,wy=Y+50;c.fillStyle='#8f2431';c.beginPath();for(let k=0;k<=24;k++){const a=k/24*6.283,r=10+Math.sin(k*2.3)*1.1;c.lineTo(wx+Math.cos(a)*r,wy+Math.sin(a)*r)}c.fill();c.strokeStyle='#c4545f';c.lineWidth=1;c.beginPath();c.arc(wx,wy,6.6,0,7);c.stroke();const st=[];for(let k=0;k<10;k++){const a=k/10*6.283-1.571,r=k%2?1.9:4.6;st.push([wx+Math.cos(a)*r,wy+Math.sin(a)*r])}g.poly(st,'#e0929a')}
      if(i===4){const cx=X+44,cy=Y+30;for(let k=0;k<9;k++){const yy=-14+k*3.5,w=Math.sqrt(Math.max(0,225-yy*yy)),in0=Math.sqrt(Math.max(0,169-(yy+3)**2));g.path([[cx-w,cy+yy],[cx-in0*(in0?1:0)+(in0?7:w),cy+yy]],pale,1.1)}c.strokeStyle=pale;c.lineWidth=1;c.beginPath();c.arc(cx,cy,15,0,7);c.stroke();[[14,16],[22,50],[64,14],[12,38],[66,50]].forEach(([a,d],k)=>{const s=(t+k*11)%50<8?3.4:1.7;L([[a-s,d],[a+s,d]],gold,1);L([[a,d-s],[a,d+s]],gold,1)})}
      if(i===5){c.save();c.translate(X+37.6,Y+37);c.rotate(-.5+Math.sin(t*.07)*.06);c.strokeStyle='#a07a2c';c.lineWidth=3.4;c.beginPath();c.arc(-17,0,8,0,7);c.stroke();c.lineWidth=1.2;c.strokeStyle=gold;c.beginPath();c.arc(-17,0,4,0,7);c.stroke();c.fillStyle='#a07a2c';c.fillRect(-9,-1.8,33,3.6);c.fillRect(13,0,3.4,9);c.fillRect(19.6,0,4.4,11);c.fillStyle=gold;c.fillRect(-9,-1.8,33,1.1);c.fillRect(-7,-3.4,2.4,6.8);c.restore()}
      const bx=X+37.6,by=Y+1;c.fillStyle='#00000055';c.beginPath();c.arc(bx+1.3,by+1.8,4,0,7);c.fill();c.fillStyle='#b88a2e';c.beginPath();c.arc(bx,by,4,0,7);c.fill();c.fillStyle='#f7e3a8';c.beginPath();c.arc(bx-1.2,by-1.3,1.5,0,7);c.fill()})
  }},
beepblocks:{name:'BeepBlocks',bar:'#4c3fd1',bg:'#f3f2fb',alt:'Snap-together blocks run one by one and send files flying into the right folders.',
  still:p=>[40,37],
  draw(g,t,p,q){
    const k=q%90,step=Math.floor(k/10),run=step<7;
    const B=[[1,.7,9,'#ffbf1f'],[1,2.35,11,'#8a5cf6'],[2.6,4,9.4,'#2f8cff'],[2.6,5.65,9.4,'#12b886'],[1,8.9,7.5,'#ff6b57']];
    const on=!run?4:step===0?0:1+step%3;
    g.box(1,2.4,1.5,6.2,'#8a5cf6',3);g.box(1,7.3,11,1.35,'#8a5cf6',4);
    B.forEach(([x,y,w,c],i)=>{const hot=on===i;g.box(x+1.2,y+1.3,1.8,.55,c,3);g.box(x,y,w,1.5,hot?mix(c,'#ffffff',.3):c,4);if(hot)g.frame(x,y,w,1.5,'#15122e',4,2.5);
      const cx=x+w-2.6;if(i===0)g.t(x+2,y+.25,'|>','#4a3300');if(i===1)g.ring((x+2)*2+2,y*4+2.6,2.3,'#fff',.1,.95);if(i===2){g.box(x+1.3,y+.35,1.4,.9,'#fff',1)}if(i===3){g.box(x+1.2,y+.5,2.2,.75,'#fff',1);g.box(x+1.2,y+.32,1,.3,'#fff',1)}if(i===4)g.box(x+1.4,y+.45,1.3,.6,'#fff',0);
      if(i)g.box(i===1?x+5:x+4.6,y+.45,i===4?2:3.4,.62,'#ffffff88',5)});
    const C=['#ff6b57','#2f8cff','#12b886'],F=[0,1,2,1,0,2],tally=[0,0,0];
    F.forEach((f0,i)=>{const f=(f0+p)%3,s=i+1,u=ease((k-s*10+2)/8),sx=14.6+(i%2)*3.6,sy=1+(i>>1)*3.5,ex=27.4,ey=1.1+f*3.6;
      if(u>=1){tally[f]++;return}
      const x=lerp(sx,ex,u),y=lerp(sy,ey,u)-Math.sin(u*Math.PI)*1.2;g.box(x+.2,y+.12,2.6,2,'#0000001f',2);g.box(x,y,2.6,2,'#fff',2);g.frame(x,y,2.6,2,C[f],2,2);g.line(x*2+1.4,y*4+3,x*2+3.6,y*4+3,C[f]);g.line(x*2+1.4,y*4+5,x*2+2.6,y*4+5,C[f])});
    C.forEach((c,f)=>{const y=1+f*3.6;for(let i=0;i<tally[f];i++){g.box(26.6+i*1.5,y-.25-i*.12,3,1.6,'#fff',1);g.frame(26.6+i*1.5,y-.25-i*.12,3,1.6,c,1,1.5)}g.box(25.6,y+.25,3,1,c,3);g.box(25.6,y+.6,7.4,2.1,c,3);g.box(25.6,y+.95,7.4,1.75,mix(c,'#ffffff',.22),3)});
  }},
terra:{name:'terra@home',bar:'#123c4a',bg:'#050b1c',alt:'A small spinning planet with a server house on top, and containers orbiting around it.',
  still:p=>[40+p*23,90],
  draw(g,t,p,q){
    const c=g.c,cx=136,cy=128,R=50,C=['#2f9bff','#1fd18b','#ff9142','#a273ff','#ff5d8f','#25c7da'];
    for(let i=0;i<46;i++){const tw=(t+i*11)%60<5;g.dot(rnd(i+5)*68,rnd(i+77)*48,tw?'#fff':['#33406f','#5a6aa5','#2a345e'][i%3],tw?1.7:.5+rnd(i)*.7)}
    const halo=c.createRadialGradient(cx,cy,R-2,cx,cy,R+24);halo.addColorStop(0,'#35d6ff66');halo.addColorStop(1,'#35d6ff00');c.fillStyle=halo;c.beginPath();c.arc(cx,cy,R+24,0,7);c.fill();
    /* orbit: each container takes off from the house, then circles the planet */
    const tilt=-.2,orb=a=>{const x=Math.cos(a)*112,y=Math.sin(a)*25;return [cx+x*Math.cos(tilt)-y*Math.sin(tilt),cy-10+x*Math.sin(tilt)+y*Math.cos(tilt),Math.sin(a)]};
    const arc=(front)=>{for(let i=0;i<72;i++){const [x,y,z]=orb(i/72*6.283+t*.004);if(z>0===front){c.fillStyle=front?'#7fe3ffb0':'#7fe3ff45';c.fillRect(x-.8,y-.8,1.6,1.6)}}};
    const cubes=C.map((col,i)=>{const a=i/6*6.283+t*.03,o=orb(a),u=p?ease((q-4-i*4)/14):1,x=lerp(cx,o[0],u),y=lerp(cy-R-16,o[1],u)-Math.sin(u*Math.PI)*26;return {col,i,x,y,z:u<1?1:o[2],u}});
    const cube=({col,i,x,y,z,u})=>{if(u<=0)return;const s=(6.6+z*1.9)*lerp(.4,1,u),dim=z<0?.38:0,f=k=>mix(k,'#050b1c',dim),w=s*1.35,h=s*.62;
      if(u<1&&u>0)for(let k=1;k<5;k++){c.fillStyle=col+'66';c.fillRect(x-1+(cx-x)*k*.05,y+k*4,2,2)}
      g.poly([[x-w,y-h*.5],[x,y],[x,y+s*1.25],[x-w,y+s*1.25-h*.5]],f(col));g.poly([[x,y],[x+w,y-h*.5],[x+w,y+s*1.25-h*.5],[x,y+s*1.25]],f(mix(col,'#050b1c',.35)));g.poly([[x-w,y-h*.5],[x,y-h],[x+w,y-h*.5],[x,y]],f(mix(col,'#ffffff',.42)));
      for(let k=1;k<4;k++)g.path([[x-w+k*w/4,y-h*.5+k*h/8+2],[x-w+k*w/4,y-h*.5+k*h/8+s*1.05]],f(mix(col,'#050b1c',.3)),1);c.fillStyle=(t+i*5)%(8+i)<4?'#eaffd0':f('#ffffff55');c.fillRect(x+w*.55,y+s*.3,2,2)};
    arc(false);cubes.filter(k=>k.z<0).forEach(cube);
    c.fillStyle='#0b3c78';c.beginPath();c.arc(cx,cy,R,0,7);c.fill();
    const land=(lo,la)=>Math.sin(lo*2+1)*Math.cos(la*2.3)+.7*Math.sin(lo*3.1-la*2+2)+.45*Math.sin(lo*5+la*6);
    for(let y=-R+2;y<R;y+=3.6)for(let x=-R+2;x<R;x+=3.6){const d=x*x+y*y;if(d>(R-1.5)**2)continue;const X=x/R,Y=y/R,Z=Math.sqrt(1-X*X-Y*Y),la=Math.asin(clamp(Y,-1,1)),lo=Math.atan2(X,Z)+t*.022,l=clamp(.28-X*.55-Y*.5+Z*.55,0,1),on=land(lo,la)>.32,ice=Math.abs(la)>1.18;
      const col=ice?'#e9fbff':on?(land(lo,la)>.95?'#d9c27a':'#3fd07f'):'#1f78d0',city=on&&l<.33&&rnd(Math.round(lo*9)+Math.round(la*13)*17)>.72;c.fillStyle=city?'#ffd777':mix('#061433',col,.18+l*.85);c.beginPath();c.arc(cx+x,cy+y,on||ice?1.75:1.2,0,7);c.fill()}
    for(let i=0;i<5;i++){const a=i*1.3+t*.032,z=Math.cos(a);if(z<.1)continue;const x=cx+Math.sin(a)*R*.86,y=cy-22+i*13;c.fillStyle='#ffffff8c';c.beginPath();c.ellipse(x,y,11*z,2.6,0,0,7);c.ellipse(x+4*z,y-2.4,6*z,2.4,0,0,7);c.fill()}
    c.strokeStyle='#8deaff';c.lineWidth=1;c.beginPath();c.arc(cx,cy,R,3.5,5.6);c.stroke();
    /* the house is the server */
    const hx=cx,hy=cy-R+4,lit=p&&q<30?Math.floor(q/3):99;g.poly([[hx-27,hy+2],[hx+27,hy+2],[hx+20,hy+7],[hx-20,hy+7]],'#2c9a62');
    c.fillStyle='#f7ead0';c.fillRect(hx-20,hy-26,40,28);c.fillStyle='#d8c29c';c.fillRect(hx+13,hy-26,7,28);g.poly([[hx-26,hy-25],[hx,hy-45],[hx+26,hy-25]],'#e2553d');g.poly([[hx,hy-45],[hx+26,hy-25],[hx+17,hy-25]],'#b03a2b');c.fillStyle='#9a3a2c';c.fillRect(hx-17,hy-44,5,12);
    c.fillStyle='#101a33';c.fillRect(hx-15,hy-22,25,21);for(let r=0;r<4;r++){c.fillStyle='#22315c';c.fillRect(hx-13.5,hy-20.5+r*5,22,3.9);for(let k=0;k<4;k++){const on=r*4+k<lit&&(t+r*7+k*5)%(9+k)<6;c.fillStyle=on?['#5dff9b','#ffd24a','#4fd0ff','#5dff9b'][k]:'#0b1228';c.fillRect(hx-12+k*3.2,hy-19.4+r*5,1.9,1.9)}c.fillStyle='#4fd0ff';c.fillRect(hx+1.5,hy-19.2+r*5,r*4<lit?2+((t>>1)*(r+2)+r*3)%6:0,1.5)}
    c.strokeStyle='#dfe9ff';c.lineWidth=1.3;c.beginPath();c.moveTo(hx,hy-45);c.lineTo(hx,hy-55);c.stroke();c.fillStyle=t%16<8?'#ff5d5d':'#ffd0d0';c.beginPath();c.arc(hx,hy-56,2,0,7);c.fill();for(let k=0;k<3;k++){const u=((t+k*10)%30)/30;c.strokeStyle=`rgba(141,234,255,${(1-u)*.8})`;c.lineWidth=1.3;for(const s of [0,Math.PI]){c.beginPath();c.arc(hx,hy-56,4+u*17,s-.6,s+.6);c.stroke()}}
    arc(true);cubes.filter(k=>k.z>=0).sort((a,b)=>a.z-b.z).forEach(cube);
  }},
devops:{name:'devops-capstone',bar:'#c2410c',bg:'#101623',alt:'A build pipeline lights up step by step above live traffic and three healthy pods.',
  still:p=>[90+p*9,[46,10,70][p%3]],
  draw(g,t,p,q){
    const k=(q%110),n=5,hurt=p&&q<30,ok='#3ddc84',dim='#3a4560',hot='#ffc53d';
    for(let i=0;i<n;i++){const x=7+i*13.5,s=k/11,done=s>i+1,now=s>i&&!done;if(i<n-1)g.line(x+6,8,x+8,8,done?ok:dim),g.line(x+6,9,x+8,9,done?ok:dim);
      if(done){g.disc(x,8,4,ok);[[-2,0],[-1,1],[0,0],[1,-1],[2,-2]].forEach(([i,j])=>g.dot(x+i,8+j,'#06240f',2.3))}else{g.ring(x,8,4,dim);if(now){g.ring(x,8,4,hot,(t%10)/10,(t%10)/10+.35);g.disc(x,8,1,hot)}}}
    for(let x=0;x<68;x++){const a=x-68+t,dip=hurt||(p&&q<98&&x<68-q+30&&x>68-q)?.35:1,v=(.5+.25*Math.sin(a*.13)+.22*Math.sin(a*.31+1)+.1*rnd(a))*dip,h=Math.max(1,v*15);for(let y=0;y<h;y++)g.dot(x,34-y,y>h-2?'#7ee0ff':mix('#16324a','#2f8cc4',y/15),y>h-2?1.8:1.3)}
    for(let i=0;i<3;i++){const bad=hurt&&i===p%3,c=bad?'#ff5d5d':ok,x=1.2+i*11,sh=bad&&q<18?Math.sin(q*2.4)*.3:0;
      g.box(x+sh,9.35,9.6,2.1,bad?'#3a1620':'#15301f',5);g.frame(x+sh,9.35,9.6,2.1,c,5,2);
      for(let j=0;j<15;j++){const b=(j-t+i*5+900)%15;g.dot((x+sh)*2+2+j,42-(bad?0:b===0?4:b===1?-2:0),c)}}
  }},
azure:{name:'az-opencode',bar:'#0f6cbd',bg:'#1b2347',alt:'A container sleeps under the moon until a request arrives, then wakes up and gets to work.',
  still:p=>[40,p%2?85:30],
  draw(g,t,p,q){
    const up=v=>{v=((v%110)+110)%110;return v>=9&&v<62},k=q%110,day=k<9?k/9:k<62?1:clamp(1-(k-62)/8);
    g.box(0,0,34,12,mix('#1b2347','#a9dcff',ease(day)));
    for(let i=0;i<16;i++)if(day<.6)g.dot(rnd(i+9)*68,rnd(i+70)*24,(t+i*6)%30<4?'#fff':'#6f7dc0',1.3);
    const sy=lerp(6,26,ease(day)),my=6;if(day<1)g.disc(58,my+day*22,5,mix('#ffe9ad','#a9dcff',day),(i,j)=>(i-3)**2+(j+1)**2<16);if(day>0)g.disc(58,lerp(26,7,ease(day)),5,mix('#a9dcff','#ffb703',day));
    g.box(0,8.6,34,3.4,mix('#11172f','#e7f6ff',ease(day)));
    const awake=up(k),b=awake?Math.abs(Math.sin(t*.45))*.35:Math.sin(t*.12)*.08,x=3,y=2.6-b;
    g.box(x,y,13,5.9+b*.4,awake?'#0f6cbd':'#3a4677',5);for(let i=0;i<6;i++)g.box(x+.9+i*2,y+.35,.5,.75,'#ffffff33');for(let i=0;i<6;i++)g.box(x+.9+i*2,y+4.9,.5,.65,'#ffffff33');
    g.box(x+1.6,y+1.5,9.8,3,awake?'#eaf6ff':'#222b52',5);const f=awake?(t%26<2?'-':'o'):'-';g.big(x+4,y+2.8,f,22,awake?'#0b3a66':'#aab6ee');g.big(x+9,y+2.8,f,22,awake?'#0b3a66':'#aab6ee');g.t(x+6,y+3,awake?'u':'_',awake?'#0b3a66':'#aab6ee');
    if(k<9){const u=k/9;g.box(lerp(31,16,u),3.9,3,1.5,'#fff',2);g.line(lerp(31,16,u)*2+.8,16.5,lerp(31,16,u)*2+3,19,'#d33c3c');g.line(lerp(31,16,u)*2+5,16.5,lerp(31,16,u)*2+3,19,'#d33c3c')}
    else if(awake)['{ }','</>',';','=>'].forEach((s,i)=>{const u=((t+i*9)%36)/36;g.t(17+u*10+(i%2),6.2-u*5.6+Math.sin(u*6+i)*.6,s,mix('#0b3a66','#a9dcff',clamp(u*1.6-.7)))});
    else for(let i=0;i<3;i++){const u=((t+i*13)%39)/39;g.big(16.5+u*5+i*.3,3.2-u*2.4,'z',10+u*12,mix('#dfe6ff','#1b2347',clamp(u*1.5-.5)))}
    /* how many copies are running: none, one, none */
    for(let i=0;i<68;i++){const on=up(k-(67-i)*1.6),c=on?'#0f9d58':day>.5?'#7b93ad':'#6573b5';for(let y=on?38:46;y<47;y++)if(y===(on?38:46)||on)g.dot(i,y,y===38||y===46?c:mix(c,day>.5?'#e7f6ff':'#11172f',.55))}
  }},
gcp:{name:'gcp-journey',bar:'#1a73e8',bg:'#fbfbf7',alt:'A round chart: four labs around a circle, bars for their skills, and curves joining the skills they share.',
  still:p=>[20+p*12,90],
  draw(g,t,p,q){
    const c=g.c,cx=136,cy=96,r0=47,H=['#4285f4','#ea4335','#f2a600','#34a853'],N=6,f=p%5,sel=f?f-1:-1,pf=p?(p-1)%5:0,psel=pf?pf-1:-1,fade=ease(q/8);
    for(let x=0;x<=272;x+=8){c.fillStyle=x%40?'#eeeee6':'#dddccf';c.fillRect(x,0,x%40?.7:1,192)}for(let y=0;y<=192;y+=8){c.fillStyle=y%40?'#eeeee6':'#dddccf';c.fillRect(0,y,272,y%40?.7:1)}
    c.fillStyle='#fbfbf7';c.beginPath();c.arc(cx,cy,92,0,7);c.fill();
    const grow=p?1:clamp(q/30),op=i=>{const a=sel<0||sel===i?1:.2,b=psel<0||psel===i?1:.2;return lerp(p?b:a,a,fade)},ang=(l,k)=>-Math.PI/2+l*Math.PI/2+.13+(k+.5)*(Math.PI/2-.26)/N,pt=(a,r)=>[cx+Math.cos(a)*r,cy+Math.sin(a)*r];
    [1,2,3].forEach(k=>{c.strokeStyle='#d6d5c8';c.lineWidth=.8;c.setLineDash([2,3]);c.beginPath();c.arc(cx,cy,r0+5+k*12,0,7);c.stroke();c.setLineDash([])});
    /* curves between skills that two labs share */
    const K=[[0,1,1,4],[0,3,2,1],[0,4,3,3],[1,1,2,4],[1,2,3,0],[2,2,3,4],[0,0,1,5],[2,5,3,1],[0,5,1,0],[1,5,2,0],[2,3,0,2]];
    K.forEach(([a,i,b,j],n)=>{const A=ang(a,i),B=ang(b,j),p0=pt(A,r0-3),p1=pt(B,r0-3),o=Math.max(sel===a||sel===b?1:0,sel<0?.75:.1),gr=c.createLinearGradient(...p0,...p1);gr.addColorStop(0,H[a]);gr.addColorStop(1,H[b]);
      c.globalAlpha=o*grow;c.strokeStyle=gr;c.lineWidth=o===1?2.6:1.9;c.beginPath();c.moveTo(...p0);const m=[cx+(p0[0]+p1[0]-2*cx)*.12,cy+(p0[1]+p1[1]-2*cy)*.12];c.quadraticCurveTo(...m,...p1);c.stroke();
      const u=((t+n*9)%46)/46,w=1-u;c.fillStyle='#16202e';c.globalAlpha=o;c.beginPath();c.arc(w*w*p0[0]+2*w*u*m[0]+u*u*p1[0],w*w*p0[1]+2*w*u*m[1]+u*u*p1[1],1.9,0,7);c.fill();c.globalAlpha=1});
    const sweep=(t*.045)%6.283-Math.PI/2;
    for(let l=0;l<4;l++){c.globalAlpha=op(l);c.strokeStyle=H[l];c.lineWidth=4;c.beginPath();c.arc(cx,cy,r0,-Math.PI/2+l*Math.PI/2+.07,-Math.PI/2+(l+1)*Math.PI/2-.07);c.stroke();
      for(let k=0;k<N;k++){const a=ang(l,k),v=1+Math.floor(rnd(l*7+k*3+2)*2.99),hw=.088,near=Math.cos(a-sweep)>.985;
        for(let s=0;s<3;s++){const on=s<v&&grow*3>s*.8+k*.12,ra=r0+6+s*12,rb=ra+10+(near&&on?2:0);c.fillStyle=on?mix(H[l],'#ffffff',[.45,.2,0][s]):'#e6e5da';c.beginPath();c.arc(cx,cy,ra,a-hw,a+hw);c.arc(cx,cy,rb,a+hw,a-hw,true);c.fill()}
        if(v===3&&grow===1){const [x,y]=pt(a,r0+45+(near?2:0));c.fillStyle=H[l];c.beginPath();c.arc(x,y,2,0,7);c.fill()}}
      c.globalAlpha=1}
    const [sx,sy]=pt(sweep,r0+42);g.path([pt(sweep,r0+4),[sx,sy]],'#16202e',1.1);
    /* a small trend in each corner, one per lab */
    [[214,8],[214,146],[8,146],[8,8]].forEach(([x,y],l)=>{const i=l,o=op(i);c.globalAlpha=o;c.fillStyle='#fbfbf7';c.fillRect(x-2,y-2,54,42);const pts=[...Array(9)].map((_,k)=>[x+2+k*5.7,y+33-k*2.6*grow-rnd(l*13+k)*9*grow-Math.sin(t*.08+k+l)*1]);g.poly([...pts,[x+47.6,y+36],[x+2,y+36]],H[i]+'2b');g.path(pts,H[i],1.8);const e=pts[8];c.fillStyle=H[i];c.beginPath();c.arc(...e,2.6,0,7);c.fill();g.path([[x,y],[x,y+36],[x+50,y+36]],'#8b8a7c',1);c.globalAlpha=1});
  }},
readme:{name:'README.md',bar:'#ffc82c',ink:'#111',bg:'#123a66',alt:'A plane flies over an airport sign whose letters flip, while a cat waits by the runway.',
  still:p=>[p?30+p*17:38,99],
  draw(g,t,p,q){
    const W=['HELLO','MEOW','GATE A','BYE :)'],n=(p+Math.floor(t/120))%4,old=(n+3)%4,f=p&&q<99?q:t%120;
    for(let y=0;y<6;y++)g.box(0,y,34,1.05,mix('#123a66','#f2935c',y/6));
    g.disc(56,19,6,'#ffe0a3');[[4,5],[40,3],[22,14]].forEach(([x,y],i)=>{const X=(x+t*.12*(i+1))%80-8;g.disc(X,y,2,'#ffffff55');g.disc(X+4,y-1,3,'#ffffff55');g.disc(X+8,y,2,'#ffffff55')});
    const px=(t*.42+(p*9))%52-14,py=1.7-Math.sin(px*.07)*.9;for(let i=0;i<26;i++)g.dot(px*2-2-i*2,(py+1.5)*4+1,'#ffffff',1.7-i*.06);
    g.box(px+1.3,py+1.1,11,1,'#ffffff',8);g.c.fillStyle='#ffffff';g.c.beginPath();g.c.moveTo((px+1.3)*CW,(py+1.5)*CH);g.c.lineTo((px+.3)*CW,(py-.1)*CH);g.c.lineTo((px+1.8)*CW,(py-.1)*CH);g.c.lineTo((px+4)*CW,(py+1.2)*CH);g.c.fill();
    g.c.fillStyle='#c9d6e6';g.c.beginPath();g.c.moveTo((px+5)*CW,(py+1.7)*CH);g.c.lineTo((px+3.4)*CW,(py+2.9)*CH);g.c.lineTo((px+4.9)*CW,(py+2.9)*CH);g.c.lineTo((px+8)*CW,(py+1.7)*CH);g.c.fill();
    for(let i=0;i<6;i++)g.dot(px*2+8+i*2,(py+1.3)*4,'#1f5fbf',1.5);g.box(px+10.6,py+1.2,1,.35,'#123a66',2);
    g.box(0,5.6,34,6.4,'#1c1e24');g.box(1.1,5.1,31.8,3.95,'#0b0b0c',5);
    for(let i=0;i<6;i++){const a=i*3,turning=f<a+6&&(p?q<99:f<24)&&f>=0,ch=turning?(f<a?(W[old][i]||' '):'KXZ48RTP'[(f+i*3)%8]):(W[n][i]||' '),x=2+i*5.05;
      g.box(x,5.5,4.75,3.15,'#2b2d34',4);g.box(x,5.5,4.75,1.55,'#383a43',4);g.big(x+2.38,7.08,ch,34,'#ffc82c');g.box(x,7.02,4.75,.1,'#0b0b0c')}
    for(let i=0;i<9;i++)g.box(((i*4.5-t*.12)%40+40)%40-3,10.9,2.2,.22,'#e8e4d6');
    for(let i=0;i<12;i++)g.dot(i*6+1,46,(i+(t>>1))%6===0?'#fff':'#ffb020',(i+(t>>1))%6===0?2.3:1.5);
    const cx=27+Math.sin(t*.03)*1.2;g.t(cx,9.5,'=^.^=',t%40<3?'#ffe08a':'#fff');
  }}
};

const W=34,H=12,WIDE=220,TALL=191,LOW=180,LOWT=163,live=new Map();let motion=!matchMedia('(prefers-reduced-motion:reduce)').matches,timer=0;
const paint=s=>{const d=s.def,c=s.ctx,[t,q]=motion?[s.t,s.q]:d.still(s.p);c.setTransform(DPR,0,0,DPR,0,0);c.fillStyle=d.bg;c.fillRect(0,0,W*CW,H*CH);d.draw(new Ink(c,W,H),t,s.p,q)};
const loop=()=>{let any=false;for(const [el,s] of live){if(!el.isConnected){live.delete(el);s.io.disconnect();s.mo.disconnect();continue}any=true;if(motion&&s.seen&&!document.hidden){s.t++;s.q++;paint(s)}}if(!any){clearInterval(timer);timer=0}};
const start=el=>{
  const d=SCENES[el.dataset.glimpse],cv=el.querySelector('canvas'),btn=el.querySelector('.gl-b'),s={def:d,ctx:cv.getContext('2d'),t:d.still(0)[0],q:d.still(0)[1],p:0,seen:true};
  btn.addEventListener('click',()=>{s.p++;s.q=0;paint(s)});
  s.io=new IntersectionObserver(e=>{s.seen=e[e.length-1].isIntersecting});s.io.observe(el);
  /* the site pins second windows to 14% on short screens; follow the window's own position instead */
  const pin=()=>{for(const k of ['top','left'])if(el.style[k]&&el.style.getPropertyValue('--gl-'+k)!==el.style[k])el.style.setProperty('--gl-'+k,el.style[k])};s.mo=new MutationObserver(pin);s.mo.observe(el,{attributes:true,attributeFilter:['style']});pin();
  live.set(el,s);paint(s);if(!timer)timer=setInterval(loop,TICK)};
const scan=()=>document.querySelectorAll('[data-glimpse]').forEach(el=>{if(!live.has(el))start(el)});
const css=document.createElement('style');css.textContent=`.win.gl-win{width:${WIDE}px}.win.gl-win .bar{color:var(--gl-ink,#fff);font-size:20px;padding-left:11px}.win.gl-win .bar span{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.win.gl-win .bar button{height:34px;width:40px}.win.gl-win .in{padding:0}.win.gl-win.up .in{display:none}
.gl-b{display:block;width:100%;padding:0;border:0;background:none;cursor:pointer}.gl-b canvas{display:block;width:100%;height:auto}.gl-b:focus-visible{outline:3px solid #ffc82c;outline-offset:-3px}
.gl-pic{float:right;width:176px;margin:2px 0 8px 12px;border:2px solid #555;border-radius:8px;overflow:hidden}
@media(min-width:821px){#ar>.gl-win{width:min(${WIDE}px,25.5%)}section.win.gl-win{top:min(var(--gl-top),calc(100% - ${TALL+8}px))!important;left:min(var(--gl-left),calc(100% - min(${WIDE}px,25.5%) - 4px))!important}}
@media(min-width:821px) and (max-height:720px){#ar>.gl-win{width:min(${LOW}px,25.5%)}section.win.gl-win{top:min(var(--gl-top),calc(100% - ${LOWT+8}px))!important}.gl-pic{width:128px}}
@media(max-width:820px){#ar:has(>.gl-win){grid-template-columns:1fr 1fr}#ar:has(>.gl-win)>.win:not(.gl-win),#ar>.gl-win:last-child:nth-child(odd){grid-column:1/-1}#ar>.gl-win:last-child:nth-child(odd){width:60%!important;justify-self:center}#ar>.gl-win .bar{font-size:18px;padding-left:9px}#ar>.gl-win .bar button{width:34px}}`;
(document.head||document.documentElement).append(css);
new MutationObserver(scan).observe(document.documentElement,{childList:true,subtree:true});
document.fonts?.load("700 13px 'JetBrains Mono'").then(()=>live.forEach(paint),()=>{});

const face=d=>`<button type="button" class="gl-b" aria-label="${d.alt} Press to play."><canvas width="${W*CW*DPR}" height="${H*CH*DPR}"></canvas></button>`;
const glimpse=(id,style='')=>{const d=SCENES[id];if(!d)return '';return `<section class="win gl-win" data-glimpse="${id}" style="--b:${d.bar};${d.ink?`--gl-ink:${d.ink};`:''}${style}" aria-label="${d.name}"><div class="bar"><span>${d.name}</span><button aria-label="Roll up ${d.name}" aria-expanded="true">_</button></div><div class="in">${face(d)}</div></section>`};
/* just the picture, to put inside another window; takes an id or a project name */
glimpse.pic=x=>{const k=String(x).toLowerCase(),e=Object.entries(SCENES).find(([id,d])=>id===k||k.startsWith(d.name.toLowerCase()));return e?`<div class="gl-pic" data-glimpse="${e[0]}">${face(e[1])}</div>`:''};
glimpse.list=Object.entries(SCENES).map(([id,d])=>({id,name:d.name,about:d.alt,size:{width:WIDE,height:TALL}}));
glimpse.motion=on=>{if(on!==undefined){motion=!!on;live.forEach(paint)}return motion};
return glimpse;
})();
