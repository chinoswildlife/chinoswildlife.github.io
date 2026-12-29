/* ЧИНОС 2026-12 нэмэлт. Амьтны баталгаатай мэдээлэл, амьтан бүрт нэг тусламж, видео хэсэг */
(function(){
"use strict";
const CHECKED="2026 оны 12 сар";

/* Амьтан бүрийн хамгаалалтын статус, тоо, эх сурвалж (2026-12-11-нд шалгасан) */
const facts={
 mazalai:{status:"Монголын Улаан жагсаалтад устах аюул нүүрлэсэн (CR)",count:"Ердөө 50 орчим үлдсэн (2026 оны тооцоо)",src:[["Монголын Улаан жагсаалт","https://www.nationalredlist.org/node/45987"],["Олон улсын баавгай судлалын хурал, 2026","https://conference.bearbiology.org/workshops/os01-movement-dynamics-and-habitat-suitability-of-the-gobi-bear-ursus-arctos-gobiensis-in-mongolia/"],["Ecosphere сэтгүүл, 2021","https://doaj.org/article/31969ccb5d524875a54aa73bead44171"]]},
 hulan:{status:"IUCN ангиллаар ховордох дөхсөн (NT)",count:"Дэлхийн хамгийн олон хулан Монголын говьд амьдардаг",src:[["Төв Азийн хөхтөн амьтдын санаачилга (CMS)","https://cami.cms.int/es/node/29891"]]},
 havtgai:{status:"Ангилал нь эх сурвалжуудад өөр өөр байгаа тул бид зөвхөн тоог нь бичлээ",count:"Дэлхийд мянга хүрэхгүй хавтгай үлджээ",src:[["Лондонгийн амьтан судлалын нийгэмлэг (ZSL)","https://www.zsl.org/what-we-do/projects/conservation-of-mongolias-wild-camels"],["Кентийн их сургуулийн судалгаа","https://kar.kent.ac.uk/id/document/3487250"]]},
 bokhon:{status:"Монгол бөхөн ховордсон дэд зүйл",count:"2003 онд ердөө 750 байсан бол 2024 онд 23 215 болж өссөн",src:[["Бөхөн хамгаалах холбоо, 2025","https://saiga-conservation.org/2025/01/23/mongolian-saiga-population-reaches-23215/"]]},
 irves:{status:"IUCN ангиллаар эмзэг (VU)",count:"Монголд 953 орчим ирвэс амьдардаг (улсын анхны тооллого)",src:[["WWF, Монголын ирвэсийн тооллого","https://www.worldwildlife.org/news/stories/exciting-new-survey-shows-stable-snow-leopard-population-in-mongolia"],["WWF, ирвэсийн тооны шинэ тооцоо","https://www.worldwildlife.org/news/stories/snow-leopard-population-estimate-revised"]]},
 takhi:{status:"IUCN ангиллаар ховордсон (EN)",count:"1969 оноос хойш байгальд үзэгдээгүй байсан. Дахин нутагшуулснаар одоо Хустай зэрэг газар амьдарч байна",src:[["Шинжлэх ухааны нийтлэл (PMC)","https://pmc.ncbi.nlm.nih.gov/articles/PMC9686875/"],["National Geographic","https://www.nationalgeographic.com/animals/mammals/facts/przewalskis-horse"]]},
 tul:{status:"IUCN ангиллаар эмзэг (VU)",count:"Хулд загасны овгийн хамгийн том нь. Урт нь хүний өндөр буюу 1.8 метр орчим хүрдэг",src:[["National Geographic","https://www.nationalgeographic.com/animals/fish/facts/taimen"]]},
 argali:{status:"IUCN ангиллаар ховордох дөхсөн (NT)",count:"Дэлхийн хамгийн том зэрлэг хонь",src:[["Britannica нэвтэрхий толь","https://www.britannica.com/animal/argali"]]},
 buga:{status:"Монголын Улаан жагсаалтад (2006) устах аюул нүүрлэсэн (CR)",count:"1986 онд 130 000 орчим байсан бол 2004 онд 10 000 хүрэхгүй болж цөөрсөн",src:[["Монголын Улаан жагсаалт","https://www.nationalredlist.org/node/46000"],["Дэлхийн банкны блог","https://blogs.worldbank.org/en/eastasiapacific/mongolia-reaches-milestone-in-global-assessment-of-threatened-species"]]}
};

/* Амьтан бүрт нэг энгийн тусламж */
const help={
 mazalai:"Булаг шанд, баянбүрдийн усыг цэвэр байлгана.",
 hulan:"Усны дэргэд байгаа сүргийг үргээхгүй, холоос харна.",
 havtgai:"Говьд хавтгай харвал ойртохгүй, хамгаалалттай газрын дүрмийг дагана.",
 bokhon:"Бөхөнгийн сүргийг машинаар хэзээ ч хөөхгүй.",
 irves:"Хадан дунд ирвэс харвал чимээгүй байж, холоос ажиглана.",
 takhi:"Тахийг хооллохгүй, хүрэхгүй, байгаль хамгаалагчийн заасан зайнаас харна.",
 tul:"Барьсан тулаа усанд нь буцааж тавихыг томчуудад сануулна.",
 argali:"Ууланд чимээгүй алхаж, аргалийг холоос ажиглана.",
 buga:"Ойд гал түлэхгүй, бугын эвэр худалдаж авахгүй."
};

const REELS=["mazalai","hulan","havtgai","bokhon","irves","takhi","tul","argali","buga"];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

/* 1. Амьтны цонхонд баталгаатай мэдээлэл нэмэх */
const grid=document.getElementById("animalGrid");
if(grid){
 grid.addEventListener("click",e=>{
  const b=e.target.closest("[data-animal]");if(!b)return;
  const f=facts[b.dataset.animal];const body=document.getElementById("detailBody");
  if(!f||!body||body.querySelector(".verified"))return;
  const box=document.createElement("div");box.className="verified";
  box.innerHTML=`<h4>Баталгаатай мэдээлэл</h4><dl><div><dt>Хамгаалалтын байдал</dt><dd>${esc(f.status)}</dd></div><div><dt>Тоо ба түүх</dt><dd>${esc(f.count)}</dd></div></dl><p class="verified-src">Эх сурвалж ${f.src.map(s=>`<a href="${esc(s[1])}" target="_blank" rel="noopener">${esc(s[0])}</a>`).join(" ")}</p><p class="verified-date">Шалгасан огноо ${CHECKED}. Монгол Улс 2026 онд Улаан жагсаалтаа шинэчилсэн тул шинэ ангиллыг олдмогц нэмнэ.</p>`;
  const acts=body.querySelector(".detail-actions");
  if(acts)body.insertBefore(box,acts);else body.appendChild(box);
  const id=b.dataset.animal;
  if(REELS.includes(id)&&!body.querySelector(".animal-reel")){
   const v=document.createElement("div");v.className="animal-reel";
   v.innerHTML=`<h4>Бичлэг</h4><video controls playsinline preload="none" poster="assets/video/${id}.jpg" width="720" height="1280"><source src="assets/video/${id}.mp4" type="video/mp4"></video>`;
   body.insertBefore(v,box);
  }
 });
}

/* 2. Амьтан бүрт нэг тусламж */
const hg=document.getElementById("helpGrid");
if(hg&&typeof animals!=="undefined"){
 hg.innerHTML=animals.map(a=>`<div class="help-card"><img src="assets/cute-${a.id}.svg" alt="" loading="lazy" width="400" height="300"><div><strong>${esc(a.name)}</strong><p>${esc(help[a.id]||a.action)}</p></div></div>`).join("");
}

/* 3. Видео. data-youtube дээр холбоос байвал товч дарахад YouTube тоглуулагч ачаална */
function ytId(u){
 if(!u)return "";u=u.trim();
 if(/^[\w-]{11}$/.test(u))return u;
 const m=u.match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/))([\w-]{11})/);
 return m?m[1]:"";
}
function renderVideo(){
 const sec=document.getElementById("video"),frame=document.getElementById("videoFrame");
 if(!sec||!frame)return;
 const id=ytId(sec.dataset.youtube);
 if(!id){renderReels(frame);return;}
 frame.innerHTML=`<button class="video-play" type="button" aria-label="ЧИНОС видеог тоглуулах"><img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt="" width="480" height="360"><span class="video-play-btn" aria-hidden="true">▶</span><span class="video-play-text">Видеог тоглуулах</span></button><p class="video-note">Видео YouTube дээрээс тоглоно.</p>`;
 frame.querySelector(".video-play").addEventListener("click",()=>{
  frame.innerHTML=`<div class="video-embed"><iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0" title="ЧИНОС. Есөн амьтан, гурван минутын аялал" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen loading="lazy"></iframe></div>`;
 },{once:true});
}

