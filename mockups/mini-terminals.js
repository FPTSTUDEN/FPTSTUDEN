/* Mini terminals: 20 small terminal windows for the website's window board.
   Self-contained. Load it with one script tag before the site's main script, then add
   +mini('B9','left:3%;top:55%;--r:-2deg') to a scene's w(). A third argument picks a style.
   Programs and colours come from mockups 14 and 15. All data shown is sample data.
   Only global: mini (mini.list, mini.motion). */
(()=>{
'use strict';
if(window.mini)return;
const CW=8,CH=16;

/* ================= styles: the three per project from mockups 14 and 15 ================= */
const S=(name,font,box,c,x={})=>{const [bg,fg,dim,a,b,ok,no,line,sel,self,bar,barfg,key,keyfg]=c.split(' ').map(v=>'#'+v);
  return {name,font,box,bg,fg,dim,a,b,ok,no,line,sel,self,bar,barfg,key,keyfg,fill:'▮·',...x}};
const STYLES={
  /*      bg     fg     dim    a      b      ok     no     line   sel    self   bar    barfg  key    keyfg */
  'A-S1':S('Newspaper print','Courier Prime','single','f6f2e7 1b1a17 55514a 9a1f16 1b1a17 24512f 9a1f16 1b1a17 1b1a17 f6f2e7 1b1a17 f6f2e7 e4ddcc 1b1a17'),
  'A-S2':S('Kanagawa','IBM Plex Mono','round','1f1f28 dcd7ba a3a293 ff9e3b 7fb4ca 98bb6c ff7a80 727190 2d4f67 ffffff 54546d ffffff 363646 e6c384',{fill:'●·'}),
  'A-S3':S('Thermal receipt','Share Tech Mono','ascii','fbfaf6 222224 5c5b5e 222224 3d3d40 222224 222224 6a696c 222224 fbfaf6 44423f fbfaf6 e6e4de 222224',{fill:'#.'}),
  'A-S4':S('Everforest dark','Fira Code','heavy','2d353b d3c6aa a8b2a9 dbbc7f 83c092 a7c080 f0999b 859289 a7c080 232a2e 475258 e6dcc4 3d484d e6dcc4',{fill:'█░'}),
  'A-S5':S('Solarized light','Source Code Pro','single','fdf6e3 31474f 56696f a03a0c 1b6497 4f6500 b9252a 657b83 073642 fdf6e3 586e75 fdf6e3 eee8d5 073642'),
  'A-S6':S('Blueprint','Azeret Mono','double','123d75 eef5ff abc4e8 ffe08a 8fe3ff b5f0c0 ffbdb3 c4d9f7 eef5ff 10386d 0d2f5c eef5ff 24548f ffffff',{fill:'◆·'}),
  'A-S7':S('Catppuccin Mocha','JetBrains Mono','round','1e1e2e cdd6f4 9ca0ba f9e2af 89b4fa a6e3a1 f38ba8 6c7086 cba6f7 11111b 45475a f5e0dc 45475a f5e0dc',{fill:'●·'}),
  'A-S8':S('IceWM','Cousine','double','ffffff 101010 55555f 00007e 7a1f6e 0e6b2a b00020 55557a 0a246a ffffff 0a246a ffffff d4d0c8 101010',{fill:'█░'}),
  'A-S9':S('Risograph two-colour','Space Mono','double','f7f2e7 1d2f6b 4a588a b03427 1d2f6b 1d2f6b b03427 1d2f6b b03427 fffaf0 1d2f6b f7f2e7 ffd9d2 1d2f6b',{fill:'●·'}),
  'A-S10':S('Gruvbox light','Inconsolata','heavy','fbf1c7 3c3836 665c54 9d3a03 076678 5f5a0b 9d0006 7c6f64 fabd2f 282828 3c3836 fbf1c7 ebdbb2 282828',{fill:'█░'}),
  'A-S11':S('KDE Plasma','Noto Sans Mono','single','eff0f1 232629 51565b 1d5fa3 7d3c98 0f6b42 b3261e 6b7075 17608f ffffff 31363b eff0f1 ffffff 232629'),
  'A-S12':S('Plan 9 rio','PT Mono','single','ffffea 000000 55554a 00007a 5b2a00 1c5c1c 8c1a1a 8a8a4c 9eeeee 000000 2f6b6b ffffff eeee9e 000000',{fill:'#.'}),
  'A-S13':S('Commodore 64','DotGothic16','heavy','40318d ece9ff c3baf8 ffffff a5f0e8 c3fbaa ffc9c4 a89cf0 d8d2ff 40318d a89cf0 1d1250 5647a8 ffffff',{fill:'█░'}),
  'A-S14':S('Hyprland','Red Hat Mono','round','0f1b22 e8ede9 93a8a6 f5b56b 6fd0c8 a8d98a ff8b8f 5b7a80 f5b56b 10232b 1c3640 e8ede9 1c3640 ffd9ab',{fill:'◆·'}),
  'A-S15':S('Amber phosphor','VT323','double','170e02 ffb83d c58a2a ffd98a ffc55e ffe2a8 ff9a2e c58a2a ffb83d 170e02 3a2606 ffd98a 2e1e05 ffd98a',{fill:'#.'}),
  'B-S1':S('Everforest light','Red Hat Mono','round','fdf6e3 414a4f 556052 456219 a8341f 456219 b3261e 8da101 4a6a1e fdf6e3 4a6a1e fdf6e3 efebd4 414a4f'),
  'B-S2':S('Japanese woodblock','Courier Prime','double','f6efdc 1f2d44 5b5648 9e2b16 1d4e78 2f5d3a 9e2b16 1f3b5c 1f3b5c f6efdc 1f3b5c f6efdc e6d8b4 1f2d44',{fill:'●·'}),
  'B-S3':S('Gruvbox dark','JetBrains Mono','single','282828 ebdbb2 a89984 fabd2f fe8019 b8bb26 ff7a6a 7c6f64 d79921 1d2021 504945 ebdbb2 3c3836 ebdbb2',{fill:'█░'}),
  'B-S4':S('CDE','Cousine','single','d7d9e4 111122 44475a 7a1f4a 1d4a7a 17503a 8e1616 6b7190 2f4a78 ffffff a03f6b ffffff aeb2c9 111122',{fill:'#-'}),
  'B-S5':S('Bauhaus','Space Mono','heavy','fbf6e9 161616 54504a b42a20 1f4e9c 1f6036 b42a20 161616 161616 fbf6e9 b42a20 ffffff e8b023 161616',{fill:'█░'}),
  'B-S6':S('Tokyo Night','Fira Code','round','1a1b26 c0caf5 8d95bd 7aa2f7 bb9af7 9ece6a f7768e 414868 7aa2f7 16161e 414868 ffffff 24283b c0caf5',{fill:'●·'}),
  'B-S7':S('Rose Pine Dawn','DM Mono','round','faf4ed 4a4568 6b6688 286983 76598f 286983 9d3f58 9d8bb0 575279 faf4ed 575279 faf4ed f2e9e1 4a4568',{fill:'●·'}),
  'B-S8':S('e-ink','Anonymous Pro','ascii','ecece6 111110 48483f 000000 111110 111110 000000 55554c 111110 ecece6 111110 ecece6 d2d2c9 111110',{fill:'#.'}),
  'B-S9':S('niri','Azeret Mono','single','16151f dedbeb 9a96b5 7fc8ff f2a6c8 8fe0b0 ff8a93 6a6890 7fc8ff 10101a 46445e ffffff 24233a dedbeb',{fill:'█░'}),
  'B-S10':S('Teletext','VT323','heavy','000000 ffffff a8d8d8 ffff00 00ffff 33ff33 ff7a7a 00ffff ffff00 000000 0000c8 ffff00 0000c8 ffff00',{fill:'█░'}),
  'B-S11':S('Game Boy','Kode Mono','double','9bbc0f 0f380f 1a421a 0f380f 0f380f 0f380f 0f380f 306230 0f380f 9bbc0f 0f380f 9bbc0f 8bac0f 0f380f',{fill:'▓░'}),
  'B-S12':S('FVWM','Source Code Pro','single','fbf8ec 15171c 50525a 1f3f8f 7a2f7a 1c6030 a02020 56667a 1f3f8f ffffff 34465f ffffff d5d9e4 15171c',{fill:'*.'}),
  'B-S13':S('Split-flap board','B612 Mono','heavy','141412 f4f0e4 a5a197 ffc928 8fd0ff 8fe39a ff8a6a 5d5b53 ffc928 141412 0c0c0b ffc928 2b2a26 f4f0e4',{fill:'█░',flap:1}),
  'B-S14':S('Ayu light','IBM Plex Mono','single','fcfcfc 3f444a 5f656d 9a4800 1f6891 3f6609 b5323a 9aa1aa 9a4800 ffffff ffc02e 14181c eef0f2 3f444a',{fill:'■·'}),
  'B-S15':S('Window Maker','Ubuntu Mono','double','d9d6cc 121214 46464a 113a78 6b1f63 14542a 94201a 5d5d66 121214 f4f2ea 000000 ffffff b9b6ab 121214',{fill:'◆·'})
};

/* ================= the character grid ================= */
const BOXES={single:'┌┐└┘─│├┤',round:'╭╮╰╯─│├┤',heavy:'┏┓┗┛━┃┣┫',double:'╔╗╚╝═║╠╣',ascii:'++++-|++'};
class G{
  constructor(w,h,st){this.w=w;this.h=h;this.st=st;this.z=[];this.over=[];
    this.ch=Array.from({length:h},()=>Array(w).fill(' '));this.cl=Array.from({length:h},()=>Array(w).fill(''))}
  t(x,y,s,c=''){const a=[...String(s)];
    if(y<0||y>=this.h||x<0||x+a.length>this.w)this.over.push(y+':'+a.join(''));
    if(y<0||y>=this.h)return x+a.length;
    for(const ch of a){if(x>=0&&x<this.w){this.ch[y][x]=ch;this.cl[y][x]=c}x++}
    return x}
  mid(y,s,c,x=0,w=this.w){return this.t(x+((w-[...s].length)>>1),y,s,c)}
  end(y,s,c,right=this.w){return this.t(right-[...s].length,y,s,c)}
  fill(x,y,w,h,c,ch=' '){for(let j=0;j<h;j++)this.t(x,y+j,ch.repeat(Math.max(0,w)),c)}
  hl(y,x=0,w=this.w,c='l'){this.t(x,y,BOXES[this.st.box][4].repeat(w),c)}
  box(x,y,w,h,title='',c='l',tc='a'){
    const [tl,tr,bl,br,hz,vt]=BOXES[this.st.box];
    this.t(x,y,tl+hz.repeat(w-2)+tr,c);
    for(let j=1;j<h-1;j++){this.t(x,y+j,vt,c);this.t(x+w-1,y+j,vt,c)}
    this.t(x,y+h-1,bl+hz.repeat(w-2)+br,c);
    if(title)this.t(x+2,y,` ${title} `,tc)}
  gauge(x,y,w,f,c='a'){const n=Math.round(Math.max(0,Math.min(1,f))*w),[on,off]=this.st.fill;
    this.t(x,y,on.repeat(n),c);this.t(x+n,y,off.repeat(w-n),'d')}
  wrap(x,y,w,text,c,max){
    const out=[];let line='';
    for(let word of String(text).split(' ')){
      while([...word].length>w){if(line){out.push(line);line=''}out.push(word.slice(0,w));word=word.slice(w)}
      if([...(line+(line?' ':'')+word)].length>w){out.push(line);line=word}else line+=(line?' ':'')+word;
    }
    out.push(line);
    if(out.length>max)this.over.push('wrap:'+text);
    out.slice(0,max).forEach((l,i)=>this.t(x,y+i,l,c));
    return Math.min(max,out.length)}
  zone(x,y,w,h,fn){this.z.push({x,y,w,h,fn})}
}

/* ================= the programs ================= */
const step=(i,d,n)=>(i+d+n)%n;
const back=k=>k==='left'||k==='up';
const PROGS=[];
const add=(id,name,project,w,h,styles,about,def)=>PROGS.push({id,name,project,w,h,styles,about,...def});

/* ---- NarraLink ---- */
const EVENTS=[['photo','cat_sunset.jpg'],['song','Bohemian Rhapsody'],['email','Weekend Plans'],['calendar','Team Meeting'],['location','Beach'],['message','"tea later?"'],['file','shopping_list.txt'],['browser','GitHub']];
add('A1','streamtop','NarraLink',36,9,['A-S1','A-S2','A-S3'],'one event travels the NarraLink pipeline',{
  init:()=>({i:0,wait:1,saved:7,fly:0,msg:'Enter publishes an event.'}),
  hints:()=>[['enter','publish'],['l','run lambda']],
  key(s,k){
    if(k==='left'||k==='right'||k==='up'||k==='down'){s.i=step(s.i,back(k)?-1:1,EVENTS.length);return s.msg=`Next up: a ${EVENTS[s.i][0]}.`}
    if(k==='enter'){if(s.wait>=8)return s.msg='Stream full here. Press l.';
      const [t]=EVENTS[s.i];s.wait++;s.i=step(s.i,1,EVENTS.length);s.fly=12;return s.msg=`put_record ${t} -> user-events`}
    if(k==='l'){if(!s.wait)return s.msg='Stream is empty. Publish first.';const n=s.wait;s.saved+=n;s.wait=0;s.fly=0;return s.msg=`Lambda: processed ${n}, errors 0`}
    return false},
  tick(s){if(!s.fly)return false;s.fly--;return true},
  settle(s){s.fly=0},
  draw(g,s){
    const [type,what]=EVENTS[s.i];
    g.t(1,0,'THE DAILY PIPE','a');g.end(0,'31 Dec ','d');g.hl(1);
    g.t(1,2,'next ▸ ','d');g.t(8,2,type,'a');g.t(18,2,what,'');
    g.zone(0,2,36,1,()=>'right');
    g.t(1,4,'kinesis','b');g.t(9,4,'──────▸','d');g.t(17,4,'λ','a');g.t(19,4,'──────▸','d');g.t(27,4,'stored','b');
    if(s.fly){const p=12-s.fly,x=p<7?9+p:19+Math.min(5,p-7);g.t(x,4,'●','a')}
    g.gauge(1,5,8,s.wait/8);g.t(16,5,'Lambda','d');g.end(5,`${s.saved} saved`,'ok',35);
    g.zone(0,3,13,3,()=>'enter');g.zone(13,3,23,3,()=>'l');
    g.t(1,6,'DynamoDB narrative-state + S3','d');
    g.hl(7);g.t(1,8,s.msg,'b');
  }});

const TONES=['reflective','cosy','adventurous','mysterious'];
const OPEN=['The day was quiet, and it kept good notes.','Under the blanket, the day told itself again.','Our hero woke, and the pings began.','Nobody saw the first clue arrive.'];
const CLOSE=['Small things, it turns out, add up to a day.','Then the lamp clicked off, and that was plenty.','Tomorrow, another quest. Tonight, sleep.','Who sent the last ping? Dream on it.'];
const LINES=['A camera blinked: the cat glowed orange in the last light.','"Bohemian Rhapsody" played, then played once more.','An email arrived, and hidden in it was an invitation.','At three the meeting bell rang, and everyone was brave.','The sea was there, doing its usual excellent job.','"tea later?" said a small message. Yes, always.'];
add('A2','bedtime','NarraLink',32,10,['A-S1','A-S2','A-S3'],'a moon and one line of tonight\'s story',{
  init:()=>({p:0,t:0,show:999,tw:0,msg:''}),
  line:s=>s.p===0?OPEN[s.t]:s.p===LINES.length+1?CLOSE[s.t]:LINES[s.p-1],
  hints:()=>[['enter','next line'],['t','tone']],
  key(s,k){
    const n=LINES.length+2;
    if(k==='enter'||k==='right'||k==='down')s.p=step(s.p,1,n);
    else if(k==='left'||k==='up')s.p=step(s.p,-1,n);
    else if(k==='t'){s.t=step(s.t,1,4);s.p=0}
    else return false;
    s.show=0;return this.line(s)},
  tick(s,n){const len=this.line(s).length;if(s.show<len){s.show+=3;return true}if(n%8)return false;s.tw^=1;return true},
  settle(s){s.show=999},
  draw(g,s){
    ['  _.._',' /  .\'',' |  |',' \\  \'.','  `\'-\''].forEach((l,i)=>g.t(1,i,l,'a'));
    [[10,0],[29,0],[12,3],[30,4]].forEach(([x,y],i)=>g.t(x,y,(i+s.tw)%2?'*':'.','b'));
    g.t(13,1,'bedtime story','b');g.t(13,2,TONES[s.t],'a');g.end(3,`page ${s.p+1}/${LINES.length+2}`,'d',27);
    g.hl(5,1,30);
    const full=this.line(s),tmp=new G(32,4,g.st);tmp.wrap(1,0,30,full,'',4);
    let left=s.show;
    tmp.ch.slice(0,3).forEach((r,i)=>{const t=r.join('').trimEnd();g.t(0,6+i,t.slice(0,Math.max(0,left)));left-=t.length});
    if(s.p===LINES.length+1)g.mid(9,'~ the end ~','a');else g.end(9,'sample story','d',31);
    g.zone(0,5,32,5,()=>'enter');
  }});

/* ---- osm-ai-journey ---- */
const SY=[0,3,6],SX=[3,13,23,31];
const street=(x,y)=>x>=0&&x<34&&y>=0&&y<7&&(SY.includes(y)&&x>=3&&x<=31||SX.includes(x));
const PLACES=[['C','Café Marlette',9,1],['P','Linden Park',18,2],['F','Old Pump',7,5],['M','Paper Museum',27,4]];
const near=s=>PLACES.findIndex(p=>Math.abs(p[2]-s.x)+Math.abs(p[3]-s.y)<=2);
function route(from,test){
  const q=[from],seen={[from]:[]};
  while(q.length){const [x,y]=q.shift(),path=seen[[x,y]];if(test(x,y))return path;
    for(const [a,b] of [[x+1,y],[x-1,y],[x,y+1],[x,y-1]])if(street(a,b)&&!seen[[a,b]]){seen[[a,b]]=[...path,[a,b]];q.push([a,b])}}
  return [];
}
add('A3','stroll','osm-ai-journey',34,10,['A-S4','A-S5','A-S6'],'walk a little street map and collect stamps',{
  init:()=>({x:3,y:3,got:{},path:[],walked:{'3,3':1},msg:'Walk with arrows, or press Enter.'}),
  put(s,x,y){s.x=x;s.y=y;s.walked[x+','+y]=1;const i=near(s);if(i>=0&&!s.got[i])s.msg=PLACES[i][1]+' is here. Enter!'},
  hints(s){const i=near(s);return [['enter',i>=0&&!s.got[i]?'stamp it':'walk on'],['r','new walk']]},
  key(s,k){
    const d={left:[-1,0],right:[1,0],up:[0,-1],down:[0,1]}[k];
    if(d){s.path=[];const x=s.x+d[0],y=s.y+d[1];if(!street(x,y))return s.msg='No street that way.';s.msg='Walking.';this.put(s,x,y);return s.msg}
    if(k==='enter'){
      const i=near(s);
      if(i>=0&&!s.got[i]){s.got[i]=1;s.path=[];const n=Object.keys(s.got).length;return s.msg=n===PLACES.length?'All four stamped. A fine walk.':'Stamped '+PLACES[i][1]+'.'}
      if(Object.keys(s.got).length===PLACES.length){return s.msg='Passport full. r walks again.'}
      s.path=route([s.x,s.y],(x,y)=>PLACES.some((p,j)=>!s.got[j]&&Math.abs(p[2]-x)+Math.abs(p[3]-y)<=2));s.msg='Off to the next place.';return s.msg}
    if(k==='r'){Object.assign(s,this.init());return 'A new walk.'}
    return false},
  tick(s){if(!s.path.length)return false;this.put(s,...s.path.shift());return true},
  settle(s){while(s.path.length)this.put(s,...s.path.shift())},
  draw(g,s){
    for(let y=0;y<7;y++)for(let x=0;x<34;x++){
      if(!street(x,y))continue;
      const h=street(x-1,y)||street(x+1,y),v=street(x,y-1)||street(x,y+1);
      const l=street(x-1,y),r=street(x+1,y),u=street(x,y-1),d=street(x,y+1);
      const ch=h&&v?({1111:'┼','0111':'┬','1011':'┴','1101':'┤','1110':'├','0101':'┌','0110':'┐','1001':'└','1010':'┘'})[''+ +u+ +d+ +l+ +r]||'┼':h?'─':'│';
      g.t(x,y,ch,s.walked[x+','+y]?'a':'l');
    }
    [[5,1,'▒▒▒','d'],[5,2,'▒▒▒','d'],[15,1,'♣ ♣','ok'],[20,1,'♣','ok'],[15,2,'♣','ok'],[26,1,'▒▒▒','d'],[5,4,'~~','bb'],[10,5,'~~~','bb'],[15,4,'▒▒▒▒','d'],[25,5,'♣ ♣','ok']].forEach(([x,y,t,c])=>g.t(x,y,t,c==='bb'?'b':c));
    PLACES.forEach(([c,,x,y],i)=>{g.t(x-1,y,s.got[i]?'[✓]':'['+c+']',s.got[i]?'ok':'a')});
    g.t(s.x,s.y,'@','v');
    for(let y=0;y<7;y++)for(let x=0;x<34;x+=2){const t=route([s.x,s.y],(a,b)=>b===y&&(a===x||a===x+1));if(t.length)g.zone(x,y,2,1,(sx)=>{s.path=t.slice();s.msg='Walking.';return ''})}
    const i=near(s);
    g.t(1,7,'stamps','d');PLACES.forEach((p,j)=>g.t(8+j*2,7,s.got[j]?'●':'○',s.got[j]?'ok':'d'));
    g.end(7,i>=0?PLACES[i][1]:'sample map',i>=0?'b':'d',33);
    g.hl(8);g.t(1,9,s.msg,'b');
  }});

const ZONES=[['Home quarter',48.857,2.352,2,14],['Old harbour',43.295,5.369,3,13],['Day trip',48.405,2.701,10,12],['Whole region',48.85,2.35,40,14]];
function tiles(z){
  const [,lat,lng,km,mz]=z,dLat=km/111.32,dLng=km/(111.32*Math.cos(lat*Math.PI/180));
  let total=0,over=0;
  for(let k=0;k<=mz;k++){
    const tx=l=>Math.floor((l+180)/360*2**k),ty=a=>{const r=a*Math.PI/180;return Math.floor((1-Math.log(Math.tan(r)+1/Math.cos(r))/Math.PI)/2*2**k)};
    const n=(tx(lng+dLng)-tx(lng-dLng)+1)*(ty(lat-dLat)-ty(lat+dLat)+1);
    if(n>500&&!over)over=k;total+=n;
  }
  return {total,over};
}
add('A4','zonecache','osm-ai-journey',36,10,['A-S4','A-S5','A-S6'],'save a map zone for offline use, tile by tile',{
  init:()=>({i:0,saved:{1:1},job:0,msg:'Enter caches this zone.'}),
  used:s=>Object.keys(s.saved).reduce((a,i)=>a+tiles(ZONES[i]).total,0),
  hints(s){return [['right','zone'],['enter','cache'],['x','remove']]},
  key(s,k){
    const z=ZONES[s.i];
    if(k==='left'||k==='right'||k==='up'||k==='down'){if(s.job)this.settle(s);s.i=step(s.i,back(k)?-1:1,ZONES.length);return s.msg=ZONES[s.i][0]+(s.saved[s.i]?': saved.':': not cached.')}
    if(k==='enter'){
      if(s.saved[s.i])return s.msg='Already saved. Safe offline.';
      const t=tiles(z);
      if(t.over)return s.msg=`Zoom ${t.over}: over 500 tiles. No.`;
      if(this.used(s)+t.total>1200)return s.msg='Over the 1200 cache. x frees.';
      s.saved[s.i]=1;s.job=1;return s.msg=`${z[0]}: ${t.total} tiles saved.`}
    if(k==='x'){if(!s.saved[s.i])return s.msg='That zone is not saved.';delete s.saved[s.i];s.job=0;return s.msg='Removed. Tiles now unpinned.'}
    return false},
  tick(s){if(!s.job)return false;if(++s.job>18)s.job=0;return true},
  settle(s){s.job=0},
  draw(g,s){
    const z=ZONES[s.i],t=tiles(z),used=this.used(s);
    g.t(1,0,'‹ '+z[0]+' ›','a');g.end(0,`zoom 0-${z[4]}`,'d',35);
    g.zone(0,0,18,1,()=>'right');
    g.box(0,1,36,5,'','l');
    const done=s.saved[s.i]?(s.job?s.job/18:1):0;
    for(let j=0;j<3;j++)for(let i=0;i<11;i++){const got=(i+j*11)/33<done;g.t(2+i*3,2+j,got?'██':'░░',got?'ok':t.over?'no':'d')}
    g.zone(0,1,36,5,()=>'enter');
    g.t(1,6,t.over?'>500 a zoom':`${t.total} tiles`,t.over?'no':'');g.end(6,s.saved[s.i]?'saved':t.over?'too big':'not cached',s.saved[s.i]?'ok':t.over?'no':'d',35);
    g.t(1,7,'cache','d');g.gauge(7,7,18,used/1200);g.end(7,`${used}/1200`,'',35);
    g.hl(8);g.t(1,9,s.msg,'b');
  }});

/* ---- twinbot ---- */
const FOLK=['noodle','pixel','kettle','biscuit','mothball','turnip'];
const CHARGES=['microwaved fish','replied-all to the office','ate the last dumpling','sang in the lift','named a file final_v2'];
const SENTENCES=['wash every mug','bring snacks on Friday','speak only in rhymes until noon'];
const ACQUIT=['Not guilty. This time.','The defendant may keep the fries.','The court still thinks it was them.'];
add('A5','court','twinbot',36,10,['A-S7','A-S8','A-S9'],'put a friend on trial: the scales and your vote',{
  init:()=>({n:0,g:0,ng:0,side:0,done:false,swing:0,msg:'First side to 3 votes wins.'}),
  hints(s){return s.done?[['enter','next case']]:[['g','guilty'],['n','not guilty']]},
  key(s,k){
    if(s.done){if(k!=='enter')return false;Object.assign(s,this.init(),{n:s.n+1});return `New case: ${FOLK[step(1,s.n,6)]}.`}
    if(k==='left'||k==='right'){s.side=k==='left'?0:1;return s.msg=`Your vote: ${s.side?'not guilty':'guilty'}. Enter.`}
    if(k==='enter')k=s.side?'n':'g';
    if(k!=='g'&&k!=='n')return false;
    s.side=k==='g'?0:1;k==='g'?s.g++:s.ng++;s.swing=4;
    const who=FOLK[step(1,s.n,6)];
    if(s.g===3||s.ng===3){s.done=true;s.msg='';return `${who}: ${s.g===3?'guilty':'not guilty'}, ${Math.max(s.g,s.ng)}-${Math.min(s.g,s.ng)}.`}
    return s.msg=`${s.g+s.ng} vote${s.g+s.ng>1?'s':''} in. Next juror...`},
  tick(s){if(!s.swing)return false;s.swing--;return true},
  settle(s){s.swing=0},
  draw(g,s){
    g.mid(0,'The People v. '+FOLK[step(1,s.n,6)],'a');
    g.mid(1,'charge: '+CHARGES[s.n%CHARGES.length],'b');
    let tilt=Math.sign(s.g-s.ng);if(s.swing===2)tilt=0;
    if(tilt>0){g.t(4,3,'─'.repeat(9)+'┘','l');g.t(13,2,'┌──','l')}else g.t(4,2,'─'.repeat(12),'l');
    g.t(16,2,'┬','a');
    if(tilt<0){g.t(17,2,'──┐','l');g.t(19,3,'└'+'─'.repeat(11),'l')}else g.t(17,2,'─'.repeat(14),'l');
    const ly=tilt>0?4:3,ry=tilt<0?4:3;
    g.t(2,ly,'/   \\','l');g.t(28,ry,'/   \\','l');
    g.t(1,ly+1,'\\_____/',s.g?'no':'l');g.t(27,ry+1,'\\_____/',s.ng?'ok':'l');
    g.t(16,3,'│','a');g.t(16,4,'│','a');g.t(16,5,'│','a');g.t(14,6,'──┴──','a');
    g.t(1,6,'guilty '+'●'.repeat(s.g)+'○'.repeat(3-s.g),'no');g.end(6,'●'.repeat(s.ng)+'○'.repeat(3-s.ng)+' not guilty','ok',35);
    g.zone(0,2,14,6,()=>'g');g.zone(22,2,14,6,()=>'n');
    g.hl(7);
    if(s.done){const guilty=s.g===3;
      g.mid(8,guilty?' GUILTY: sentence ':' NOT GUILTY ','v');
      g.mid(9,guilty?SENTENCES[s.n%3]:ACQUIT[s.n%3],'');
      g.zone(0,8,36,2,()=>'enter');
    }else{g.mid(8,'you are the jury','d');g.mid(9,s.msg,'b')}
  }});

const CMDS=[['ping','w'],['chat','w'],['paper','w'],['court','w'],['join','v'],['play','v']];
add('A6','relay','twinbot',38,7,['A-S7','A-S8','A-S9'],'follow a slash command from Discord to the Worker and the optional VPS',{
  init:()=>({i:4,up:true,path:'',pos:0,sent:0,msg:'Enter sends the command.'}),
  hints(s){return [['right','command'],['enter','send'],['v',s.up?'stop VPS':'start VPS']]},
  key(s,k){
    if(k==='left'||k==='right'||k==='up'||k==='down'){s.i=step(s.i,back(k)?-1:1,CMDS.length);s.path='';return s.msg=`/${CMDS[s.i][0]} runs on the ${CMDS[s.i][1]==='w'?'Worker':'VPS'}.`}
    if(k==='enter'){const [c,where]=CMDS[s.i];s.pos=0;s.sent++;
      if(where==='w'){s.path='w';s.msg=c==='ping'?'Pong! Answered by the Worker.':c==='chat'?'Deferred ACK, then a follow-up.':`/${c}: answered by the Worker.`}
      else if(s.up){s.path='q';s.msg=`/${c} queued. The VPS follows up.`}
      else{s.path='x';s.msg='"The bot is currently offline."'}
      return s.msg}
    if(k==='v'){s.up=!s.up;s.path='';return s.msg=s.up?'bot.py up: marked online.':'Stopped: KV flag says offline.'}
    return false},
  tick(s){if(!s.path||s.pos>=24)return false;s.pos+=2;return true},
  settle(s){s.pos=24},
  draw(g,s){
    const [c]=CMDS[s.i];
    g.t(1,0,'‹ /'+c+' ›','a');if(s.sent)g.t(12,0,'sent '+s.sent,'d');g.end(0,s.up?'VPS ● online':'VPS ○ offline',s.up?'ok':'no',37);
    g.zone(0,0,14,1,()=>'right');g.zone(22,0,16,1,()=>'v');
    const on=s.path, nodes=[[0,9,'Discord',!!on],[12,8,'Worker',!!on],[23,7,'Queue',on==='q'],[33,5,'VPS',on==='q']];
    nodes.forEach(([x,w,n,hot])=>{g.box(x,1,w,3,'',hot?'a':'l');g.t(x+1,2,n,n==='VPS'&&!s.up?'d':hot?'a':'')});
    [[9,!!on],[20,on==='q'],[30,on==='q']].forEach(([x,live])=>g.t(x,2,'──▸',live?'a':'d'));
    if(on&&s.pos<24){const path=on==='q'?[9,10,11,20,21,22,30,31,32]:[9,10,11];g.t(path[(s.pos>>1)%path.length],2,'●','no')}
    g.zone(0,1,38,3,()=>'enter');
    g.t(1,4,on==='w'?'↑ reply inline':on==='x'?'↑ "offline" reply':on==='q'?'↑ deferred ACK, follow-up by VPS':'Worker answers most; VPS is optional',on==='x'?'no':on?'ok':'d');
    g.hl(5);g.t(1,6,s.msg,'b');
  }});

/* ---- starkeep-notes ---- */
const NOTES=[['Weekend',['· library book','· water basil']],['Buy stamps',['at the corner']],['Clouds spotted',['0']],['Trip idea',['slow train,','one bag']]];
const EXTRA=[['Picnic list',['· plums','· blanket']],['Moon at 9',['look up']],['Call library',['star atlas?']]];
add('A7','board','starkeep-notes',34,10,['A-S10','A-S11','A-S12'],'a tiny board of notes you can pick up and move',{
  init:()=>({cards:NOTES.map(c=>c),sel:0,held:false,x:0,msg:'Arrows choose. Enter picks up.'}),
  hints(s){return [['enter',s.held?'drop':'pick up'],['right',s.held?'move':'next'],['n','new note']]},
  swap(s,to){const a=s.cards;[a[s.sel],a[to]]=[a[to],a[s.sel]];s.sel=to},
  key(s,k){
    const d={left:-1,right:1,up:-2,down:2}[k];
    if(d){const to=(s.sel+d+4)%4;if(s.held){this.swap(s,to);return s.msg=`Moved ${s.cards[to][0]}.`}s.sel=to;return s.msg=s.cards[to][0]+' chosen.'}
    if(k==='enter'){s.held=!s.held;return s.msg=s.held?'Holding. Arrows move it.':'Dropped. Saved locally.'}
    if(k==='n'){const c=EXTRA[s.x++%EXTRA.length];s.cards[s.sel]=c;s.held=false;return s.msg='Saved locally: '+c[0]}
    return false},
  draw(g,s){
    s.cards.forEach(([title,body],i)=>{
      const x=i%2*17,y=Math.floor(i/2)*4,on=i===s.sel;
      g.box(x,y,17,4,'',on?'a':'l');
      if(on&&s.held)g.fill(x+1,y+1,15,1,'v');
      g.t(x+1,y+1,title,on?(s.held?'v':'a'):'b');
      body.slice(0,1).forEach(l=>g.t(x+1,y+2,l,''));
      g.zone(x,y,17,4,()=>{if(s.sel===i)return 'enter';if(s.held){this.swap(s,i);s.msg='Moved.'}else{s.sel=i;s.msg=title+' chosen.'}return ''});
    });
    g.hl(8);g.t(1,9,s.msg,'b');
  }});

const FORTUNES=['The tab you closed was the one you needed.','Beware of any task described as quick.','Great things await you after a glass of water.','A short walk will solve what three hours of staring did not.','Today is a good day to rename one file and call it progress.'];
const EXCUSES=['I was waiting for the right font.','It worked until somebody looked at it.','I am letting the idea rest, like dough.','I finished it, but in a dream.','Mercury is in a meeting.'];
const STOCKS=['Motivation','Curiosity','Snack supply'];
function hash(t){let h=2166136261;for(const c of t)h=Math.imul(h^c.codePointAt(0),16777619);h=Math.imul(h^(h>>>16),0x45d9f3b);return (h^(h>>>16))>>>0}
const quote=n=>{const h=hash(n.toLowerCase()+'|2026-12-31'),v=((h%150)+1)/10;return (h>>>16)&1?v:-v};
add('A8','moodmarket','starkeep-notes',32,9,['A-S10','A-S11','A-S12'],'made-up stock prices and a fortune cookie',{
  init:()=>({f:0,e:0,text:'A cookie waits to be cracked.',kind:'',roll:0}),
  hints:()=>[['enter','crack cookie'],['e','excuse']],
  key(s,k){
    if(k==='enter'||k==='right'||k==='down'){s.text=FORTUNES[s.f++%FORTUNES.length];s.kind='fortune cookie'}
    else if(k==='e'||k==='left'||k==='up'){s.text=EXCUSES[s.e++%EXCUSES.length];s.kind='excuse generator'}
    else return false;
    s.roll=6;return s.text},
  tick(s){if(!s.roll)return false;s.roll--;return true},
  settle(s){s.roll=0},
  draw(g,s){
    g.t(1,0,'Mood market','a');g.end(0,'made up','d',31);
    STOCKS.forEach((n,i)=>{const q=quote(n),c=q<0?'no':'ok';g.t(1,1+i,n,'');g.end(1+i,(q<0?'-':'+')+Math.abs(q).toFixed(1)+'%',c,21);g.t(22,1+i,q<0?'▼':'▲',c);g.gauge(24,1+i,7,Math.abs(q)/15,c)});
    g.box(0,4,32,5,s.kind,'l','b');
    if(s.roll>1){const f='?*+.';g.mid(6,Array.from({length:9},(_,i)=>f[(i+s.roll)%4]).join(' '),'a')}
    else g.wrap(2,5,28,s.text,s.kind?'':'d',3);
    g.zone(0,4,32,5,()=>'enter');
  }});

/* ---- BeepBlocks ---- */
const FILES=['backup.tar.gz','Birthday.MOV','budget.xlsx','draft.md','font.TTF','holiday.JPG','LICENSE','song.mp3'];
const DIRS=['Archives','Video','Documents','Documents','Other','Images','Other','Audio'];
const OPS=(()=>{const out=[],made=[];FILES.forEach((f,i)=>{const d=DIRS[i];if(!made.includes(d)){made.push(d);out.push({d,note:`MKDIR  ${d}/`})}out.push({d,i,note:`MOVE   ${f} -> ${d}/`})});return out})();
add('A9','stepper','BeepBlocks',36,10,['A-S13','A-S14','A-S15'],'step a block program through a pretend folder',{
  init:()=>({i:4,msg:''}),
  hints:()=>[['left','back'],['enter','step'],['r','reset']],
  key(s,k){
    const n=OPS.length;
    if(k==='enter'||k==='right'||k==='down')s.i=s.i>=n?0:s.i+1;
    else if(k==='left'||k==='up')s.i=Math.max(0,s.i-1);
    else if(k==='r')s.i=0;
    else return false;
    return s.i?OPS[s.i-1].note:'Folder reset. Not run yet.'},
  draw(g,s){
    g.fill(0,0,36,1,'v');g.t(1,0,'Sort files into folders by type','v');
    const done=OPS.slice(0,s.i),dirs=done.filter(o=>o.i==null).map(o=>o.d),moved=new Set(done.filter(o=>o.i!=null).map(o=>o.i));
    const cur=s.i?OPS[s.i-1]:null,rows=[];
    dirs.forEach(d=>{rows.push([d+'/','b',cur&&cur.d===d&&cur.i==null]);FILES.forEach((f,i)=>{if(moved.has(i)&&DIRS[i]===d)rows.push(['  > '+f,'ok',cur&&cur.i===i])})});
    FILES.forEach((f,i)=>{if(!moved.has(i))rows.push(['  '+f,'',false])});
    const hot=Math.max(0,rows.findIndex(r=>r[2])),top=Math.max(0,Math.min(hot-3,rows.length-6));
    rows.slice(top,top+6).forEach(([t,c,h],i)=>{g.t(1,1+i,t,h?'v':c)});
    if(top>0)g.end(1,'↑ more','d',35);if(top+6<rows.length)g.end(6,'↓ more','d',35);
    g.zone(0,0,36,7,()=>'enter');
    g.hl(7);g.gauge(1,8,26,s.i/OPS.length);g.end(8,`${s.i}/${OPS.length}`,'',35);
    g.t(1,9,s.i?OPS[s.i-1].note:'Not run yet. Press Enter.',s.i?'':'d');
  }});

const day=i=>new Date(Date.UTC(2026,0,1+i)).toISOString().slice(5,10);
const rnd=()=>1+Math.floor(Math.random()*63);
add('A10','bisect','BeepBlocks',31,10,['A-S13','A-S14','A-S15'],'find the first failing night among 64, and race binary search',{
  init:()=>({first:rnd(),cur:31,read:{},lo:0,hi:64,robot:0,won:false,msg:'Find the first failing night.'}),
  hints(s){return s.won?[['r','new game']]:[['enter','read'],['a','robot step'],['f','first!']]},
  key(s,k){
    const d={left:-1,right:1,up:-8,down:8}[k];
    if(d){s.cur=(s.cur+d+64)%64;return s.msg=`Night ${day(s.cur)}. Enter reads.`}
    if(k==='r'){Object.assign(s,this.init());return 'A new run of 64 nights.'}
    const bad=i=>i>=s.first;
    if(s.won){if(k!=='enter')return false;Object.assign(s,this.init());return 'A new run of 64 nights.'}
    if(k==='enter'){const again=s.read[s.cur];s.read[s.cur]=1;return s.msg=again?`Read before: still ${bad(s.cur)?'ERROR':'OK'}.`:`${day(s.cur)} log says ${bad(s.cur)?'ERROR':'OK'}.`}
    if(k==='a'){const m=(s.lo+s.hi)>>1;s.robot++;s.read[m]=1;s.cur=Math.min(63,m);bad(m)?s.hi=m:s.lo=m+1;
      if(s.lo>=s.hi){s.cur=s.lo;s.read[s.lo]=1;s.won=true;return s.msg=`Robot: ${day(s.lo)} in ${s.robot} steps.`}
      return s.msg=`Robot: mid ${day(m)} ${bad(m)?'ERROR':'OK'}.`}
    if(k==='f'){if(s.cur===s.first){s.won=true;return s.msg=`Yes! Found in ${Object.keys(s.read).length} reads.`}return s.msg=bad(s.cur)?'It was failing before this.':'That night was still fine.'}
    return false},
  draw(g,s){
    for(let i=0;i<64;i++){
      const x=(i%8)*3,y=i>>3,known=s.read[i],bad=i>=s.first,cur=i===s.cur,out=i<s.lo||i>=s.hi;
      const m=known?(bad?'✗':'✓'):'□';
      g.t(x,y,cur?'['+m+']':' '+m+' ',cur?'v':known?(bad?'no':'ok'):out?'d':'a');
      g.zone(x,y,3,1,()=>{if(s.cur===i)return 'enter';s.cur=i;s.msg=`Night ${day(i)}. Enter reads.`;return ''});
    }
    g.t(25,0,'night','d');g.t(25,1,day(s.cur),'a');g.t(25,3,'reads','d');g.t(25,4,String(Object.keys(s.read).length));g.t(25,6,'robot','d');g.t(25,7,String(s.robot),'b');
    g.hl(8);g.t(0,9,s.msg,s.won?'ok':'b');
  }});

/* ---- terra@home ---- */
const STEPS=[['terraform apply','Applied: prod-sim-01 is up.'],['--tags setup_swarm','Swarm and secrets ready.'],['--tags setup_infra','Stack infra-stack deployed.'],['--tags setup_nxc','nextcloud 1/1 on second run.']];
const SERVICES=[['portainer',3],['dozzle',3],['homepage',3],['nextcloud',4]];
add('B1','groundctl','terra@home',34,9,['B-S1','B-S2','B-S3'],'build the home server VM one step at a time',{
  init:()=>({n:0,busy:0,msg:'Enter runs the next step.'}),
  hints(s){return [['enter','run step'],['p','purge VM']]},
  key(s,k){
    if(k==='enter'||k==='right'||k==='down'){if(s.n>=STEPS.length)return s.msg='Nothing to change. All up.';s.msg=STEPS[s.n][1];s.n++;s.busy=7;return s.msg}
    if(k==='p'||k==='left'||k==='up'){if(!s.n)return s.msg='There is no VM to purge.';s.n=0;s.busy=0;return s.msg='Purged. The VHDX disk stays.'}
    return false},
  tick(s){if(!s.busy)return false;s.busy--;return true},
  settle(s){s.busy=0},
  draw(g,s){
    g.t(1,0,'prod-sim-01','a');g.end(0,s.n?'● running':'○ not created',s.n?'ok':'no',33);
    g.hl(1);
    STEPS.forEach(([t],i)=>{const done=i<s.n-(s.busy?1:0),run=s.busy&&i===s.n-1,next=!s.busy&&i===s.n;
      g.t(1,2+i,run?'◐':done?'✓':next?'▸':'·',run?'a':done?'ok':next?'a':'d');
      g.t(3,2+i,t,next||run?'a':done?'':'d')});
    g.zone(0,2,34,4,()=>'enter');
    const up=s.n-(s.busy?1:0);
    SERVICES.forEach(([n,need],i)=>{const on=up>=need;g.t(1+(i%2)*17,6+(i>>1),(on?'● ':'○ ')+n,on?'ok':'d')});
    g.t(1,8,s.msg,'b');
  }});

const PLANTS=[['smb','<*>'],['tail','>@<'],['port','(o)'],['dozz','{~}'],['home','[^]'],['next','(@)']];
const PNAMES=['samba','tailscale','portainer','dozzle','homepage','nextcloud'];
add('B2','terrarium','terra@home',32,10,['B-S1','B-S2','B-S3'],'water a garden of declared services',{
  init:()=>({at:2,plot:PLANTS.map((_,i)=>({dec:i>0&&i<5,g:[0,0,3,2,1,0][i],weed:false})),day:1,drop:0,msg:'Water applies what you declared.'}),
  hints(s){return [['enter','water'],['n','next day'],['d',s.plot[s.at].dec?'remove':'declare']]},
  key(s,k){
    const p=s.plot[s.at];
    if(k==='left'||k==='right'){s.at=step(s.at,k==='left'?-1:1,6);return s.msg=`${PNAMES[s.at]}: ${s.plot[s.at].dec?'declared':'not in code'}.`}
    if(k==='up'||k==='down'){s.at=step(s.at,k==='up'?-1:1,6);return s.msg=`${PNAMES[s.at]}: ${s.plot[s.at].dec?'declared':'not in code'}.`}
    if(k==='d'){p.dec=!p.dec;if(!p.dec){p.g=0;p.weed=false}return s.msg=p.dec?`Declared ${PNAMES[s.at]}. Water it.`:`Removed ${PNAMES[s.at]} from code.`}
    if(k==='enter'){let n=0;s.plot.forEach(q=>{if(q.weed){q.weed=false;n++}else if(q.dec&&!q.g){q.g=1;n++}});s.drop=6;return s.msg=n?`apply: ${n} to change.`:'Nothing to change.'}
    if(k==='n'){s.day++;s.plot.forEach((q,i)=>{if(q.g>0&&q.g<3&&!q.weed)q.g++;if(q.g&&(s.day+i*2)%5===0)q.weed=true});
      const all=s.plot.every(q=>q.g===3);return s.msg=all?'All six in bloom!':s.plot.some(q=>q.weed)?'Weeds: hand edits. Water them.':'A quiet day. Things grow.'}
    return false},
  tick(s){if(!s.drop)return false;s.drop--;return true},
  settle(s){s.drop=0},
  draw(g,s){
    g.t(1,0,'terrarium','a');g.end(0,'day '+s.day,'d',31);
    s.plot.forEach((q,i)=>{
      const x=1+i*5,head=PLANTS[i][1],on=i===s.at;
      const art=q.g===3?[head,'\\|/',' |/','\\| ']:q.g===2?['','\\|/',' |/',' | ']:q.g===1?['','','\\ /',' v ']:['','','',q.dec?' . ':'___'];
      art.forEach((a,j)=>g.t(x,1+j,a,!q.g?(q.dec?'a':'d'):j===0?'no':'ok'));
      if(s.drop&&q.g)g.t(x+3,1+(s.drop%3),"'",'b');
      if(q.weed)g.t(x+3,4,'ψ','no');
      
      g.fill(x,5,4,1,on?'a':'l','▀');
      g.t(x,6,PLANTS[i][0],on?'v':q.dec?'':'d');
      g.zone(x,1,5,6,()=>{if(s.at===i)return 'd';s.at=i;s.msg=`${PNAMES[i]}: ${q.dec?'declared':'not in code'}.`;return ''});
    });
    g.t(1,7,PNAMES[s.at],'a');g.end(7,s.plot[s.at].g===3?'bloom':s.plot[s.at].g?'growing':s.plot[s.at].dec?'declared':'empty','d',31);
    g.hl(8);g.t(0,9,s.msg,'b');
  }});

/* ---- devops-capstone ---- */
const REQS=['GET /accounts','POST /accounts','POST without email','GET /accounts/99','DELETE /accounts/2'];
add('B3','rosterd','devops-capstone',36,10,['B-S4','B-S5','B-S6'],'send a request to the account service and read the status code',{
  init:()=>({i:0,rows:[[1,'Ada'],[2,'Bo'],[3,'Cy']],next:4,res:null,sent:0}),
  hints:()=>[['down','pick'],['enter','send']],
  key(s,k){
    if(k==='up'||k==='down'||k==='left'||k==='right'){s.i=step(s.i,back(k)?-1:1,REQS.length);return REQS[s.i]}
    if(k!=='enter')return false;
    s.sent++;
    if(s.i===0)s.res=[200,'OK',`${s.rows.length} accounts: ${s.rows.slice(0,3).map(r=>r[1]).join(', ')}${s.rows.length>3?', ...':''}`];
    else if(s.i===1){if(s.rows.length>=9)s.rows.splice(3,1);const id=s.next++;s.rows.push([id,['Di','Ed','Fi'][id%3]]);s.res=[201,'Created','Location: /accounts/'+id]}
    else if(s.i===2)s.res=[400,'Bad Request','Invalid Account: missing email'];
    else if(s.i===3)s.res=[404,'Not Found','Account with id [99] not found'];
    else{const n=s.rows.findIndex(r=>r[0]===2);if(n>=0)s.rows.splice(n,1);s.res=[204,'No Content','(empty body) DELETE is always 204']}
    return `${s.res[0]} ${s.res[1]}. ${s.res[2]}`},
  draw(g,s){
    g.box(0,0,36,7,'account service','l');
    REQS.forEach((r,i)=>{const on=i===s.i;g.t(2,1+i,(on?'▸ ':'  ')+r.padEnd(30),on?'v':'');g.zone(1,1+i,34,1,()=>{if(s.i===i)return 'enter';s.i=i;return ''})});
    if(s.res){const [code,word,body]=s.res,c=code<300?'ok':'no';g.t(1,7,` ${code} `,'v');g.t(7,7,word,c);g.t(1,8,body,'')}
    else{g.t(1,7,'No request sent yet.','d');g.t(1,8,'Flask + PostgreSQL, 3 replicas','d')}
    g.t(1,9,`table: ${s.rows.length} rows`,'b');g.end(9,s.sent?`request #${s.sent}`:'sample data','d',35);
  }});

const SNOW=[['service/models.py','import os  # never used','unused import','F401'],
  ['tests/factories.py','address = factory.Faker(...)','line is 127 characters',''],
  ['service/routes.py','acount.create()','nothing is called "acount"','F821'],
  ['service/__init__.py','import os  # never used','unused import',''],
  ['service/routes.py','def handle_everything(req):','complexity 12','C901'],
  ['service/models.py','def deserialize(self, data):','complexity 6',''],
  ['service/routes.py','return (jsonify(body), 200','a bracket never closes','E999'],
  ['service/routes.py','app.logger.info(...)  # why','line is 131 characters','E501']];
const WHY={E501:'max-line-length=127',F401:'unused import',C901:'max-complexity=10',F821:'undefined name',E999:'syntax error'};
add('B4','flakefall','devops-capstone',34,10,['B-S4','B-S5','B-S6'],'judge one falling line of code as flake8 would: pass or flag',{
  init:()=>({i:0,score:0,lives:3,fall:9,over:false,msg:'You are the lint step.'}),
  hints(s){return s.over?[['r','run again']]:[['p','pass'],['f','flag']]},
  key(s,k){
    if(s.over){if(k!=='r'&&k!=='enter')return false;Object.assign(s,this.init());return 'New run. Workspace cleaned.'}
    if(k==='left')k='p';if(k==='right'||k==='enter')k='f';
    if(k==='down'){s.fall=9;return 'Dropped.'}
    if(k!=='p'&&k!=='f')return false;
    const [file,,note,code]=SNOW[s.i],right=(k==='f')===!!code;
    right?s.score++:s.lives--;
    s.msg=(right?'Right: ':'Miss: ')+(code?`${code} ${WHY[code]}`:/__init__/.test(file)?'ignored in __init__':'within limits');
    s.i++;s.fall=0;
    if(!s.lives||s.i>=SNOW.length)s.over=true;
    return s.over?`${s.msg}. Lint ${s.lives?'passed':'failed'}.`:s.msg},
  tick(s){if(s.over||s.fall>=9)return false;s.fall++;return true},
  settle(s){s.fall=9},
  draw(g,s){
    g.t(1,0,'lint · flake8','a');g.end(0,`ok ${s.score}  `+'●'.repeat(s.lives)+'○'.repeat(3-s.lives),s.lives>1?'ok':'no',33);
    if(s.over){
      g.box(3,2,28,5,'','a');g.mid(3,s.lives?'PIPELINE GREEN':'PIPELINE RED',s.lives?'ok':'no');g.mid(5,`score ${s.score} of ${s.i}`);
      g.zone(0,2,34,5,()=>'r');
    }else{
      const [file,code,note]=SNOW[s.i],y=1+Math.min(2,Math.floor(s.fall/3));
      g.box(1,y,32,5,file,'a','b');g.t(3,y+1,code);g.t(3,y+3,'# '+note,'d');
      if(y>1)g.t(16,y-1,'*','d');if(y<3){g.t(5,y+5,'.','d');g.t(27,y+6,'*','d')}
    }
    g.fill(0,8,34,1,'l','▒');g.t(1,9,s.msg,/^Miss/.test(s.msg)?'no':'b');
    g.zone(0,8,17,2,()=>s.over?'r':'p');g.zone(17,8,17,2,()=>s.over?'r':'f');
  }});

/* ---- az-opencode-serverless ---- */
const BOOT=['auth','config','verify','legacy','restore','serve'];
add('B5','coldstart','az-opencode-serverless',34,8,['B-S7','B-S8','B-S9'],'wake a container app from zero, chat, and let it sleep',{
  init:()=>({up:false,boot:6,unsaved:0,msg:'Scaled to zero. Enter wakes it.'}),
  hints(s){return s.up?[['enter','chat'],['x','scale down']]:[['enter','wake it']]},
  key(s,k){
    if(k==='enter'||k==='right'||k==='down'){
      if(!s.up){s.up=true;s.boot=0;return s.msg='Awake. Sessions restored.'}
      s.boot=6;s.unsaved+=2;return s.msg=`${s.unsaved} messages not saved yet.`}
    if(k==='x'||k==='left'||k==='up'){if(!s.up)return s.msg='Already asleep.';s.up=false;s.boot=6;const n=s.unsaved;s.unsaved=0;return s.msg=n?'SIGTERM: backup done. 1 -> 0.':'SIGTERM: unchanged. 1 -> 0.'}
    return false},
  tick(s,n){if(!s.up||s.boot>=6||n%3)return false;s.boot++;return true},
  settle(s){s.boot=6},
  draw(g,s){
    const ready=s.up&&s.boot>=6;
    g.t(1,0,'replicas','d');g.t(10,0,s.up?' 1/1 ':' 0/1 ','v');
    g.end(0,ready?'serving':s.up?'booting...':'asleep  z z',ready?'ok':s.up?'a':'d',33);
    g.box(0,1,34,4,'cold start','l');
    BOOT.forEach((n,i)=>{const done=s.up&&s.boot>i,run=s.up&&s.boot===i;
      g.t(2+(i%3)*11,2+(i/3|0),(done?'● ':run?'◐ ':'○ ')+n,done?'ok':run?'a':'d')});
    g.t(1,5,'sessions','d');g.t(10,5,'3','');g.end(5,s.unsaved?`+${s.unsaved} unsaved`:'saved to Blob',s.unsaved?'no':'ok',33);
    g.zone(0,0,34,6,()=>'enter');
    g.hl(6);g.t(1,7,s.msg,'b');
  }});

const SNAP=(t,ids,title='')=>({t,ids:ids.split(' '),title});
const CASES=[[SNAP(1400,'a b c'),SNAP(1460,'a b c d e')],[SNAP(1520,'a b c d'),SNAP(1400,'a b c')],[SNAP(1400,'a b c'),SNAP(1400,'a b c')],[SNAP(1400,'a b c'),SNAP(1400,'a b c','edited')],[SNAP(1400,'a b c d'),SNAP(1480,'a b x d e')],[SNAP(1500,'a b'),SNAP(1450,'a b c')]];
const VERDICTS=['upload','stale','unchanged','conflict'];
function judge([cur,inc]){
  const cc=cur.ids.length,ic=inc.ids.length,tail=a=>a.ids.join(' ');
  if(cur.t>inc.t||cc>ic)return ['stale','Blob is newer or longer'];
  if(cur.ids.some(i=>!inc.ids.includes(i)))return ['stale','a Blob tail id is missing'];
  if(cur.t<inc.t||cc<ic)return ['upload','newer or more messages'];
  if(tail(cur)!==tail(inc))return ['conflict','same size, other tail'];
  return cur.title===inc.title?['unchanged','same sha256']:['conflict','different sha256'];
}
add('B6','snapjudge','az-opencode-serverless',36,10,['B-S7','B-S8','B-S9'],'compare two session snapshots and call which one wins',{
  init:()=>({i:0,sel:0,pick:null,score:0,n:0}),
  hints(s){return s.pick?[['enter','next case']]:[['right','choose'],['enter','judge']]},
  key(s,k){
    if(s.pick){if(k!=='enter'&&k!=='down')return false;s.i=step(s.i,1,CASES.length);s.pick=null;return `Case ${s.i+1} of ${CASES.length}.`}
    if(k==='left'||k==='right'||k==='up'){s.sel=step(s.sel,k==='right'?1:-1,4);return 'Verdict: '+VERDICTS[s.sel]}
    if(k!=='enter')return false;
    const [out,why]=judge(CASES[s.i]);s.pick=VERDICTS[s.sel];s.n++;if(s.pick===out)s.score++;
    return (s.pick===out?'Right. ':'No, it is '+out+'. ')+why},
  draw(g,s){
    const [a,b]=CASES[s.i],[out,why]=judge(CASES[s.i]);
    g.t(1,0,`case ${s.i+1}/${CASES.length}`,'a');g.end(0,`score ${s.score}/${s.n}`,'d',35);
    g.t(11,1,'- Blob','no');g.t(23,1,'+ staged','ok');
    [['updated',a.t,b.t],['messages',a.ids.length,b.ids.length],['tail ids',a.ids.join(' '),b.ids.join(' ')]].forEach(([n,x,y],i)=>{g.t(1,2+i,n,'d');g.t(11,2+i,String(x));g.t(23,2+i,String(y),x!==y?'a':'')});
    const same=a.title===b.title&&a.ids.join()===b.ids.join()&&a.t===b.t;
    g.t(1,5,'sha256','d');g.t(11,5,same?'same':'differs',same?'':'a');
    VERDICTS.forEach((v,i)=>{const x=5+(i%2)*15,y=6+(i>>1),t=' '+v.padEnd(9)+' ',c=s.pick?(v===out?'v':v===s.pick?'no':'d'):i===s.sel?'v':'k';
      g.t(x,y,t,c);g.zone(x,y,11,1,()=>{if(s.pick)return 'enter';s.sel=i;return 'enter'})});
    if(s.pick){g.t(1,8,s.pick===out?'✓ right':'✗ it is '+out,s.pick===out?'ok':'no');g.t(1,9,why,'b')}
    else g.t(1,9,'Which one wins?','d');
  }});

/* ---- gcp-journey ---- */
const LABS=['GKE','Mesh','WP'],TAGS=['observability','deployment','troubleshooting','gke','iam'];
const RANKS=[[3,-1,0],[2,-1,0],[3,-1,0],[2,-1,0],[-1,0,0]];
const RNAME=['not ranked','exposure','applied','integrated'];
add('B7','labatlas','gcp-journey',36,9,['B-S10','B-S11','B-S12'],'a map of labs and tags with evidence ranks',{
  init:()=>({r:RANKS.map(r=>r.slice()),y:0,x:0,msg:'Enter changes a rank.'}),
  where(s){const v=s.r[s.y][s.x];return `${LABS[s.x]}: ${v<0?'not tagged':RNAME[v]}`},
  hints:()=>[['right','lab'],['down','tag'],['enter','rank']],
  key(s,k){
    if(k==='left'||k==='right')s.x=step(s.x,k==='left'?-1:1,3);
    else if(k==='up'||k==='down')s.y=step(s.y,k==='up'?-1:1,TAGS.length);
    else if(k==='enter'){const v=s.r[s.y][s.x];s.r[s.y][s.x]=v>=3?0:v+1}
    else return false;
    return s.msg=this.where(s)},
  draw(g,s){
    g.t(1,0,'tag map','a');LABS.forEach((l,i)=>g.t(18+i*6,0,l,i===s.x?'a':'b'));g.hl(1);
    TAGS.forEach((t,y)=>{g.t(1,2+y,t,y===s.y?'a':'');
      LABS.forEach((_,x)=>{const v=s.r[y][x],on=x===s.x&&y===s.y;
        g.t(17+x*6,2+y,' '+(v<0?' · ':v?'■'.repeat(v)+'□'.repeat(3-v):'tag')+' ',on?'v':v<0?'d':v===3?'ok':v===2?'a':v===1?'b':'d');
        g.zone(17+x*6,2+y,6,1,()=>{if(s.x===x&&s.y===y)return 'enter';s.x=x;s.y=y;s.msg=this.where(s);return ''})});
    });
    g.hl(7);g.t(1,8,s.msg,'b');g.end(8,'■ = evidence','d',35);
  }});

const FX=7,FY=1,RW=18,RH=5;
const ITEMS={cmd:[3,1],rec:[13,1],gem:[14,3],notes:[6,4],stairs:[16,4]};
const at=(a,x,y)=>ITEMS[a][0]===x&&ITEMS[a][1]===y;
add('B8','labrogue','gcp-journey',32,10,['B-S10','B-S11','B-S12'],'one dungeon room where a claim needs evidence',{
  init:()=>({x:9,y:2,got:{},filed:false,rank:false,won:false,path:[],msg:'Get proof, file it, leave.'}),
  hints(s){return s.won?[['r','again']]:s.filed&&!s.rank&&s.x===14&&s.y===3?[['y','accept'],['n','correct']]:[['enter','auto-walk'],['r','restart']]},
  put(s,x,y){s.x=x;s.y=y;
    if(at('cmd',x,y)&&!s.got.cmd){s.got.cmd=1;s.msg='Command history: observed.'}
    else if(at('notes',x,y)&&!s.got.notes){s.got.notes=1;s.msg='Your notes: only reported.'}
    else if(at('rec',x,y)&&!s.filed){if(s.got.cmd){s.filed=true;s.msg='Record filed: observed.'}else s.msg=s.got.notes?'Only reported. Find output.':'No proof yet.'}
    else if(at('gem',x,y)&&!s.rank)s.msg=s.filed?'Gemini says "applied". y/n?':'Gemini: file a record first.';
    else if(at('stairs',x,y)&&!s.won){if(s.filed){s.won=true;s.msg='Catalog regenerated. You win!'}else s.msg='Stairs shut: file a record.'}},
  walk(s,tx,ty){
    const q=[[s.x,s.y]],seen={[[s.x,s.y]]:[]};
    while(q.length){const [x,y]=q.shift();if(x===tx&&y===ty){s.path=seen[[x,y]];return}
      for(const [a,b] of [[x+1,y],[x-1,y],[x,y+1],[x,y-1]])if(a>0&&a<RW-1&&b>0&&b<RH+1&&!seen[[a,b]]){seen[[a,b]]=[...seen[[x,y]],[a,b]];q.push([a,b])}}},
  key(s,k){
    const d={left:[-1,0],right:[1,0],up:[0,-1],down:[0,1]}[k];
    if(d){s.path=[];const x=s.x+d[0],y=s.y+d[1];if(x<1||x>RW-2||y<1||y>RH)return s.msg='A wall.';s.msg='You walk.';this.put(s,x,y);return s.msg}
    if(k==='enter'){const t=ITEMS[!s.got.cmd?'cmd':!s.filed?'rec':!s.rank?'gem':'stairs'];
      if(s.won){Object.assign(s,this.init());return 'A new run.'}
      if(s.filed&&!s.rank&&s.x===14&&s.y===3){k='y'}else{this.walk(s,...t);return s.msg='You set off.'}}
    if(k==='y'||k==='n'){if(!s.filed||s.rank)return s.msg='Nobody asked you anything.';s.rank=true;return s.msg=k==='y'?'Rank accepted. Take stairs.':'Corrected: your call.'}
    if(k==='r'){Object.assign(s,this.init());return 'A new run.'}
    return false},
  tick(s){if(!s.path.length)return false;this.put(s,...s.path.shift());return true},
  settle(s){while(s.path.length)this.put(s,...s.path.shift())},
  draw(g,s){
    g.t(1,0,'GKE room','a');g.end(0,s.filed?'filed ✓':'filed 0/1',s.filed?'ok':'d',31);
    g.fill(FX,FY,RW,RH+2,'l','▒');g.fill(FX+1,FY+1,RW-2,RH,'d','·');
    const put=(x,y,c,cl)=>g.t(FX+x,FY+y,c,cl);
    if(!s.got.cmd)put(...ITEMS.cmd,'$','ok');if(!s.got.notes)put(...ITEMS.notes,'?','a');
    put(...ITEMS.rec,'&',s.filed?'ok':'b');put(...ITEMS.gem,'G','a');put(...ITEMS.stairs,'>',s.filed?'ok':'no');
    put(s.x,s.y,'@','v');
    for(let y=1;y<=RH;y++)for(let x=1;x<RW-1;x++)g.zone(FX+x,FY+y,1,1,()=>{this.walk(s,x,y);s.msg='You walk over.';return ''});
    g.t(0,2,'$ proof','d');g.t(0,3,'? notes','d');g.t(26,2,'& file','d');g.t(26,3,'> exit','d');
    g.hl(8);g.t(1,9,s.msg,'b');
  }});

/* ---- profile README ---- */
const MAIL=[['09:24','KIX','@sample-kite','LANDED','Stopped by to say hello.'],['08:02','LIS','@sample-owl','CLEARED','The golden tree sign made me smile.'],['23:47','TLL','@sample-moth','DELAYED','Is the brewery floor open to visitors?'],['19:15','NBO','@sample-yak','AT BELT 2','Came for the infra, stayed for the cat.']];
add('B9','arrivals','README.md',38,9,['B-S13','B-S14','B-S15'],'a split-flap board of visitor messages',{
  init:()=>({rows:MAIL.map(r=>r.slice()),at:0,flap:0,new:0,flip:-1}),
  hints:()=>[['down','next'],['enter','staff reply'],['x','close']],
  key(s,k){
    const r=s.rows[s.at];
    if(k==='up'||k==='down'||k==='left'||k==='right'){s.at=step(s.at,back(k)?-1:1,4);const q=s.rows[s.at];return `${q[2]}: ${q[4]} ${q[3]}.`}
    if(k==='enter')r[3]=r[3]==='CLEARED'?'LANDED':'CLEARED';
    else if(k==='x')r[3]=r[3].startsWith('AT BELT')?'LANDED':'AT BELT '+([12,11,10,9][MAIL.findIndex(m=>m[2]===r[2])]%4+1);
    else return false;
    s.flip=s.at;s.flap=8;return `${r[2]}: ${r[3]}.`},
  tick(s){if(!s.flap)return false;s.flap--;return true},
  settle(s){s.flap=0},
  draw(g,s){
    g.t(1,0,'✈︎ ARRIVALS','a');g.end(0,'traveler mail','d',37);
    g.t(1,1,'TIME  FROM TRAVELER','d');g.t(28,1,'STATUS','d');
    s.rows.forEach(([time,from,who,st],i)=>{
      const on=i===s.at,c=st==='LANDED'?'ok':st==='CLEARED'?'a':st==='DELAYED'?'no':'d';
      let shown=st;
      if(s.flap&&i===s.flip)shown=[...st].map((ch,j)=>ch===' '||j%8>=s.flap?ch:'ABCDEFGHJKLMNPRSTUVXZ'[(j*7+s.flap*5)%21]).join('');
      g.t(0,2+i,on?'▸':' ','a');g.t(1,2+i,time,'f');g.t(7,2+i,from,'bf');g.t(12,2+i,who,on?'v':'');g.t(28,2+i,shown.padEnd(9),c+'f');
      g.zone(0,2+i,38,1,()=>{if(s.at===i)return 'enter';s.at=i;return ''});
    });
    g.hl(6);g.wrap(1,7,36,s.rows[s.at][4],'',2);
  }});

const FLOORS=[['L4','Museum','NarraLink','terra@home'],['L3','Brewery','beepblocks','starkeep-notes'],['L2','Marketplace','osm-ai-journey','twinbot'],['L1','Arrival','README.md','devops-capstone'],['B1','Infra','az-opencode-serverless','gcp-journey']];
add('B10','concourse','README.md',36,9,['B-S13','B-S14','B-S15'],'ride the airport lift with a cat and stamp exhibits',{
  init:()=>({f:2,to:2,got:{},blink:0}),
  here:s=>FLOORS[s.f],
  hints:()=>[['up','up'],['down','down'],['enter','stamp']],
  key(s,k){
    if(k==='up'||k==='down'||k==='left'||k==='right'){const d=k==='up'||k==='left'?-1:1,to=Math.max(0,Math.min(4,s.to+d));if(to===s.to)return d<0?'Top floor.':'Bottom floor.';s.f=s.to;s.to=to;return `${FLOORS[to][0]} ${FLOORS[to][1]}`}
    if(k==='enter'){s.f=s.to;const [,,a,b]=FLOORS[s.f],n=!s.got[a]?a:!s.got[b]?b:null;if(!n)return 'Both stamped here.';s.got[n]=1;return `Stamped ${n}. ${Object.keys(s.got).length} of 10.`}
    return false},
  tick(s,n){if(s.f!==s.to){if(n%3)return false;s.f=s.to;return true}if(n%24&&!(s.blink&&!(n%3)))return false;s.blink^=1;return true},
  settle(s){s.f=s.to},
  draw(g,s){
    const moving=s.f!==s.to,f=s.to;
    const edge=(y,i,arrow)=>{if(i<0){g.t(1,y,'roof: planes only','d');return}if(i>4){g.t(1,y,'ground floor','d');return}g.t(1,y,`${arrow} ${FLOORS[i][0]} ${FLOORS[i][1]}`,'d')};
    edge(0,f-1,'↑');g.zone(0,0,26,1,()=>'up');
    g.hl(1,0,26);
    const [lv,name,a,b]=FLOORS[f];
    g.t(1,2,` ${lv} ${name} `,'v');
    [a,b].forEach((n,i)=>{g.t(1,3+i,(s.got[n]?'[✓] ':'[ ] ')+n,s.got[n]?'ok':'')});
    g.zone(0,2,26,3,()=>'enter');
    g.hl(5,0,26);
    edge(6,f+1,'↓');g.zone(0,6,26,1,()=>'down');
    g.box(27,0,9,7,'','l');g.t(31,0,'┬','l');
    const y=moving?(s.f<s.to?1:3):2;
    g.t(28,y,' /\\_/\\ ','a');g.t(28,y+1,s.blink?'( -.- )':'( o.o )','a');g.t(28,y+2,'▀▀▀▀▀▀▀','b');
    const n=Object.keys(s.got).length;
    g.t(1,7,n===10?'You are free to proceed.':'HARRY INTERNATIONAL','b');
    g.t(1,8,'passport','d');g.gauge(10,8,20,n/10,'ok');g.end(8,n+'/10','',35);
  }});

/* ================= page side ================= */
const byId=Object.fromEntries(PROGS.map(p=>[p.id,p]));
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const mq=matchMedia('(prefers-reduced-motion:reduce)');
let motion=!mq.matches;
const live=new Map();
let timer=0,beat=0;

/* box-drawing and block characters are drawn with CSS, so lines always join */
function glyphCss(){
  const rules=[],map={};
  const R=(x,y,w,h)=>[x,y,w,h];
  const H=(x,y,w,t=1)=>R(x,y,w,t),V=(x,y,h,t=1)=>R(x,y,t,h);
  const put=(ch,body)=>{const k='mt-g'+ch.codePointAt(0).toString(16);map[ch]=k;rules.push(body.replace(/&/g,'.'+k))};
  const rects=(ch,list)=>put(ch,`&{background-repeat:no-repeat;background-image:${list.map(()=>'linear-gradient(currentColor,currentColor)')};background-position:${list.map(r=>r[0]+'px '+r[1]+'px')};background-size:${list.map(r=>r[2]+'px '+r[3]+'px')}}`);
  const line=(ch,bits,t)=>{const [u,d,l,r]=[...bits].map(Number),o=t>1?1:0,cx=3-o,cy=7-o,L=[];
    if(l)L.push(H(0,cy,cx+t,t));if(r)L.push(H(cx,cy,8-cx,t));if(u)L.push(V(cx,0,cy+t,t));if(d)L.push(V(cx,cy,16-cy,t));rects(ch,L)};
  const set=['0011','1100','0101','0110','1001','1010','1101','1110','0111','1011','1111'];
  [...'─│┌┐└┘├┤┬┴┼'].forEach((c,i)=>line(c,set[i],1));
  [...'━┃┏┓┗┛┣┫'].forEach((c,i)=>line(c,set[i],3));
  const D={'═':[H(0,5,8),H(0,9,8)],'║':[V(1,0,16),V(5,0,16)],
    '╔':[H(1,5,7),V(1,5,11),H(5,9,3),V(5,9,7)],'╗':[H(0,5,6),V(5,5,11),H(0,9,2),V(1,9,7)],
    '╚':[V(1,0,10),H(1,9,7),V(5,0,6),H(5,5,3)],'╝':[V(5,0,10),H(0,9,6),V(1,0,6),H(0,5,2)],
    '╠':[V(1,0,16),V(5,0,6),H(5,5,3),V(5,9,7),H(5,9,3)],'╣':[V(5,0,16),V(1,0,6),H(0,5,2),V(1,9,7),H(0,9,2)]};
  for(const c in D)rects(c,D[c]);
  [['╭','top','left'],['╮','top','right'],['╰','bottom','left'],['╯','bottom','right']].forEach(([c,v,h])=>
    put(c,`&::after{content:"";position:absolute;${h}:${h==='left'?3:4}px;${v}:${v==='top'?7:8}px;width:${h==='left'?5:4}px;height:${v==='top'?9:8}px;border-${v}:1px solid;border-${h}:1px solid;border-${v}-${h}-radius:4px}`));
  rects('▀',[R(0,0,8,8)]);rects('▄',[R(0,8,8,8)]);rects('█',[R(0,2,8,12)]);
  [['░',.6,4],['▒',1,4],['▓',1.4,4]].forEach(([c,r,s])=>put(c,`&{background:radial-gradient(currentColor ${r}px,transparent ${r+.3}px) 0 0/${s}px ${s}px}`));
  return {map,css:rules.join('')};
}
const GLYPH=glyphCss();

const CSS=`
.win.mt-win{width:max-content}
.win.mt-win .bar span{white-space:nowrap}
.win.mt-win .bar .mt-style{font-size:22px}
.win.mt-win .in{padding:6px 8px 5px;background:var(--mt-bg);color:var(--mt-fg)}
.win.mt-win.up .in{display:none}
.mt-scr{position:relative;margin:0 auto;font:var(--mt-fs,13px)/${CH}px var(--mt-font);letter-spacing:var(--mt-ls,0px);font-weight:400;font-variant-ligatures:none;font-kerning:none;text-align:left;user-select:none;touch-action:manipulation;outline:none;border-radius:2px}
.mt-scr:focus{box-shadow:0 0 0 2px var(--mt-a)}
.mt-scr:focus-visible{outline:3px solid var(--mt-a);outline-offset:3px;box-shadow:none}
.mt-row{display:flex;height:${CH}px;white-space:pre}
.mt-row>*{flex:none;height:${CH}px;font-style:normal;font-weight:400}
.mt-row>b{display:inline-flex;justify-content:center;position:relative;width:${CW}px;letter-spacing:0}
.mt-d{color:var(--mt-dim)}.mt-a{color:var(--mt-a)}.mt-bb{color:var(--mt-b)}.mt-ok{color:var(--mt-ok)}.mt-no{color:var(--mt-no)}.mt-l{color:var(--mt-line)}
.mt-row>.mt-k{background-color:var(--mt-key);color:var(--mt-keyfg)}
.mt-row>.mt-v{background-color:var(--mt-sel);color:var(--mt-self)}
.mt-flap .mt-row>b.mt-t{background-image:linear-gradient(#34342e 0 47%,#000 47% 53%,#262621 53%);box-shadow:inset 0 0 0 .5px #000;border-radius:1px}
.mt-z{position:absolute;cursor:pointer}
.mt-z:hover{background:currentColor;opacity:.09}
.mt-keys{display:flex;gap:6px;margin-top:5px}
.win.mt-win .mt-keys button{flex:1 1 auto;width:auto;height:28px;min-height:0;display:flex;align-items:center;justify-content:center;gap:5px;padding:0 4px;white-space:nowrap;border:1px solid var(--mt-line);border-bottom-width:3px;border-radius:5px;background:var(--mt-key);color:var(--mt-keyfg);font:12px/1 var(--mt-font);cursor:pointer}
.mt-keys button[hidden]{display:none!important}
.mt-keys button:hover{filter:brightness(1.08)}
.mt-keys button:active{border-bottom-width:1px;margin-top:2px}
.mt-keys button:focus-visible,.win.mt-win .bar button:focus-visible{outline:3px solid #ffc82c;outline-offset:-3px}
.mt-keys kbd{font:inherit;font-weight:700;border:1px solid;border-radius:3px;padding:1px 3px}
.mt-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
@media(max-width:820px),(pointer:coarse){.win.mt-win .mt-keys button{height:34px}}
/* the site does not scroll, so a mini never goes past the bottom or right edge of the board on a smaller
   screen; this also replaces the site's rule that pins second windows on short screens */
@media(min-width:821px){section.win.mt-win.mt-pt{top:min(var(--mt-top),calc(100% - var(--mt-h)))!important}section.win.mt-win.mt-pl{left:min(var(--mt-left),calc(100% - var(--mt-w)))!important}}
${GLYPH.css}`;

const FONTS=['Anonymous+Pro','Azeret+Mono','B612+Mono','Courier+Prime','Cousine','DM+Mono','DotGothic16','Fira+Code','IBM+Plex+Mono','Inconsolata','JetBrains+Mono','Kode+Mono','Noto+Sans+Mono','PT+Mono','Red+Hat+Mono','Share+Tech+Mono','Source+Code+Pro','Space+Mono','Ubuntu+Mono','VT323'];
const head=document.head||document.documentElement;
const link=document.createElement('link');link.rel='stylesheet';link.href='https://fonts.googleapis.com/css2?family='+FONTS.join('&family=')+'&display=swap';
const style=document.createElement('style');style.id='mt-css';style.textContent=CSS;
head.append(link,style);
const linked=new Promise(r=>{link.onload=r;link.onerror=r});

/* each font gets the size and spacing that make one character exactly one cell */
const ctx=document.createElement('canvas').getContext('2d');
function fit(el,font){
  ctx.font=`100px "${font}", Consolas, monospace`;
  const r=ctx.measureText('0'.repeat(20)).width/2000||.6;
  const fs=Math.max(12,Math.min(17,Math.floor(CW/r*2)/2));
  el.style.setProperty('--mt-fs',fs+'px');el.style.setProperty('--mt-ls',(CW-r*fs).toFixed(3)+'px');
}

const NAMES={enter:'↵',left:'←',right:'→',up:'↑',down:'↓'};
function html(g){
  const out=[];
  const flap=g.st.flap;
  for(let y=0;y<g.h;y++){
    const ch=g.ch[y],cl=g.cl[y];let row='',run='',rc=null;
    const cls=c=>{if(!c)return '';const f=c.endsWith('f')&&c!=='ok';const base=f?c.slice(0,-1):c;return (base?'mt-'+(base==='b'?'bb':base):'')+(f?' mt-t':'')};
    const flush=()=>{if(run){const n=[...run].length;row+=`<span class="${cls(rc)}" style="width:${n*CW}px">${esc(run)}</span>`;run=''}};
    for(let x=0;x<g.w;x++){
      const c=ch[x],k=cl[x],code=c.codePointAt(0),tile=flap&&k.endsWith('f')&&c!==' ';
      if(code<127&&!tile){if(k!==rc){flush();rc=k}run+=c}
      else{flush();rc=null;const gl=GLYPH.map[c];
        let glyph=c,n=1;
        if(c==='✈'&&ch[x+1]==='\uFE0E'){glyph='✈\uFE0E';n=2}
        row+=gl?`<b class="${cls(k)} ${gl}"></b>`:`<b class="${cls(k)}"${n>1?` style="width:${n*CW}px"`:''}>${esc(glyph)}</b>`;x+=n-1}
    }
    flush();out.push(`<div class="mt-row" style="width:${g.w*CW}px">${row}</div>`);
  }
  return out;
}

class Inst{
  constructor(el){
    this.el=el;this.p=byId[el.dataset.mini];this.s=this.p.init();
    this.scr=el.querySelector('.mt-scr');this.keys=el.querySelector('.mt-keys');this.sr=el.querySelector('.mt-sr');this.btn=el.querySelector('.mt-style');
    this.scr.addEventListener('click',e=>{
      const z=e.target.closest('.mt-z');this.scr.focus({preventScroll:true});
      if(!z)return;const r=this.zones[+z.dataset.z].fn();
      if(r)this.act(r);else{if(!motion)this.p.settle?.(this.s);this.draw();this.say(this.s.msg)}
    });
    this.keys.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;e.stopPropagation();this.act(b.dataset.k)});
    this.btn.addEventListener('click',e=>{e.stopPropagation();const i=this.p.styles.indexOf(el.dataset.style);this.restyle(this.p.styles[(i+1)%this.p.styles.length]);el.dispatchEvent(new CustomEvent('mini:style',{bubbles:true,detail:el.dataset.style}));this.say('Style: '+STYLES[el.dataset.style].name)});
    el.addEventListener('keydown',e=>this.onKey(e));
    /* follow the position set in the style attribute (from mini() or from dragging) */
    const pin=()=>{for(const [side,cls] of [['top','mt-pt'],['left','mt-pl']]){const v=el.style[side];if(!v)continue;
      if(el.style.getPropertyValue('--mt-'+side)!==v)el.style.setProperty('--mt-'+side,v);if(!el.classList.contains(cls))el.classList.add(cls)}};
    this.mo=new MutationObserver(pin);this.mo.observe(el,{attributes:true,attributeFilter:['style']});pin();
    this.restyle(el.dataset.style);
  }
  restyle(id){
    const el=this.el,t=STYLES[id];el.dataset.style=id;
    el.style.setProperty('--b',t.bar);
    el.querySelector('.bar').style.color=t.barfg;
    for(const k of ['bg','fg','dim','a','b','ok','no','line','sel','self','key','keyfg'])el.style.setProperty('--mt-'+k,t[k]);
    el.style.setProperty('--mt-font',`"${t.font}",Consolas,monospace`);
    el.classList.toggle('mt-flap',!!t.flap);
    this.btn.setAttribute('aria-label',`Change style of ${this.p.name} (now ${t.name})`);this.btn.title='Style: '+t.name;
    const apply=()=>{if(el.dataset.style===id)fit(el,t.font)};
    apply();linked.then(()=>document.fonts.load(`13px "${t.font}"`,'0')).then(apply,()=>{});
    this.draw();
  }
  say(m){if(!m)return;this.sr.textContent='';this.sr.textContent=m}
  act(k){
    const r=this.p.key(this.s,k);
    if(r===false)return false;
    if(!motion)this.p.settle?.(this.s);
    this.draw();this.say(!motion&&this.s.msg?this.s.msg:r);return true;
  }
  onKey(e){
    if(e.ctrlKey||e.altKey||e.metaKey)return;
    const k={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right',Enter:'enter',' ':'enter',Escape:'esc'}[e.key]||(e.key.length===1?e.key.toLowerCase():null);
    if(!k)return;
    const button=e.target.closest('button');
    if(k==='esc'){e.preventDefault();e.stopPropagation();e.target.blur();return}
    if(k==='enter'){e.stopPropagation();if(button)return;e.preventDefault();this.act(k);return}
    if(k.length>1){e.preventDefault();e.stopPropagation();this.act(k);return}
    if(this.act(k)){e.preventDefault();e.stopPropagation()}
  }
  draw(){
    const t=STYLES[this.el.dataset.style],g=new G(this.p.w,this.p.h,t);
    this.p.draw(g,this.s);this.zones=g.z;
    this.el.toggleAttribute('data-over',g.over.length>0);if(g.over.length)this.el.dataset.over=g.over.join(' | ');
    /* rows and click zones are only replaced when they change, so an animation cannot swallow a click */
    const rows=html(g),zones=g.z.map((z,i)=>`<i class="mt-z" data-z="${i}" aria-hidden="true" style="left:${z.x*CW}px;top:${z.y*CH}px;width:${z.w*CW}px;height:${z.h*CH}px"></i>`).join('');
    if(!this.cache){this.scr.innerHTML='<div></div><div></div>';this.cache=[]}
    const [text,hits]=this.scr.children;
    rows.forEach((r,y)=>{if(this.cache[y]===r)return;this.cache[y]=r;const d=document.createElement('template');d.innerHTML=r;const old=text.children[y];old?old.replaceWith(d.content):text.append(d.content)});
    if(this.zoneHtml!==zones)hits.innerHTML=this.zoneHtml=zones;
    const hints=this.p.hints(this.s);
    [...this.keys.children].forEach((b,i)=>{
      const h=hints[i];
      if(!h){if(document.activeElement===b)this.scr.focus({preventScroll:true});b.hidden=true;delete b.dataset.k;return}
      b.hidden=false;b.dataset.k=h[0];
      const label=`<kbd>${NAMES[h[0]]||h[0]}</kbd>${esc(h[1])}`;
      if(b.dataset.l!==label){b.dataset.l=label;b.innerHTML=label;b.setAttribute('aria-label',h[1])}
    });
  }
  drop(){this.mo.disconnect()}
}

function tickAll(){
  beat++;
  for(const [el,i] of live){
    if(!el.isConnected){i.drop();live.delete(el);continue}
    if(motion&&!document.hidden&&!el.classList.contains('up')&&i.p.tick?.(i.s,beat))i.draw();
  }
  if(!live.size){clearInterval(timer);timer=0}
}
function scan(){
  for(const [el,i] of live)if(!el.isConnected){i.drop();live.delete(el)}
  document.querySelectorAll('section.mt-win[data-mini]').forEach(el=>{if(!live.has(el)&&byId[el.dataset.mini])live.set(el,new Inst(el))});
  if(live.size&&!timer)timer=setInterval(tickAll,110);
  if(!live.size&&timer){clearInterval(timer);timer=0}
}
new MutationObserver(ms=>{
  if(ms.some(m=>[...m.addedNodes,...m.removedNodes].some(n=>n.nodeType===1&&(n.matches('.mt-win')||n.querySelector('.mt-win')))))scan();
}).observe(document.documentElement,{childList:true,subtree:true});
document.addEventListener('DOMContentLoaded',scan);

function setMotion(on){
  motion=!!on;
  if(!motion)for(const i of live.values()){i.p.settle?.(i.s);i.draw()}
}
mq.addEventListener?.('change',()=>setMotion(!mq.matches));

function mini(id,css='',styleId){
  const p=byId[id];
  if(!p){console.warn('mini: unknown id '+id);return ''}
  const st=p.styles.includes(styleId)?styleId:p.def,t=STYLES[st];
  const at=side=>new RegExp('(?:^|;)\\s*'+side+'\\s*:\\s*([^;]+)').exec(css)?.[1],top=at('top'),left=at('left');
  const vars=`--b:${t.bar};--mt-bg:${t.bg};--mt-fg:${t.fg};--mt-w:${p.w*CW+20}px;--mt-h:${p.h*CH+100}px;${top?`--mt-top:${top};`:''}${left?`--mt-left:${left};`:''}`;
  const pinned=(top?' mt-pt':'')+(left?' mt-pl':'');
  return `<section class="win mt-win${pinned}" data-mini="${p.id}" data-style="${st}" style="${esc(vars+css)}" aria-label="${esc(p.name+', a '+p.project+' mini terminal')}">`+
    `<div class="bar"><span>${p.name}</span><button type="button" class="mt-style" aria-label="Change style of ${p.name}">◐</button><button type="button" aria-label="Roll up ${p.name}" aria-expanded="true">_</button></div>`+
    `<div class="in"><div class="mt-scr" tabindex="0" role="application" aria-label="${esc(p.name+': '+p.about+'. Arrows and Enter play, Escape leaves.')}" style="width:${p.w*CW}px;height:${p.h*CH}px"></div>`+
    `<div class="mt-keys" style="width:${p.w*CW}px;margin-left:auto;margin-right:auto"><button type="button"></button><button type="button"></button><button type="button"></button></div><div class="mt-sr" aria-live="polite"></div></div></section>`;
}
/* default style per mini: one of its project's three, chosen for variety */
const DEF={A1:'A-S1',A2:'A-S2',A3:'A-S5',A4:'A-S6',A5:'A-S9',A6:'A-S7',A7:'A-S10',A8:'A-S12',A9:'A-S13',A10:'A-S15',B1:'B-S3',B2:'B-S2',B3:'B-S6',B4:'B-S5',B5:'B-S7',B6:'B-S8',B7:'B-S10',B8:'B-S11',B9:'B-S13',B10:'B-S14'};
PROGS.forEach(p=>p.def=DEF[p.id]);
mini.list=PROGS.map(p=>Object.freeze({id:p.id,name:p.name,project:p.project,about:p.about,size:{cols:p.w,rows:p.h,width:p.w*CW+20,height:p.h*CH+88},style:p.def,styles:p.styles.map(s=>({id:s,name:STYLES[s].name,...STYLES[s]}))}));
mini.motion=setMotion;
window.mini=mini;
scan();
})();
