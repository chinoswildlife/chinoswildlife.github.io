/* ЧИНОС. Амьтан бүрийн жинхэнэ зураг, биеийн хэмжээ, үр төл, тоо толгой. Эх сурвалжийг 2026-12-29-нд шалгасан.
   Текст бүр [монгол, англи] хосоор бичигдсэн. Зургууд нь чөлөөт лицензтэй, зохиогчийг нь зураг тус бүрийн доор бичсэн. */
(function(){
"use strict";
const T="https://thumb.wikimedia.org/wikipedia/commons/thumb/",C="https://commons.wikimedia.org/wiki/File:";
/* wiki(хавтас, файлын нэр, өргөн, өндөр, зохиогч, лиценз, тайлбар) */
const wiki=(dir,file,h,by,lic,mn,en)=>{const e=encodeURIComponent(file).replace(/[()]/g,c=>c==="("?"%28":"%29");return {src:T+dir+"/"+e+"/960px-"+e,page:C+e,w:960,h,by,lic,mn,en}};
const inat=(id,ext,obs,w,h,by,lic,mn,en)=>({src:`https://inaturalist-open-data.s3.amazonaws.com/photos/${id}/large.${ext}`,page:"https://www.inaturalist.org/observations/"+obs,w,h,by,lic,mn,en});
const INFO={
mazalai:{
 photos:[
  wiki("f/fa","Ursus_arctos_gobiensis.jpg",720,"Hunter J. Causey","CC BY-SA 1.0","Мазаалай, хүний хажууд хэвтэж байгаа нь","A Gobi bear lying next to a person"),
  wiki("5/56","Brown_Bear_Mother_with_Spring_Cubs,_Katmai_National_Park.jpg",540,"Christoph Strässler","CC BY-SA 2.0","Хүрэн баавгай бамбаруушнуудтайгаа, Аляск. Мазаалайн төрөл боловч мазаалай биш","A brown bear with cubs in Alaska. A relative of the Gobi bear, not a Gobi bear")],
 size:["Хүрэн баавгайн биеийн урт 1–2.8 м. Мазаалай бусад хүрэн баавгайгаас жижиг","Brown bears are 1–2.8 m long. The Gobi bear is smaller than other brown bears"],
 young:["Хүрэн баавгай ихэвчлэн 2–3 бамбарууш төрүүлдэг. Төрөхдөө ердөө 340–680 г жинтэй","Brown bears usually have 2–3 cubs. Newborns weigh only 340–680 g"],
 count:["Дэлхийд 50 орчим, бүгд Монголд (2026 оны тооцоо)","About 50 in the world, all in Mongolia (2026 estimate)"],
 src:[["Олон улсын баавгай судлалын хурал, 2026","https://conference.bearbiology.org/workshops/os01-movement-dynamics-and-habitat-suitability-of-the-gobi-bear-ursus-arctos-gobiensis-in-mongolia/","International bear conference, 2026"],["Animal Diversity Web, Мичиганы их сургууль","https://animaldiversity.org/accounts/Ursus_arctos/","Animal Diversity Web, University of Michigan"]]},
hulan:{
 photos:[
  wiki("2/24","3_khulan_am_Wasser_Abend.jpg",634,"Petra Kaczensky","CC BY-SA 3.0","Гурван хулан усны дэргэд","Three khulan near water"),
  wiki("b/b3","Shanghai_Zoo_-_Mongolian_wild_ass.jpg",720,"Peter Potrowl","CC BY 3.0","Монгол хулан, Шанхайн амьтны хүрээлэн","A Mongolian khulan at Shanghai Zoo"),
  wiki("a/ad","Best_friends_(5220593675).jpg",676,"jinterwas","CC BY 2.0","Хоёр хулан бие биедээ наалдсан нь, Роттердамын амьтны хүрээлэн","Two wild asses cuddling at Rotterdam Zoo")],
 size:["2–2.4 м","2–2.4 m"],height:["Мөрөөрөө 1–1.4 м","1–1.4 m at the shoulder"],weight:["200–260 кг","200–260 kg"],
 young:["11–12 сар хээл тээж, ганц унага гаргадаг","Pregnancy lasts 11–12 months, with a single foal"],
 count:["Монголын говьд 91 000 орчим. Энэ нь дэлхийн хулангийн 84 хувиас илүү","About 91,000 in Mongolia's Gobi, over 84% of all khulan in the world"],
 src:[["Oryx сэтгүүл, Кембрижийн их сургууль","https://www.cambridge.org/core/product/D3159E2BF7BE82A685312BF4E0A93C69/core-reader","Oryx journal, Cambridge"],["Animal Diversity Web, Мичиганы их сургууль","https://animaldiversity.org/accounts/Equus_hemionus/","Animal Diversity Web, University of Michigan"]]},
havtgai:{
 photos:[
  inat("350434061","jpeg",198783744,1024,683,"iNaturalist","CC0","Хавтгайн сүрэг, Говь-Алтай аймгийн Эрдэнэ сум. Хүнээс зугтдаг тул холоос л авч чаддаг","Wild camels in Erdene, Govi-Altai. They flee from people, so photos are taken from far away"),
  inat("706924721","jpg",386112908,973,1024,"Tom Field","CC BY","Говьд яваа хавтгай, Баянхонгор аймгийн Баян-Өндөр сум","Wild camels in the Gobi, Bayan-Undur, Bayankhongor"),
  wiki("5/59","Stuffed_Wild_Camel.jpg",720,"Lord Mountbatten","CC BY-SA 3.0","Хавтгайн чихмэл, Өмнөговь аймгийн музей","A stuffed wild camel in a South Gobi museum")],
 size:["3.2–3.5 м","3.2–3.5 m"],height:["Мөрөөрөө 1.6–1.8 м","1.6–1.8 m at the shoulder"],weight:["450–500 кг","450–500 kg"],
 young:["12–14 сар хээл тээж, ихэвчлэн ганц ботго гаргадаг","Pregnancy lasts 12–14 months, usually with a single calf"],
 count:["Монголд 450 орчим, Хятадад 600 орчим. Нийтдээ мянга орчим","About 450 in Mongolia and 600 in China, around a thousand in all"],
 note:["Хэмжээ, үр төлийн тоо нь хоёр бөхт тэмээний ерөнхий мэдээлэл","Size and calf data are for two-humped camels in general"],
 src:[["Лондонгийн амьтан судлалын нийгэмлэг (ZSL)","https://www.zsl.org/what-we-do/projects/conservation-of-mongolias-wild-camels","Zoological Society of London (ZSL)"],["Сан Диегогийн амьтны хүрээлэн","https://ielc.libguides.com/sdzg/factsheets/extantcamels/summary","San Diego Zoo"],["Animal Diversity Web","https://animaldiversity.org/accounts/camelus_bactrianus/"]]},
bokhon:{
 photos:[
  wiki("7/77","Saiga_tatarica_ssp._mongolica.jpg",720,"Paulette E Struckman","CC BY 4.0","Монгол бөхөн ойроос","A Mongolian saiga up close"),
  inat("725865701","jpg",395848334,1024,683,"Graham Whittaker","CC BY","Монгол бөхөн нутагтаа, Ховд аймгийн Чандмань сум","Mongolian saiga at home in Chandmani, Khovd"),
  wiki("5/57","Saiga_antelope_at_the_Stepnoi_Sanctuary.jpg",814,"Andrey Giljov","CC BY-SA 4.0","Эвэртэй эр бөхөн, Оросын Астрахань муж. Монгол бөхөнгийн ойрын төрөл","A horned male saiga in Astrakhan, Russia. A close relative of the Mongolian saiga")],
 size:["1–1.5 м","1–1.5 m"],height:["Мөрөөрөө 60–80 см","60–80 cm at the shoulder"],weight:["30–45 кг","30–45 kg"],
 young:["5 сар орчим хээл тээнэ. Гурван эх тутмын хоёр нь ихэр янзага гаргадаг","Pregnancy lasts about 5 months. Two out of three mothers have twins"],
 count:["Монголд 23 215 (2024 оны тооллого)","23,215 in Mongolia (2024 count)"],
 src:[["Бөхөн хамгаалах холбоо, 2025","https://saiga-conservation.org/2025/01/23/mongolian-saiga-population-reaches-23215/","Saiga Conservation Alliance, 2025"],["Сан Диегогийн амьтны хүрээлэн","https://animals.sandiegozoo.org/node/490","San Diego Zoo"],["Animal Diversity Web, Мичиганы их сургууль","https://animaldiversity.org/accounts/Saiga_tatarica/","Animal Diversity Web, University of Michigan"]]},
irves:{
 photos:[
  wiki("3/3c","Snow_leopard_(Panthera_uncia).JPG",720,"Ksuryawanshi","CC BY-SA 4.0","Агуйнаас шагайж буй зэрлэг ирвэс, Энэтхэгийн Спити хөндий","A wild snow leopard peeking out of a cave, Spiti Valley, India"),
  wiki("c/cc","Snow_leopard_in_Afghanistan.jpg",699,"USAID Afghanistan","Public domain","Зэрлэг ирвэс, Афганистаны Вахан","A wild snow leopard in Wakhan, Afghanistan"),
  wiki("1/1c","Snow_leopard_cub_(9654242595).jpg",640,"zoofanatic","CC BY 2.0","Ирвэсийн зулзага, Крефельдийн амьтны хүрээлэн","A snow leopard cub at Krefeld Zoo")],
 size:["1–1.3 м, сүүл нь 80–100 см","1–1.3 m, with a tail of 80–100 cm"],weight:["Ихэвчлэн 35–45 кг","Usually 35–45 kg"],
 young:["90–105 хоног хээл тээж, ихэвчлэн 2–3 зулзага гаргадаг. Зулзага долоо хоног орчмын дараа нүдээ нээдэг","Pregnancy lasts 90–105 days, usually with 2–3 cubs. Cubs open their eyes at about one week"],
 count:["Монголд 953 орчим (2021 онд гарсан улсын тооллого)","About 953 in Mongolia (national survey, 2021)"],
 src:[["WWF, Монголын ирвэсийн тооллого","https://www.worldwildlife.org/publications/nationwide-snow-leopard-population-assessment-of-mongolia/","WWF, Mongolia snow leopard survey"],["Animal Diversity Web, Мичиганы их сургууль","https://animaldiversity.org/accounts/Uncia_uncia/","Animal Diversity Web, University of Michigan"]]},
takhi:{
 photos:[
  wiki("1/1a","Takhi_–_Wild_horse.jpg",638,"Zazaa Mongolia","CC BY-SA 4.0","Хустайн нурууны тахь","Takhi in Hustai National Park"),
  wiki("c/cf","PrezHorseHustai.jpg",638,"Kelsey rideout","CC BY 2.5","Тахийн сүрэг, Хустай","A takhi herd in Hustai"),
  wiki("c/c8","Equus_przewalskii_mare_with_foal_in_Prague_Zoo,_2018.jpg",540,"MAKY.OREL","CC BY-SA 4.0","Унагатай гүү, Прагийн амьтны хүрээлэн","A mare with her foal at Prague Zoo")],
 size:["2.2–2.6 м","2.2–2.6 m"],height:["Мөрөөрөө 1.3–1.5 м","1.3–1.5 m at the shoulder"],weight:["250–360 кг","250–360 kg"],
 young:["11 сар орчим хээл тээж, 30 кг орчим жинтэй ганц унага гаргадаг. Унага төрсөн өдрөө босож, давхиж чаддаг","Pregnancy lasts about 11 months, with one foal of about 30 kg. It can stand and trot on its first day"],
 count:["Монголд 1000 орчим, үүний 450 орчим нь Хустайд","About 1,000 in Mongolia, some 450 of them in Hustai"],
 src:[["Natural Habitat Adventures, 2026","https://www.nathab.com/blog/return-of-the-takhi-how-przewalskis-horses-headed-home-to-roam-mongolia"],["Сан Диегогийн амьтны хүрээлэн","https://ielc.libguides.com/sdzg/factsheets/przewalskishorse/reproduction","San Diego Zoo"],["Смитсоны үндэсний амьтны хүрээлэн","https://nationalzoo.si.edu/animals/przewalskis-horse","Smithsonian National Zoo"]]},
tul:{
 photos:[
  wiki("f/ff","Hucho_taimen.jpg",662,"タウナギ","CC0","Тул загас усан дотор, Японы Бива нуурын музей","A taimen under water at the Lake Biwa Museum, Japan"),
  wiki("6/66","Hucho_taimen_June_2007_Uur_River.jpg",288,"Ojensen","CC BY 2.5","Монголын Үүр голын тул. Судлаачид тэмдэглээд буцааж тавьсан","A taimen from the Uur River, Mongolia. Researchers tagged and released it")],
 size:["Хамгийн том нь 2 м хүрдэг","The biggest reach 2 m"],weight:["Хамгийн хүнд нь 105 кг","The heaviest was 105 kg"],
 young:["Эм загас дунджаар 22 000 түрс шахдаг. Түрснээс 28–38 хоногт жараахай гардаг. Эм тул 8–9 настайдаа анх үржинэ","A female lays about 22,000 eggs on average. They hatch in 28–38 days. Females first breed at 8–9 years old"],
 count:["Нийт тоог нь хэн ч нарийн мэддэггүй. Дэлхийд цөөрч байгаа тул эмзэг ангилалд орсон","Nobody knows the exact number. It is listed as vulnerable because it is declining"],
 src:[["FishBase","https://fishbase.se/summary/8681"],["Байгаль нуурын тулын судалгаа (USGS)","https://pubs.usgs.gov/publication/1000685","Lake Baikal taimen study (USGS)"]]},
argali:{
 photos:[
  wiki("b/be","Ovis_ammon_350434313.jpg",640,"James Eaton","CC0","Аргаль, Монгол","An argali in Mongolia"),
  wiki("d/dd","Ovis_ammon_ammon_330746068.jpg",640,"Andrew Bazdyrev","CC BY 4.0","Алтайн аргалийн сүрэг, Орос","A herd of Altai argali in Russia"),
  wiki("d/d8","Ovis_ammon_ammon_330746063.jpg",515,"Andrew Bazdyrev","CC BY 4.0","Уулын энгэрт яваа аргалийн том сүрэг, Орос","A large argali herd on a mountain slope, Russia")],
 size:["1.2–1.9 м","1.2–1.9 m"],height:["Мөрөөрөө 90–125 см","90–125 cm at the shoulder"],weight:["60–185 кг","60–185 kg"],
 young:["150–180 хоног хээл тээж, ихэвчлэн ганц хурга гаргадаг. Заримдаа ихэрлэдэг","Pregnancy lasts 150–180 days, usually with a single lamb and sometimes twins"],
 count:["Монголд 18 000 орчим (2009 оны тооллого, түүнээс хойших нэгдсэн тоог бид олоогүй)","About 18,000 in Mongolia (2009 survey, we found no newer national count)"],
 src:[["Монголын аргаль, янгирын тооллого, 2009","https://digitalcommons.unl.edu/biolmongol/180","Mongolia argali and ibex survey, 2009"],["Animal Diversity Web, Мичиганы их сургууль","https://animaldiversity.org/accounts/Ovis_ammon/","Animal Diversity Web, University of Michigan"]]},
buga:{
 photos:[
  wiki("a/a1","28_Каркаралинский_национальный_парк.jpg",833,"Marat Rysbekov","CC BY-SA 4.0","Эвэр нь ургаж буй эр буга, Казахстан","A stag with growing antlers, Kazakhstan"),
  wiki("c/ce","Altai_maral_1.jpg",640,"Dmitry A. Mottl","CC BY-SA 3.0","Алтайн буга ойроос","An Altai deer up close"),
  wiki("4/4d","Red_deer_(Cervus_elaphus)_hind_with_juvenile.jpg",640,"Charles J. Sharp","CC BY-SA 4.0","Согоо төлтэйгээ, Шотланд. Монголын бугын төрөл","A hind with her young, Scotland. A relative of Mongolia's deer")],
 size:["1.6–2.7 м","1.6–2.7 m"],height:["Мөрөөрөө 75–150 см","75–150 cm at the shoulder"],weight:["Эр 178–497 кг, согоо 171–292 кг","Males 178–497 kg, females 171–292 kg"],
 young:["8 сар орчим хээл тээж, ихэвчлэн 15–16 кг жинтэй ганц төл гаргадаг","Pregnancy lasts about 8 months, usually with a single calf of 15–16 kg"],
 count:["Монголд 10 000 орчим. 1986 онд 130 000 байсан","About 10,000 in Mongolia, down from 130,000 in 1986"],
 src:[["Global Press Journal","https://globalpressjournal.com/?p=10058986"],["Animal Diversity Web, Мичиганы их сургууль","https://animaldiversity.org/accounts/Cervus_elaphus/","Animal Diversity Web, University of Michigan"]]}
};
const L={title:["Жинхэнэ зураг","Real photos"],facts:["Хэмжээ, үр төл, тоо толгой","Size, young and numbers"],size:["Биеийн урт","Body length"],height:["Өндөр","Height"],weight:["Жин","Weight"],young:["Үр төл","Young"],count:["Хэдэн ширхэг үлдсэн бэ?","How many are there?"],by:["Зураг","Photo"],src:["Эх сурвалж","Sources"]};

/* Чамтай зэрэгцүүлэх. Биеийн уртын дээд хэмжээ, см */
const LEN={mazalai:280,hulan:244,havtgai:350,bokhon:150,irves:130,takhi:260,tul:200,argali:190,buga:270};
let kid=140;try{const v=+localStorage.getItem("chinos-height");if(v>=90&&v<=190)kid=v}catch(e){}
const isEN=()=>document.documentElement.lang==="en";
function phrase(id){
 const r=LEN[id]/kid,n=Math.round(r),e=isEN();
 if(r<0.93)return e?"Shorter than you":"Чамаас богино";
 if(r<=1.07)return e?"About as long as you are tall":"Чиний өндөртэй бараг адил урт";
 if(n>=2&&Math.abs(r-n)<=0.15)return e?`About ${n} times as long as you are tall`:`Чамаас бараг ${n} дахин урт`;
 const d=r.toFixed(1);return e?`${d} times as long as you are tall`:`Чамаас ${d} дахин урт`;
}
function compare(id){
 const a=animals.find(x=>x.id===id),e=isEN(),nm=id==="mazalai"?(e?"Brown bear":"Хүрэн баавгай"):(window.chinosT?window.chinosT(a.name):a.name);
 return `<div class="size-compare" data-id="${id}"><h4>${e?"Next to you":"Чамтай зэрэгцүүлбэл"}</h4><p class="cmp-say" aria-live="polite"></p><div class="cmp-row"><span>${esc(nm)}</span><i class="cmp-bar cmp-animal"></i><b>${LEN[id]} ${e?"cm":"см"}</b></div><div class="cmp-row"><span>${e?"You":"Чи"}</span><i class="cmp-bar cmp-kid"></i><b class="cmp-h"></b></div><label class="cmp-set"><span>${e?"How tall are you? Slide to your height":"Чи хэдэн см өндөр вэ? Гулсуулж тааруулаарай"}</span><input type="range" min="90" max="190" step="1" value="${kid}"></label><p class="info-note">${id==="mazalai"?(e?"This is the biggest brown bear. The Gobi bear is smaller.":"Энэ нь хамгийн том хүрэн баавгайн хэмжээ. Мазаалай үүнээс жижиг."):(e?"The biggest animal's body length is compared with your height.":"Хамгийн том амьтны биеийн уртыг чиний өндөртэй харьцуулсан.")}${id==="irves"?(e?" The tail is not included.":" Сүүлийг нь оруулаагүй."):""}</p></div>`;
}
function drawCompare(box){
 const id=box.dataset.id,m=Math.max(LEN[id],kid);
 box.querySelector(".cmp-say").textContent=phrase(id);
 box.querySelector(".cmp-animal").style.setProperty("--w",v100(LEN[id]/m));
 box.querySelector(".cmp-kid").style.setProperty("--w",v100(kid/m));
 box.querySelector(".cmp-h").textContent=kid+(isEN()?" cm":" см");
}
const v100=x=>(x*100).toFixed(1)+"%";

/* Англи орчуулгыг сайтын толинд нэмнэ */
if(window.chinosAddEN){const d={};const put=a=>{if(Array.isArray(a)&&a.length===2)d[a[0]]=a[1]};
 Object.values(L).forEach(put);
 Object.values(INFO).forEach(o=>{["size","height","weight","young","count","note"].forEach(k=>put(o[k]));o.photos.forEach(p=>d[p.mn]=p.en);o.src.forEach(s=>{if(s[2])d[s[0]]=s[2]})});
 Object.assign(d,{"Бидний тухай":"About us","Хөгжүүлэгч":"Developer","Үүрийнцолмон":"Uuriintsolmon","Томүжин алтернатив сургуулийн 12-р ангийн сурагч":"12th grade student at Tomujin Alternative School","Teen Khuraldai 2026 оны оролцогч":"Teen Khuraldai 2026 participant"});
 window.chinosAddEN(d);}

const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
function html(id){
 const o=INFO[id];if(!o)return "";
 const pics=o.photos.map(p=>`<figure class="real-photo"><a href="${esc(p.page)}" target="_blank" rel="noopener"><img src="${esc(p.src)}" alt="${esc(p.mn)}" width="${p.w}" height="${p.h}" loading="lazy" decoding="async"></a><figcaption><span>${esc(p.mn)}</span><small><span>${L.by[0]}</span> <a href="${esc(p.page)}" target="_blank" rel="noopener">${esc(p.by)}, ${esc(p.lic)}</a></small></figcaption></figure>`).join("");
 const rows=["size","height","weight","young","count"].filter(k=>o[k]).map(k=>`<div class="info-${k}"><dt>${L[k][0]}</dt><dd>${esc(o[k][0])}</dd></div>`).join("");
 return `<section class="real-photos"><h4>${L.title[0]}</h4><div class="real-grid">${pics}</div></section><section class="animal-info"><h4>${L.facts[0]}</h4><dl>${rows}</dl>${compare(id)}${o.note?`<p class="info-note">${esc(o.note[0])}</p>`:""}<p class="verified-src"><span>${L.src[0]}</span> ${o.src.map(s=>`<a href="${esc(s[1])}" target="_blank" rel="noopener">${esc(s[0])}</a>`).join(" ")}</p></section>`;
}
const grid=document.getElementById("animalGrid");
if(grid)grid.addEventListener("click",e=>{
 const b=e.target.closest("[data-animal]");if(!b)return;
 const body=document.getElementById("detailBody");if(!body||body.querySelector(".real-photos"))return;
 const at=body.querySelector(".detail-cols");
 if(at)at.insertAdjacentHTML("beforebegin",html(b.dataset.animal));
 const box=body.querySelector(".size-compare");
 if(box){drawCompare(box);box.querySelector("input").addEventListener("input",ev=>{kid=+ev.target.value;try{localStorage.setItem("chinos-height",kid)}catch(e){}drawCompare(box)})}
 /* Зураг ачаалагдаагүй бол хоосон хүрээ үлдээхгүй */
 body.querySelectorAll(".real-photo img").forEach(i=>i.addEventListener("error",()=>i.closest("figure").remove(),{once:true}));
 body.scrollTop=0;
});
})();