/* 4. Амьтан бүрийн богино бичлэг. Сайтын танилцуулгаар эхэлнэ */
function renderReels(frame){
 const list=[["site","ЧИНОС"]].concat(REELS.map(id=>[id,(typeof animals!=="undefined"&&(animals.find(a=>a.id===id)||{}).name)||id]));
 frame.classList.add("reels");
 frame.innerHTML=`<div class="reel-stage"><video id="reelPlayer" controls playsinline preload="none" poster="assets/video/site.jpg" width="720" height="1280"><source src="assets/video/site.mp4" type="video/mp4"></video></div><div class="reel-list" role="list">${list.map(([id,name],i)=>`<button type="button" class="reel-chip${i===0?" on":""}" data-reel="${id}" aria-pressed="${i===0}"><img src="assets/video/${id}.jpg" alt="" loading="lazy" width="540" height="960"><span>${esc(name)}</span></button>`).join("")}</div>`;
 const player=frame.querySelector("#reelPlayer");
 frame.querySelector(".reel-list").addEventListener("click",e=>{
  const c=e.target.closest("[data-reel]");if(!c)return;
  frame.querySelectorAll(".reel-chip").forEach(x=>{x.classList.toggle("on",x===c);x.setAttribute("aria-pressed",String(x===c))});
  const id=c.dataset.reel;
  player.pause();player.poster=`assets/video/${id}.jpg`;
  const src=player.querySelector("source");if(src){src.src=`assets/video/${id}.mp4`;}else{player.src=`assets/video/${id}.mp4`;}
  player.load();player.play().catch(()=>{});
 });
}
window.chinosRenderVideo=renderVideo;
renderVideo();
})();
