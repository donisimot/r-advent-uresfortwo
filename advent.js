/* Engine for both sites. You shouldn't need to edit this — use settings.js. */
(function(){
"use strict";
const A=window.ADVENT||{},I=A.IMAGES||{},$=s=>document.querySelector(s);
const mode=document.body.dataset.mode,fixedPerson=document.body.dataset.person||"Clare";
const SIZES="t s t s t t b b s s s w s".split(" ");
const ORDER=[19,24,16,21,14,18,23,13,20,17,22,25,15];
let current=null,page="home",person=mode==="clare"?fixedPerson:null,welcomed=false;

/* ---------- page furniture ---------- */
const TREE_SVG=`<svg viewBox="0 0 100 130" fill="#6fbf8a" stroke="#2f5a3e" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M44 112h12v13H44z" fill="#b07a55"/><path d="M50 52L12 108Q50 120 88 108Z"/><path d="M50 28L20 74Q50 84 80 74Z"/><path d="M50 8L30 46Q50 54 70 46Z"/><path d="M50 0l3 8h8l-6 5 2 8-7-5-7 5 2-8-6-5h8z" fill="#f6c453"/><circle cx="38" cy="64" r="4" fill="#ff8fb3"/><circle cx="62" cy="88" r="4" fill="#f6c453"/><circle cx="34" cy="98" r="4" fill="#ff8fb3"/><circle cx="58" cy="46" r="3" fill="#ff8fb3"/><circle cx="52" cy="68" r="3.5" fill="#fff4f7"/></svg>`;
document.body.insertAdjacentHTML("afterbegin",`<svg width="0" height="0" style="position:absolute"><symbol id="bow" viewBox="0 0 100 100"><path d="M50 50C30 28 6 38 13 57C20 73 40 63 50 50"/><path d="M50 50C71 29 94 38 87 57C80 73 60 63 50 50"/><path d="M44 46q6-6 12 0q3 6-1 10q-6 4-11-1q-3-5 0-9z"/><path d="M48 57C42 73 35 84 28 98"/><path d="M53 57C59 73 67 84 76 96"/></symbol></svg><main id="app"></main>`);
document.body.insertAdjacentHTML("beforeend",`
<div class="welcome hide" id="welcome"><div class="phrase" id="phrase"></div><div class="enter">tap anywhere to open your calendar ✿</div></div>
<div class="scrim" id="scrim"><div class="card"><div class="n" id="cn"></div><p id="ct"></p><button id="cx">close</button></div></div>
<div class="toast" id="toast"></div>
<div id="tree"><div id="fx"></div><button id="treebtn" aria-label="shake the tree">${I.tree?`<img src="${I.tree}" alt="">`:TREE_SVG}</button><div id="pool"></div><img id="tgif" class="hide" alt=""></div>`);
if(I.background){const s=document.body.style;s.backgroundImage=`url("${I.background}")`;s.backgroundSize=I.backgroundSize||"220px";s.backgroundRepeat=I.backgroundRepeat||"repeat";s.backgroundPosition="center top"}
const app=$("#app");

/* ---------- helpers ---------- */
function today(){
  if(A.TEST_DAY)return A.TEST_DAY;
  const d=new Date(),y=A.YEAR||2026;
  if(d.getFullYear()<y||(d.getFullYear()===y&&d.getMonth()<11))return 0;
  return d.getFullYear()===y?d.getDate():99;
}
function load(p){try{return JSON.parse(localStorage.getItem("advent:"+p))||{}}catch(e){return{}}}
function save(p,s){try{localStorage.setItem("advent:"+p,JSON.stringify(s))}catch(e){}}
const linkify=t=>t.replace(/https?:\/\/[^\s)\]]+/g,u=>`<a href="${u}" target="_blank" rel="noopener">${u}</a>`);
function toast(m){const t=$("#toast");t.textContent=m;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),1800)}
/* same name + same seed = same shuffle, on both sites */
function xmur3(s){let h=1779033703^s.length;for(let i=0;i<s.length;i++){h=Math.imul(h^s.charCodeAt(i),3432918353);h=h<<13|h>>>19}return()=>{h=Math.imul(h^h>>>16,2246822507);h=Math.imul(h^h>>>13,3266489909);return(h^=h>>>16)>>>0}}
function mulberry(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function schedule(p){
  const first=A.FIRST_DOOR||1,last=A.LAST_DOOR||25,skip=A.NO_TEXT_DOORS||[];
  const free=[];for(let n=first;n<=last;n++)if(!skip.includes(n))free.push(n);
  const list=(A.ACTIVITIES||[]).filter(x=>x&&x.trim()).slice(0,free.length);
  while(list.length<free.length)list.push(null);
  const r=mulberry(xmur3((A.SEED||"advent")+":"+p.toLowerCase())());
  for(let i=list.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[list[i],list[j]]=[list[j],list[i]]}
  const out={};free.forEach((n,i)=>out[n]=list[i]);
  return out; // out[n] = the activity behind door n
}

/* ---------- views ---------- */
function doors(p){
  const td=today();
  return `<div class="grid${A.SHOW_NUMBERS===false?" nonum":""}">`+ORDER.map((n,i)=>{
    const gift=n===A.GIFT_DOOR,img=!gift&&((I.doors&&I.doors[n])||I.door);
    return `<button class="door ${SIZES[i]}${gift?" gift":""}${n>td?" locked":""}" data-n="${n}"><span class="face${img?" img":""}"${img?` style="background-image:url('${img}');background-size:${I.doorFit||"cover"}"`:""}><span class="num">${n}</span>${gift&&I.giftBow?`<img class="giftbow" src="${I.giftBow}" alt="">`:(img?"":`<svg><use href="#bow"/></svg>`)}</span></button>`;
  }).join("")+`</div>`;
}
function render(){
  if(mode==="me"&&page==="home"){
    app.innerHTML=`<div class="titlecard"><h1>advent-ures for two</h1><p class="sub">advent-ures for two</p></div>
    <div class="gifts">${(A.FRIEND_NAMES||[]).map(n=>`<button class="name" data-p="${n}"><svg viewBox="0 0 100 100"><use href="#bow"/></svg><span class="tag">${n}</span></button>`).join("")}</div>`;
    return;
  }
  app.innerHTML=`<div class="top">${mode==="me"?`<button class="back" id="bk">← names</button>`:`<span></span>`}</div>
  <div class="titlecard"><h1>${person} x ${A.YOUR_NAME||"Becca"}</h1><p class="sub">advent-ures for two</p></div><br>${doors(person)}`;
  if(mode==="clare"&&!welcomed)$("#welcome").classList.remove("hide");
}
function phrase(){
  const mk=t=>[...t].map((c,i)=>c===" "?`<span class="slot">&nbsp;</span>`:`<span class="slot"><span class="l"><i style="--i:${i}">${c}</i></span></span>`).join("");
  $("#phrase").innerHTML=`<div class="burst l"><i></i><i></i><i></i></div><div>${mk("welcome "+fixedPerson.toLowerCase())}</div><div class="burst r"><i></i><i></i><i></i></div>`;
}

/* ---------- interactions ---------- */
app.addEventListener("click",e=>{
  const b=e.target.closest("button");if(!b)return;
  if(b.classList.contains("name")){person=b.dataset.p;page="doors";render();return}
  if(b.id==="bk"){page="home";render();return}
  if(!b.classList.contains("door"))return;
  const n=+b.dataset.n;
  if(b.classList.contains("locked")){b.classList.add("shake");setTimeout(()=>b.classList.remove("shake"),400);toast(`door ${n} opens on Dec ${n} ✿`);return}
  if(b.classList.contains("unwrap")||b.classList.contains("open"))return; // already open
 const act=schedule(person)[n];
  const show=()=>{
    current=b;
    $(".card").dataset.n=n;
    const a=I.animations&&I.animations[n];
    const anim=a?(/\.(mp4|webm)$/i.test(a)?`<video class="anim" src="${a}" autoplay loop muted playsinline></video>`:`<img class="anim" src="${a}" alt="">`):"";
    $("#cn").textContent=`door ${n}`;
    $("#ct").innerHTML=anim+(act?linkify(act):(a?"":`<span class="blank">this one’s still empty… check back soon ✿</span>`));
    $("#scrim").classList.add("show");
  };
  if(b.classList.contains("gift")){b.classList.add("unwrap");setTimeout(()=>{b.classList.add("open");show()},2000)}
  else{b.classList.add("open");show()}
});
/* closing the card also closes the door (the gift door re-wraps) */
function closeCard(){$("#scrim").classList.remove("show");if(current){current.classList.remove("open","unwrap");current=null}}
$("#cx").onclick=closeCard;
$("#scrim").onclick=e=>{if(e.target.id==="scrim")closeCard()};
$("#welcome").onclick=()=>{welcomed=true;$("#welcome").classList.add("hide")};

/* gold tinsel: falls, pools under the tree, then fades away */
const GOLD=["#ead299","#f8f7f2","#e1c88e","#fff0a8","#f2cf6b"];
function tinsel(){
  if(I.tinselGif){ // your own GIF plays over the tree each tap
    const g=$("#tgif"),src=I.tinselGif,bust=src.startsWith("data:")?"":(src.includes("?")?"&":"?")+"t="+Date.now();
    g.src=src+bust;g.classList.remove("hide");
    clearTimeout(tinsel.t);tinsel.t=setTimeout(()=>g.classList.add("hide"),I.tinselGifMs||3000);
    return;
  }
  const fx=$("#fx"),pool=$("#pool"),W=$("#tree").offsetWidth,H=$("#tree").offsetHeight,calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
  for(let i=0;i<34;i++){
    const c=GOLD[i%GOLD.length],p=document.createElement(I.tinselPiece?"img":"i");
    p.className="tin";
    if(I.tinselPiece){p.src=I.tinselPiece;p.alt="";p.classList.add("tinimg")}
    else{p.style.background=`linear-gradient(90deg,${c},#fffbe0,${c})`;p.style.boxShadow=`0 0 6px ${c}`}
    const x0=14+Math.random()*(W-28),y0=12+Math.random()*(H-48),r0=Math.random()*180,r1=r0+(Math.random()-.5)*360;
    const lx=Math.max(-20,Math.min(W+8,x0+(Math.random()-.5)*70)),ly=H-10+Math.random()*9;
    p.style.left=x0+"px";p.style.top=y0+"px";p.style.transform=`rotate(${r0}deg)`;fx.appendChild(p);
    const a=p.animate([{transform:`translate(0,0) rotate(${r0}deg)`},{transform:`translate(${lx-x0}px,${ly-y0}px) rotate(${r1}deg)`}],{duration:calm?1:700+Math.random()*900,delay:calm?0:Math.random()*350,easing:"cubic-bezier(.4,0,.9,.6)",fill:"both"});
    a.onfinish=()=>{
      p.style.left=lx+"px";p.style.top=ly+"px";p.style.transform=`rotate(${r1}deg)`;a.cancel();pool.appendChild(p);
      setTimeout(()=>{p.style.transition="opacity 1.4s";p.style.opacity="0";setTimeout(()=>p.remove(),1500)},1500+Math.random()*1200);
    };
  }
}
$("#treebtn").onclick=e=>{const b=e.currentTarget;b.classList.remove("shake");void b.offsetWidth;b.classList.add("shake");tinsel()};

$("#tgif").style.width=I.tinselGifSize||"180px";
if(mode==="clare")phrase();
render();
})();
