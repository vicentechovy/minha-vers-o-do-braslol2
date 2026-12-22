const MSI_ID="MSI.1",WOR_ID="WOR.1",FST_ID="FST.1",INTL_ID=Object.freeze({CPB:"CPB.1",CPA:"CPA.1",FST:FST_ID,MSI:MSI_ID,WORLDS:WOR_ID}),intlIs=n=>n==="CPB.1"||n==="CPA.1"||n==="T2W.1"||n===FST_ID||n===MSI_ID||n===WOR_ID,MSI_MAJOR=Object.freeze(["KR","CN","EUW","NA","VN"]),MSI_GUEST="BR",MSI_BONUS="CN",msiLg=()=>CAR.leagues&&hasOwn(CAR.leagues,MSI_ID)?CAR.leagues[MSI_ID]:null;

function msiBonusRegion(){
  const n=Array.isArray(CAR.hist)?CAR.hist:[];
  for(let e=n.length-1;e>=0;e--){
    if(!n[e]||n[e].stage!=="MSI")continue;
    const t=n[e].res,r=t&&hasOwn(t,MSI_ID)?t[MSI_ID]:null,s=r?CAR.world.find(i=>i.id===r.champion):null;
    return s&&MSI_MAJOR.indexOf(s.region)>=0?s.region:MSI_BONUS
  }
  return MSI_BONUS
}

// campeao e vice de uma liga principal
function intlTop(id){
  const c=hasOwn(CAR.leagues,id)?CAR.leagues[id]:null,o=lgResult(c);
  if(!c||!o)return null;
  const a=u=>u&&c.teams.find(l=>l.id===u)||null,p=a(o.champion);
  let d=a(o.runnerUp);
  return!d&&c.order&&(d=a(c.order.find(u=>u!==o.champion))),p?{c:p,v:d}:null
}

function msiInvite(){
  const e=msiBonusRegion(),t=[],r=[];
  for(const i of MSI_MAJOR){
    const c=intlTop(i+".1");
    if(!c||!c.v)return null;
    t.push(c.c),(i===e?t:r).push(c.v)
  }
  const s=intlTop(MSI_GUEST+".1");
  return s?(t.push(s.c),t.length===7&&r.length===4?{direct:t,play:r}:null):null
}

// ---------- First Stand: 8 times, 2 grupos, semifinais e final ----------
// LCK 2, LPL 2, CBLOL 1, LEC 1, LCS 1, LCP 1. Times da mesma regiao ficam em grupos diferentes.
function fstBuild(seed,start){
  const kr=intlTop("KR.1"),cn=intlTop("CN.1"),others=["BR.1","EUW.1","NA.1","VN.1"].map(intlTop);
  if(!kr||!kr.v||!cn||!cn.v||others.some(x=>!x))return null;
  const f=LG_FORMATS.FST,s={id:FST_ID,nm:"First Stand",region:"FST",tier:1,intl:!0,rules:{playoff:{spots:f.seeds,format:"FST"}},teams:[],groups:null,grp:Object.create(null),sched:[],next:0,rs:seed>>>0,stand:Object.create(null),phase:"playoffs",poBase:start,order:null,result:null,po:null};
  const o=others.map(x=>x.c);
  for(let i=o.length-1;i>0;i--){const j=Math.floor(lgRand(s)*(i+1)),x=o[i];o[i]=o[j],o[j]=x}
  // jogos de abertura: 1x2 e 3x4 (grupo A), 5x6 e 7x8 (grupo B)
  s.teams=[kr.c,o[0],cn.v,o[1],cn.c,o[2],kr.v,o[3]];
  s.teams.forEach(t=>{s.stand[t.id]={v:0,d:0}});
  const g=Object.create(null);
  return f.games.forEach(x=>{g[x.k]={k:x.k,n:x.n,d:x.d,bo:x.bo,el:!!x.el,a:null,b:null,sa:0,sb:0,win:null,lose:null}}),s.po={fmt:"FST",seeds:s.teams.slice(),g:g,slot:null},lgPoFill(s),s
}

function fstBegin(n,e,t){
  const r=ssFirstDay(n,e,t.after),i=fstBuild(ssSeed(e,n),r);
  CAR.date=r-SS_LEAD_DAYS*_DAY,carCalTo(CAR.date),i&&(CAR.leagues[FST_ID]=i,CAR.order.indexOf(FST_ID)<0&&CAR.order.push(FST_ID),CAR.view=FST_ID,CAR.tab="po",CAR.ph=i.phase,typeof _seeLg<"u"&&(_seeLg=""),typeof _panX<"u"&&(_panX=0)),typeof fnSync=="function"&&fnSync()
}

