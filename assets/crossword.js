/* ЧИНОС. Есөн амьтны үгийн сүлжээ. Таавраар нь амьтныг таньж, нэрийг нь бичнэ */
(function(){
"use strict";
const LAY={"mn":{"h":9,"w":10,"words":[["mazalai","МАЗААЛАЙ",6,0,"a"],["argali","АРГАЛЬ",3,3,"d"],["havtgai","ХАВТГАЙ",0,7,"d"],["bokhon","БӨХӨН",0,5,"a"],["takhi","ТАХЬ",5,1,"d"],["irves","ИРВЭС",2,5,"a"],["buga","БУГА",4,5,"a"],["hulan","ХУЛАН",3,0,"a"],["tul","ТУЛ",1,2,"d"]]},"en":{"h":10,"w":9,"words":[["hulan","KHULAN",3,3,"a"],["irves","LEOPARD",3,6,"d"],["takhi","TAKHI",0,4,"d"],["argali","ARGALI",7,3,"a"],["bokhon","SAIGA",5,8,"d"],["havtgai","CAMEL",1,3,"a"],["mazalai","BEAR",5,3,"d"],["buga","DEER",8,0,"a"],["tul","TAIMEN",4,1,"d"]]}};
/* [монгол таавар, англи таавар] */
const CLUE={
mazalai:["Говьд амьдардаг баавгай. Дэлхийд 50 орчим л үлдсэн.","A Gobi animal with a thick brown coat. Only about 50 are left."],
hulan:["Урт чихтэй зэрлэг адуутан. Хуурай сайранд ус ухаж гаргадаг.","A long-eared wild relative of the horse. It digs for water in dry riverbeds."],
havtgai:["Хоёр жижиг шовх бөхтэй. Гэрийн тэмээнээс өөр зүйл.","It has two small pointed humps and lives wild in the Gobi."],
bokhon:["Том унжуу хамраараа тоос шүүдэг талын амьтан.","A steppe antelope whose big droopy nose filters dust."],
irves:["Урт өтгөн сүүлтэй, цагариг толботой. Уулын хаданд нуугддаг.","Snow ... A big cat with a long thick tail, hiding in the mountains."],
takhi:["Богино босоо дэлтэй зэрлэг адуу. Эх нутагтаа эргэн ирсэн.","A wild horse with a short standing mane. It came back to Mongolia."],
tul:["Голын аварга загас. 2 метр хүртэл урт болдог.","A giant river fish that can reach 2 metres."],
argali:["Дэлхийн хамгийн том зэрлэг хонь. Эр нь мушгиа эвэртэй.","The biggest wild sheep in the world. Males have curling horns."],
buga:["Халиун ... Салаа эвэр нь жил бүр унаж, дахин ургадаг.","Red ... Its branching antlers fall off and grow back every year."]};
const U={t:["Амьтны үгийн сүлжээ","Animal crossword"],card:["Таавраар нь есөн амьтныг таньж, нэрийг нь нүдэнд бичээрэй. Мартсан бол зургаар нь тусламж авна.","Recognise nine animals from their clues and write their names. Stuck? Ask for a picture."],open:["Сүлжээ бөглөх","Start the crossword"],across:["Хөндлөн","Across"],down:["Босоо","Down"],pic:["Зургийг нь харах","Show the picture"],letter:["Нэг үсэг нээх","Reveal a letter"],again:["Дахин эхлэх","Start again"],del:["Арилгах","Delete"],close:["Хаах","Close"],done:["Бүх есөн амьтныг танилаа!","You recognised all nine animals!"],wrong:["Энэ үг арай биш байна. Дахин бодоорой.","Not quite. Try again."],right:["Зөв!","Correct!"],found:["Таньсан","Found"]};
const en=()=>document.documentElement.lang==="en",t=k=>U[k][en()?1:0];
const nm=id=>{const a=animals.find(x=>x.id===id).name;return window.chinosT?window.chinosT(a):a};
if(window.chinosAddEN){const d={};["t","card","open","close"].forEach(k=>d[U[k][0]]=U[k][1]);window.chinosAddEN(d)}
const cards=document.querySelector("#activities .play-layout");if(!cards)return;
const card=document.createElement("div");card.className="play-card cw-card";
card.innerHTML=`<img class="play-art" src="assets/cute-argali.svg" alt="" loading="lazy" width="400" height="300"><h3>${U.t[0]}</h3><p>${U.card[0]}</p><button id="openCross" class="btn btn-primary">${U.open[0]}</button>`;
cards.appendChild(card);
const dlg=document.createElement("dialog");dlg.className="dialog cw-dialog";dlg.id="crossDialog";dlg.setAttribute("aria-labelledby","crossTitle");
dlg.innerHTML=`<div class="dialog-head"><h2 id="crossTitle">${U.t[0]}</h2><button class="close" type="button" aria-label="${U.close[0]}">×</button></div><div class="dialog-body"><div class="cw-wrap"><div class="cw-left"><div class="cw-clue" aria-live="polite"></div><div class="cw-grid"></div><div class="cw-keys"></div></div><div class="cw-list"></div></div></div>`;
document.body.appendChild(dlg);
const $=s=>dlg.querySelector(s);
let L,words,cells,cur,pos,solved,lang;
const key=(r,c)=>r+"_"+c;
function start(){
 lang=en()?"en":"mn";L=LAY[lang];cells={};solved=new Set();
 words=L.words.map(([id,w,r,c,d])=>({id,w,r,c,d,k:[...w].map((_,i)=>key(r+(d==="d"?i:0),c+(d==="a"?i:0)))}));
 words.sort((a,b)=>a.r-b.r||a.c-b.c);let n=0;const num={};
 words.forEach(w=>{const k=w.k[0];if(!num[k])num[k]=++n;w.n=num[k];[...w.w].forEach((ch,i)=>{const q=cells[w.k[i]]||(cells[w.k[i]]={ch,v:"",lock:false,ws:[]});q.ws.push(w)})});
 const g=$(".cw-grid");g.style.setProperty("--c",L.w);let h="";
 for(let r=0;r<L.h;r++)for(let c=0;c<L.w;c++){const k=key(r,c);h+=cells[k]?`<button type="button" class="cw-cell" data-k="${k}">${num[k]?`<small>${num[k]}</small>`:""}<span></span></button>`:"<i></i>"}
 g.innerHTML=h;
 $(".cw-keys").innerHTML=[...new Set(words.flatMap(w=>[...w.w]))].sort((a,b)=>a.localeCompare(b,lang)).map(x=>`<button type="button" data-l="${x}">${x}</button>`).join("")+`<button type="button" class="cw-del" data-del="1" aria-label="${t("del")}">⌫</button>`;
 pick(words[0]);
}
function pick(w,p){cur=w;pos=p===undefined?Math.max(0,w.k.findIndex(k=>!cells[k].v)):p;draw()}
function draw(){
 dlg.querySelectorAll(".cw-cell").forEach(b=>{const k=b.dataset.k,q=cells[k];b.querySelector("span").textContent=q.v;b.classList.toggle("ok",q.lock);b.classList.toggle("in",cur.k.includes(k));b.classList.toggle("on",cur.k[pos]===k&&!q.lock);b.setAttribute("aria-label",q.v||(lang==="en"?"empty":"хоосон"))});
 const s=solved.has(cur.id),done=solved.size===words.length;
 $(".cw-clue").innerHTML=(done?`<p class="cw-done">${t("done")}</p>`:"")+`<p class="cw-q"><b>${cur.n}. ${t(cur.d==="a"?"across":"down")}, ${cur.w.length} ${lang==="en"?"letters":"үсэг"}</b><br>${CLUE[cur.id][lang==="en"?1:0]}</p><p class="cw-msg"></p>`+(s||cur.pic?`<div class="cw-pic"><img src="assets/cute-${cur.id}.svg" alt="" width="200" height="150">${s?`<strong>${t("right")} ${nm(cur.id)}</strong>`:""}</div>`:"")+`<div class="cw-help">${s?"":`<button type="button" data-h="pic">${t("pic")}</button><button type="button" data-h="letter">${t("letter")}</button>`}<button type="button" data-h="again">${t("again")}</button></div>`;
 const li=d=>`<h3>${t(d==="a"?"across":"down")}</h3><ol>${words.filter(w=>w.d===d).map(w=>`<li><button type="button" data-w="${w.id}" class="${w===cur?"on":""}${solved.has(w.id)?" ok":""}"><b>${w.n}</b><span>${solved.has(w.id)?nm(w.id):CLUE[w.id][lang==="en"?1:0]}</span></button></li>`).join("")}</ol>`;
 $(".cw-list").innerHTML=`<p class="cw-count">${t("found")} ${solved.size} / ${words.length}</p>`+li("a")+li("d");
}
function check(){
 words.forEach(w=>{if(!solved.has(w.id)&&w.k.every((k,i)=>cells[k].v===w.w[i])){solved.add(w.id);w.k.forEach(k=>cells[k].lock=true)}});
 const full=cur.k.every(k=>cells[k].v),ok=solved.has(cur.id);draw();
 if(full&&!ok)$(".cw-msg").textContent=t("wrong");
}
function next(){for(let i=1;i<=cur.k.length;i++){const p=pos+i;if(p>=cur.k.length)break;if(!cells[cur.k[p]].lock){pos=p;return}}}
function put(ch){if(solved.has(cur.id))return;let q=cells[cur.k[pos]];if(q.lock){next();q=cells[cur.k[pos]];if(q.lock)return}q.v=ch;next();check()}
function del(){if(solved.has(cur.id))return;let q=cells[cur.k[pos]];if(!q.v||q.lock){let p=pos-1;while(p>=0&&cells[cur.k[p]].lock)p--;if(p>=0)pos=p;q=cells[cur.k[pos]]}if(!q.lock)q.v="";draw()}
dlg.addEventListener("click",e=>{
 if(e.target===dlg||e.target.closest(".close")){dlg.close();return}
 const b=e.target.closest("button");if(!b)return;
 if(b.dataset.k){const q=cells[b.dataset.k];let w=q.ws.includes(cur)?cur:q.ws[0];if(q.ws.length>1&&cur.k[pos]===b.dataset.k)w=q.ws.find(x=>x!==cur);pick(w,w.k.indexOf(b.dataset.k))}
 else if(b.dataset.l)put(b.dataset.l);
 else if(b.dataset.del)del();
 else if(b.dataset.w)pick(words.find(w=>w.id===b.dataset.w));
 else if(b.dataset.h==="pic"){cur.pic=true;draw()}
 else if(b.dataset.h==="again")start();
 else if(b.dataset.h==="letter"){const i=cur.k.findIndex((k,j)=>cells[k].v!==cur.w[j]);if(i>-1){pos=i;cells[cur.k[i]].v=cur.w[i];next();check()}}
});
dlg.addEventListener("keydown",e=>{
 if(e.ctrlKey||e.metaKey||e.altKey)return;
 if(e.key==="Backspace"){e.preventDefault();del();return}
 if(["ArrowLeft","ArrowUp"].includes(e.key)){e.preventDefault();pos=Math.max(0,pos-1);draw();return}
 if(["ArrowRight","ArrowDown"].includes(e.key)){e.preventDefault();pos=Math.min(cur.k.length-1,pos+1);draw();return}
 if(e.key.length===1&&/\p{L}/u.test(e.key)){e.preventDefault();put(e.key.toUpperCase())}
});
document.getElementById("openCross").addEventListener("click",()=>{if(!words||lang!==(en()?"en":"mn"))start();dlg.showModal()});
})();
