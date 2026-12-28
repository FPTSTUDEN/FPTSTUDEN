// Everything the three pages share. Edit your intro and projects here.
// n name, u repo, f floor, l language, p last push, d description, live optional demo link.
// p is only a fallback: refresh() below replaces it with the real date from GitHub.
const GH='https://github.com/',ME=GH+'FPTSTUDEN/';
const FLOORS={L4:'Museum',L3:'Brewery',L2:'Marketplace',L1:'Arrivals',B1:'Infrastructure'};
const PROJECTS=[
{n:'NarraLink',u:ME+'NarraLink',f:'L4',l:'Python',p:'2026-06-20',d:'Turns your digital life into bedtime stories, micro-fiction and daily journals.'},
{n:'terra@home',u:ME+'Terra-at-Home',f:'L4',l:'YAML',p:'2026-08-18',d:'A simulated DevOps environment with Terraform, Ansible and Multipass.'},
{n:'devops-capstone',u:ME+'devops-capstone',f:'L1',l:'Python',p:'2026-08-24',d:'An account microservice with CI/CD, my capstone for the IBM DevOps certificate.'},
{n:'az-opencode-serverless',u:ME+'az-opencode-serverless',f:'B1',l:'JavaScript',p:'2026-10-30',d:'OpenCode, an AI coding agent, running on Azure Container Apps. Deployed with Terraform, and it remembers your sessions.'},
{n:'beepblocks',u:ME+'BeepBlocks',f:'L3',l:'TypeScript',p:'2026-11-20',live:'https://fptstuden.github.io/BeepBlocks/',d:'Snap blocks together, watch them tidy a pretend folder step by step, then export the program as real Python.'},
{n:'gcp-journey',u:ME+'gcp-journey',f:'B1',l:'Python',p:'2026-12-09',d:'An atlas of the Google Cloud labs I take, with Gemini helping to tag what each one taught me.'},
{n:'osm-ai-journey',u:ME+'osm-ai-journey',f:'L2',l:'TypeScript',p:'2026-12-11',live:'https://fptstuden.github.io/osm-ai-journey/',d:'Travel a real OpenStreetMap map while AI characters roleplay the journey with you.'},
{n:'twinbot',u:ME+'twinbot',f:'L2',l:'TypeScript',p:'2026-12-28',d:'A free-to-host Discord bot that generates official-looking nonsense.'},
{n:'starkeep-notes',u:GH+'starkeep-notes/starkeep-notes.github.io',f:'L3',l:'TypeScript',p:'2026-12-28',live:'https://starkeep-notes.github.io/',d:'A sticker-style board for notes, quotes, trackers and completely unnecessary widgets. Everything stays in your browser.'}];
const README={n:'README.md',u:ME+'FPTSTUDEN',f:'L1',l:'SVG',d:'The original airport: my GitHub profile, with the traveler message board.'};
const BIO="I build web toys, Discord bots and cloud setups, mostly in TypeScript and Python.";
const HELLO=ME+'FPTSTUDEN/issues/new?title='+encodeURIComponent('[hello] Hello from a traveler')+'&body='+encodeURIComponent('Name: \nCity: \nMessage: ');
const $=i=>document.getElementById(i),N=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const when=(p,o={day:'numeric',month:'short',year:'numeric'})=>new Date(p+'T00:00').toLocaleDateString('en-GB',o);
const CALM=matchMedia('(prefers-reduced-motion:reduce)').matches;

// Push dates come from GitHub's public API, cached for six hours in the visitor's browser.
// If GitHub can't be reached, the dates typed above are used.
const applyPushes=m=>PROJECTS.forEach(x=>{const d=m[x.u.slice(GH.length).toLowerCase()];if(/^\d{4}-\d\d-\d\d$/.test(d))x.p=d});
let pushCache={};try{pushCache=JSON.parse(localStorage['hry.pushes']||'{}')||{}}catch{}
applyPushes(pushCache.m||{});PROJECTS.sort((a,b)=>a.p.localeCompare(b.p));
const refresh=async()=>{if(Date.now()-(pushCache.t||0)<216e5)return;
const get=async u=>{const r=await fetch('https://api.github.com/'+u);if(!r.ok)throw Error(r.status);return r.json()};
const got=await Promise.allSettled([get('users/FPTSTUDEN/repos?per_page=100&sort=pushed'),get('repos/starkeep-notes/starkeep-notes.github.io')]);
const m={...pushCache.m};got.forEach(g=>{if(g.status==='fulfilled')[].concat(g.value).forEach(r=>{if(r.full_name&&r.pushed_at)m[r.full_name.toLowerCase()]=r.pushed_at.slice(0,10)})});
if(!got.some(g=>g.status==='fulfilled'))return;applyPushes(m);try{localStorage['hry.pushes']=JSON.stringify({t:Date.now(),m})}catch{}
dispatchEvent(new Event('pushes'))};
addEventListener('load',()=>refresh().catch(()=>{}));