function fstEnd(){
  const n=CAR.leagues&&hasOwn(CAR.leagues,FST_ID)?CAR.leagues[FST_ID]:null;
  if(!n)return;
  lgAdvance(1/0,null,FST_ID);
  const e=lgResult(n),t=Object.create(null);
  t[FST_ID]={champion:e?e.champion:"",runnerUp:e?e.runnerUp:"",third:"",order:[]},Array.isArray(CAR.hist)||(CAR.hist=[]),CAR.hist.push({year:CAR.year,stage:ssStage().id,res:t})
}
// ----------------------------------------------------------------------

// ---------- Offseason: Copa CBLOL, Copa das Americas e Mundial Tier 2 ----------
const CPB_ID="CPB.1",CPA_ID="CPA.1",T2W_ID="T2W.1";
function cupBuild(id,nm,fmt,teams,seed,start){
  const f=LG_FORMATS[fmt];
  if(teams.length!==f.seeds||teams.some(t=>!t))return null;
  const s={id:id,nm:nm,region:id.slice(0,3),tier:1,intl:!0,rules:{playoff:{spots:f.seeds,format:fmt}},teams:teams,groups:null,grp:Object.create(null),sched:[],next:0,rs:seed>>>0,stand:Object.create(null),phase:"playoffs",poBase:start,order:null,result:null,po:null},g=Object.create(null);
  teams.forEach(t=>{s.stand[t.id]={v:0,d:0}});
  f.games.forEach(x=>{g[x.k]={k:x.k,n:x.n,d:x.d,bo:x.bo,el:!!x.el,a:null,b:null,sa:0,sb:0,win:null,lose:null}});
  return s.po={fmt:fmt,seeds:teams.slice(),g:g,slot:null},lgPoFill(s),s
}
// classificacao da ultima fase regular de uma liga
function cupOrder(id){
  const l=hasOwn(CAR.leagues,id)?CAR.leagues[id]:null;
  return l&&l.order?l.order.map(x=>l.teams.find(t=>t.id===x)).filter(Boolean):[]
}
function cupShow(id,league){
  CAR.leagues[id]=league,CAR.order.indexOf(id)<0&&CAR.order.push(id),CAR.view=id,CAR.tab="po",CAR.ph=league.phase,typeof _seeLg<"u"&&(_seeLg=""),typeof _panX<"u"&&(_panX=0)
}
function cupTeams(n){
  if(n==="CPB")return cupOrder("BR.1").slice(-6).concat(cupOrder("BR.2"));
  const br=intlTop("BR.1"),na=intlTop("NA.1");
  return br&&na?[br.c,na.c,br.v,na.v]:[]
}
function cupBegin(n,e,t){
  const r=ssFirstDay(n,e,t.after),c=n.id==="CPB",id=c?CPB_ID:CPA_ID;
  const i=cupBuild(id,c?"Copa CBLOL":"Copa das Americas",c?"CUP16":"AME4",cupTeams(n.id),ssSeed(e,n),r);
  CAR.date=r-SS_LEAD_DAYS*_DAY,carCalTo(CAR.date),i&&cupShow(id,i),typeof fnSync=="function"&&fnSync()
}
function cupFinish(id){
  const n=CAR.leagues&&hasOwn(CAR.leagues,id)?CAR.leagues[id]:null;
  return n?(lgAdvance(1/0,null,id),lgResult(n)):null
}
function cupEnd(){
  const n=ssStage().id,id=n==="CPB"?CPB_ID:CPA_ID,e=cupFinish(id);
  if(!e)return;
  const t=Object.create(null);
  t[id]={champion:e.champion,runnerUp:e.runnerUp,third:"",order:[]},Array.isArray(CAR.hist)||(CAR.hist=[]),CAR.hist.push({year:CAR.year,stage:n,res:t})
}
// Mundial Tier 2: campeao e vice de BR, NA, EUW e KR, formato do First Stand, junto com o Worlds
function t2wBegin(e,start){
  const l=["BR.2","NA.2","EUW.2","KR.2"].map(intlTop);
  if(l.some(x=>!x||!x.v))return;
  const br=l[0],na=l[1],eu=l[2],kr=l[3];
  const i=cupBuild(T2W_ID,"Mundial Tier 2","FST",[br.c,eu.v,na.c,kr.v,eu.c,br.v,kr.c,na.v],(CAR.seed^_lgHash(e+"|T2W"))>>>0,start);
  if(!i)return;
  const view=CAR.view,tab=CAR.tab,ph=CAR.ph;
  cupShow(T2W_ID,i);
  CAR.me&&i.teams.indexOf(CAR.me)>=0||(CAR.view=view,CAR.tab=tab,CAR.ph=ph)
}
// ----------------------------------------------------------------------

