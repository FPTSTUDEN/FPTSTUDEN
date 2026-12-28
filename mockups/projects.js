// Shared by all three mockups. Ordered by last push, oldest first.
const GH='https://github.com/',ME=GH+'FPTSTUDEN/';
const FLOORS={L4:'Museum',L3:'Brewery',L2:'Marketplace',L1:'Arrivals',B1:'Infrastructure'};
const PROJECTS=[
{n:'NarraLink',u:ME+'NarraLink',f:'L4',l:'Python',p:'2026-06-20',d:'Turns your digital life into bedtime stories, micro-fiction and daily journals.'},
{n:'terra@home',u:ME+'Terra-at-Home',f:'L4',l:'YAML',p:'2026-08-18',d:'A simulated DevOps environment with Terraform, Ansible and Multipass.'},
{n:'devops-capstone',u:ME+'devops-capstone',f:'L1',l:'Python',p:'2026-08-24',d:'An account microservice with CI/CD, my capstone for the IBM DevOps certificate.'},
{n:'az-opencode-serverless',u:ME+'az-opencode-serverless',f:'B1',l:'JavaScript',p:'2026-10-30',d:'Serverless on Azure.'},
{n:'beepblocks',u:ME+'BeepBlocks',f:'L3',l:'TypeScript',p:'2026-11-20',live:'https://fptstuden.github.io/BeepBlocks/',d:'An experiment that runs in your browser.'},
{n:'gcp-journey',u:ME+'gcp-journey',f:'B1',l:'Python',p:'2026-12-09',d:'Finding my way around Google Cloud.'},
{n:'osm-ai-journey',u:ME+'osm-ai-journey',f:'L2',l:'TypeScript',p:'2026-12-11',live:'https://fptstuden.github.io/osm-ai-journey/',d:'A web app that is up and running. Go and poke it.'},
{n:'twinbot',u:ME+'twinbot',f:'L2',l:'TypeScript',p:'2026-12-28',d:'A free-to-host Discord bot that generates official-looking nonsense.'},
{n:'starkeep-notes',u:GH+'starkeep-notes/starkeep-notes.github.io',f:'L3',l:'HTML',p:'2026-12-28',live:'https://starkeep-notes.github.io/',d:'A notes project with a live site.'}];
const README={n:'README.md',u:ME+'FPTSTUDEN',f:'L1',l:'SVG',d:'The original airport: my GitHub profile, with the traveler message board.'};
const BIO="I build web toys, Discord bots and cloud setups, mostly in TypeScript and Python.";
const HELLO=ME+'FPTSTUDEN/issues/new?title='+encodeURIComponent('[hello] Hello from a traveler')+'&body='+encodeURIComponent('Name: \nCity: \nMessage: ');
const $=i=>document.getElementById(i),N=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
const when=(p,o={day:'numeric',month:'short',year:'numeric'})=>new Date(p+'T00:00').toLocaleDateString('en-GB',o);
const CALM=matchMedia('(prefers-reduced-motion:reduce)').matches;