function msiBuild(n,e,t){
  const r=LG_FORMATS.MSI,s={id:MSI_ID,nm:"MSI",region:"MSI",tier:1,intl:!0,rules:{playoff:{spots:r.seeds,format:"MSI"}},teams:[],groups:null,grp:Object.create(null),sched:[],next:0,rs:n>>>0,stand:Object.create(null),phase:"playoffs",poBase:e,order:null,result:null,po:null},i=t.play.slice();
  for(let o=i.length-1;o>0;o--){const a=Math.floor(lgRand(s)*(o+1)),p=i[o];i[o]=i[a],i[a]=p}
  s.teams=i.concat(t.direct),s.teams.forEach(o=>{s.stand[o.id]={v:0,d:0}});
  const c=Object.create(null);
  return r.games.forEach(o=>{c[o.k]={k:o.k,n:o.n,d:o.d,bo:o.bo,el:!!o.el,a:null,b:null,sa:0,sb:0,win:null,lose:null}}),s.po={fmt:"MSI",seeds:s.teams.slice(),g:c,slot:null},lgPoFill(s),s
}

function msiDraw(n){
  const e=n.po,t=n.teams.slice(4).concat([e.g.PF.win]),r=t.slice().sort((l,f)=>lgPower(f)-lgPower(l)||(l.id<f.id?-1:1)),s=[0,1,2,3].map(l=>[r[l*2],r[l*2+1]]),i=l=>{const f=Object.create(null);let R=0;return l.forEach(h=>{f[h.region]&&R++,f[h.region]=1}),R};
  let c=[],o=99;
  for(let l=0;l<16;l++){const f=s.map((g,A)=>g[l>>A&1]),R=s.map((g,A)=>g[1-(l>>A&1)]),h=i(f)+i(R);h<o&&(o=h,c=[]),h===o&&c.push({top:f,bot:R})}
  const a=c[Math.floor(lgRand(n)*c.length)],p=l=>[[l[0],l[3]],[l[1],l[2]]],d=p(a.top),u=p(a.bot);
  lgRand(n)<.5&&d.reverse(),lgRand(n)<.5&&u.reverse(),e.slot=[].concat(d[0],d[1],u[0],u[1])
}

function msiAfter(n,e){n&&n.id===MSI_ID&&e.k==="PF"&&e.win&&n.po&&!n.po.slot&&msiDraw(n)}

const intlLg=()=>{const n=typeof ssStage=="function"?ssStage():null;if(n&&n.id==="WORLDS"&&CAR.me&&CAR.leagues&&hasOwn(CAR.leagues,"T2W.1")&&lgPoIn(CAR.leagues["T2W.1"],CAR.me))return CAR.leagues["T2W.1"];return n&&hasOwn(INTL_ID,n.id)&&CAR.leagues&&hasOwn(CAR.leagues,INTL_ID[n.id])?CAR.leagues[INTL_ID[n.id]]:null};
function intlBegin(n,e,t){if(n.id==="WORLDS"){const x=worldsBegin(n,e,t);return t2wBegin(e,ssFirstDay(n,e,t.after)),x}return n.id==="CPB"||n.id==="CPA"?cupBegin(n,e,t):n.id==="FST"?fstBegin(n,e,t):msiBegin(n,e,t)}
function intlEnd(){const n=ssStage().id;return n==="WORLDS"?(cupFinish(T2W_ID),worldsEnd()):n==="CPB"||n==="CPA"?cupEnd():n==="FST"?fstEnd():msiEnd()}
const intlTick=n=>n.id===WOR_ID?wrTick(n):!1;
function intlNext(n,e){const t=lgPoNext(n,e);if(!n||!n.intl||!n.sched)return t;const r=n.sched.find(s=>!s.w&&(s.home===e||s.away===e));return r?t?r.ms<=t.ms?r:t:r:t}
const intlGames=(n,e)=>lgPoGames(n,e).concat(n&&n.sched?n.sched.filter(t=>t.home===e||t.away===e):[]).sort((t,r)=>t.ms-r.ms);

function msiBegin(n,e,t){
  const r=ssFirstDay(n,e,t.after),s=msiInvite();
  if(CAR.date=r-SS_LEAD_DAYS*_DAY,carCalTo(CAR.date),s){const i=msiBuild(ssSeed(e,n),r,s);CAR.leagues[MSI_ID]=i,CAR.order.indexOf(MSI_ID)<0&&CAR.order.push(MSI_ID),CAR.view=MSI_ID,CAR.tab="po",CAR.ph=i.phase,typeof _seeLg<"u"&&(_seeLg=""),typeof _panX<"u"&&(_panX=0)}
  typeof fnSync=="function"&&fnSync()
}

function msiEnd(){
  const n=msiLg();
  if(!n)return;
  lgAdvance(1/0,null,MSI_ID);
  const e=lgResult(n),t=Object.create(null);
  t[MSI_ID]={champion:e?e.champion:"",runnerUp:e?e.runnerUp:"",third:e?e.third:"",order:[]},Array.isArray(CAR.hist)||(CAR.hist=[]),typeof achSnap=="function"&&achSnap(t),CAR.hist.push({year:CAR.year,stage:ssStage().id,res:t}),typeof prPayIntl=="function"&&prPayIntl(n,MSI_ID),typeof repIntl=="function"&&repIntl(n,MSI_ID)
}