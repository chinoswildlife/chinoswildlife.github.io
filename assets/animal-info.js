/* ЧИНОС. Амьтан бүрийн жинхэнэ зураг, биеийн хэмжээ, үр төл, тоо толгой. Эх сурвалжийг 2026-12-29-нд шалгасан.
   Текст бүр [монгол, англи] хосоор бичигдсэн. Зургууд нь чөлөөт лицензтэй, зохиогчийг нь зураг тус бүрийн доор бичсэн. */
(function(){
"use strict";
const T="https://thumb.wikimedia.org/wikipedia/commons/thumb/",C="https://commons.wikimedia.org/wiki/File:";
/* wiki(хавтас, файлын нэр, өргөн, өндөр, зохиогч, лиценз, тайлбар) */
const wiki=(dir,file,h,by,lic,mn,en)=>{const e=encodeURIComponent(file).replace(/[()]/g,c=>c==="("?"%28":"%29");return {src:T+dir+"/"+e+"/960px-"+e,page:C+e,w:960,h,by,lic,mn,en}};
const inat=(id,ext,obs,w,h,by,lic,mn,en)=>({src:`https://inaturalist-open-data.s3.amazonaws.com/photos/${id}/large.${ext}`,page:"https://www.inaturalist.org/observations/"+obs,w,h,by,lic,mn,en});
const W=t=>["Wikipedia: "+t,"https://en.wikipedia.org/wiki/"+encodeURIComponent(t.replace(/ /g,"_"))];
const INFO={
mazalai:{
 photos:[
  wiki("f/fa","Ursus_arctos_gobiensis.jpg",720,"Hunter J. Causey","CC BY-SA 1.0","Мазаалай, хүний хажууд хэвтэж байгаа нь","A Gobi bear lying next to a person"),
  wiki("5/56","Brown_Bear_Mother_with_Spring_Cubs,_Katmai_National_Park.jpg",540,"Christoph Strässler","CC BY-SA 2.0","Хүрэн баавгай бамбаруушнуудтайгаа, Аляск. Мазаалайн төрөл боловч мазаалай биш","A brown bear with cubs in Alaska. A relative of the Gobi bear, not a Gobi bear")],
 size:["Хүрэн баавгайн биеийн урт 1–2.8 м. Мазаалай бусад хүрэн баавгайгаас жижиг","Brown bears are 1–2.8 m long. The Gobi bear is smaller than other brown bears"],
 weight:["Эр 96–138 кг, эм 51–78 кг","Males 96–138 kg, females 51–78 kg"],
 young:["Хүрэн баавгай ихэвчлэн 1–3 бамбарууш төрүүлдэг. Төрөхдөө сохор, ердөө 350–510 г жинтэй","Brown bears usually have 1–3 cubs. Newborns are blind and weigh only 350–510 g"],
 count:["Дэлхийд 50 орчим, бүгд Монголд (2026 оны тооцоо)","About 50 in the world, all in Mongolia (2026 estimate)"],
 src:[["Олон улсын баавгай судлалын хурал, 2026","https://conference.bearbiology.org/workshops/os01-movement-dynamics-and-habitat-suitability-of-the-gobi-bear-ursus-arctos-gobiensis-in-mongolia/","International bear conference, 2026"],W("Gobi bear"),W("Brown bear")]},
hulan:{
 photos:[
  wiki("2/24","3_khulan_am_Wasser_Abend.jpg",634,"Petra Kaczensky","CC BY-SA 3.0","Гурван хулан усны дэргэд","Three khulan near water"),
  wiki("b/b3","Shanghai_Zoo_-_Mongolian_wild_ass.jpg",720,"Peter Potrowl","CC BY 3.0","Монгол хулан, Шанхайн амьтны хүрээлэн","A Mongolian khulan at Shanghai Zoo"),
  wiki("a/ad","Best_friends_(5220593675).jpg",676,"jinterwas","CC BY 2.0","Хоёр хулан бие биедээ наалдсан нь, Роттердамын амьтны хүрээлэн","Two wild asses cuddling at Rotterdam Zoo")],
 size:["2.1–2.5 м","2.1–2.5 m"],weight:["200–260 кг","200–260 kg"],
 young:["11 сар орчим хээл тээж унагалдаг. Унага 15–20 минутын дотор босож, хөхөө хөхдөг","Pregnancy lasts about 11 months. The foal stands and nurses within 15–20 minutes"],
 count:["Монголын говьд 91 000 орчим. Энэ нь дэлхийн хулангийн 84 хувиас илүү","About 91,000 in Mongolia's Gobi, over 84% of all khulan in the world"],
 src:[["Oryx сэтгүүл, Кембрижийн их сургууль","https://www.cambridge.org/core/product/D3159E2BF7BE82A685312BF4E0A93C69/core-reader","Oryx journal, Cambridge"],W("Onager")]},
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
  wiki("7/77","Saiga_tatarica_ssp._mongolica.jpg",720,"Paulette E Struckman","CC BY 4.0","Монгол бөхөн","A Mongolian saiga"),
  inat("725865701","jpg",395848334,1024,683,"Graham Whittaker","CC BY","Монгол бөхөн нутагтаа, Ховд аймгийн Чандмань сум","Mongolian saiga at home in Chandmani, Khovd"),
  wiki("5/57","Saiga_antelope_at_the_Stepnoi_Sanctuary.jpg",814,"Andrey Giljov","CC BY-SA 4.0","Эвэртэй эр бөхөн, Оросын Астрахань муж. Монгол бөхөнгийн ойрын төрөл","A horned male saiga in Astrakhan, Russia. A close relative of the Mongolian saiga")],
 size:["1–1.4 м","1–1.4 m"],height:["Мөрөөрөө 61–81 см","61–81 cm at the shoulder"],weight:["26–69 кг","26–69 kg"],
 young:["5 сар орчим хээл тээнэ. Гурван эх тутмын хоёр нь ихэр янзага гаргадаг","Pregnancy lasts about 5 months. Two out of three mothers have twins"],
 count:["Монголд 23 215 (2024 оны тооллого)","23,215 in Mongolia (2024 count)"],
 src:[["Бөхөн хамгаалах холбоо, 2025","https://saiga-conservation.org/2025/01/23/mongolian-saiga-population-reaches-23215/","Saiga Conservation Alliance, 2025"],["Сан Диегогийн амьтны хүрээлэн","https://animals.sandiegozoo.org/node/490","San Diego Zoo"],W("Saiga antelope")]},
irves:{
 photos:[
  wiki("3/3c","Snow_leopard_(Panthera_uncia).JPG",720,"Ksuryawanshi","CC BY-SA 4.0","Агуйнаас шагайж буй зэрлэг ирвэс, Энэтхэгийн Спити хөндий","A wild snow leopard peeking out of a cave, Spiti Valley, India"),
  wiki("2/2c","Panthera_uncia_-_Dariya.jpg",655,"Dariya","CC BY-SA 3.0","Цоохор ирвэс","A snow leopard"),
  wiki("1/1c","Snow_leopard_cub_(9654242595).jpg",640,"zoofanatic","CC BY 2.0","Ирвэсийн зулзага, Крефельдийн амьтны хүрээлэн","A snow leopard cub at Krefeld Zoo")],
 size:["75–150 см, дээр нь 80–105 см урт сүүлтэй","75–150 cm, plus a tail of 80–105 cm"],height:["Мөрөөрөө 56 см орчим","About 56 cm at the shoulder"],
 young:["90–100 хоног хээл тээж, ихэвчлэн 2–3 зулзага гаргадаг. Зулзага 7 хоногтойдоо нүдээ нээж, 5 долоо хоногтойдоо алхдаг","Pregnancy lasts 90–100 days, usually with 2–3 cubs. Cubs open their eyes at 7 days and walk at 5 weeks"],
 count:["Монголд 953 орчим (2021 онд гарсан улсын тооллого)","About 953 in Mongolia (national survey, 2021)"],
 src:[["WWF, Монголын ирвэсийн тооллого","https://www.worldwildlife.org/publications/nationwide-snow-leopard-population-assessment-of-mongolia/","WWF, Mongolia snow leopard survey"],W("Snow leopard")]},
takhi:{
 photos:[
  wiki("1/1a","Takhi_–_Wild_horse.jpg",638,"Zazaa Mongolia","CC BY-SA 4.0","Хустайн нурууны тахь","Takhi in Hustai National Park"),
  wiki("c/cf","PrezHorseHustai.jpg",638,"Kelsey rideout","CC BY 2.5","Тахийн сүрэг, Хустай","A takhi herd in Hustai"),
  wiki("c/c8","Equus_przewalskii_mare_with_foal_in_Prague_Zoo,_2018.jpg",540,"MAKY.OREL","CC BY-SA 4.0","Унагатай гүү, Прагийн амьтны хүрээлэн","A mare with her foal at Prague Zoo")],
 size:["2.1 м орчим","About 2.1 m"],height:["Мөрөөрөө 122–142 см","122–142 cm at the shoulder"],weight:["300 кг орчим","About 300 kg"],
 young:["11–12 сар хээл тээж унагалдаг. Унага төрснөөсөө хойш нэг цаг орчмын дараа босдог","Pregnancy lasts 11–12 months. The foal can stand about an hour after birth"],
 count:["Монголд 1000 орчим, үүний 450 орчим нь Хустайд","About 1,000 in Mongolia, some 450 of them in Hustai"],
 src:[["Natural Habitat Adventures, 2026","https://www.nathab.com/blog/return-of-the-takhi-how-przewalskis-horses-headed-home-to-roam-mongolia"],W("Przewalski's horse")]},
tul:{
 photos:[
  wiki("f/ff","Hucho_taimen.jpg",662,"タウナギ","CC0","Тул загас усан дотор, Японы Бива нуурын музей","A taimen under water at the Lake Biwa Museum, Japan"),
  wiki("6/66","Hucho_taimen_June_2007_Uur_River.jpg",288,"Ojensen","CC BY 2.5","Монголын Үүр голын тул. Судлаачид тэмдэглээд буцааж тавьсан","A taimen from the Uur River, Mongolia. Researchers tagged and released it")],
 size:["Ихэвчлэн 70–120 см. Хамгийн том нь 2 м хүрдэг","Usually 70–120 cm. The biggest reach 2 m"],weight:["Ихэвчлэн 15–30 кг. Хамгийн том нь 105 кг","Usually 15–30 kg. The heaviest was 105 kg"],
 young:["Эм загас дунджаар 22 000 түрс шахдаг. Түрснээс 28–38 хоногт жараахай гардаг. Эм тул 8–9 настайдаа анх үржинэ","A female lays about 22,000 eggs on average. They hatch in 28–38 days. Females first breed at 8–9 years old"],
 count:["Нийт тоог нь хэн ч нарийн мэддэггүй. Дэлхийд цөөрч байгаа тул эмзэг ангилалд орсон","Nobody knows the exact number. It is listed as vulnerable because it is declining"],
 src:[["FishBase","https://fishbase.se/summary/8681"],["Байгаль нуурын тулын судалгаа (USGS)","https://pubs.usgs.gov/publication/1000685","Lake Baikal taimen study (USGS)"],W("Hucho taimen")]},
argali:{
 photos:[
  wiki("b/be","Ovis_ammon_350434313.jpg",640,"James Eaton","CC0","Аргаль, Монгол","An argali in Mongolia"),
  wiki("d/dd","Ovis_ammon_ammon_330746068.jpg",640,"Andrew Bazdyrev","CC BY 4.0","Алтайн аргалийн сүрэг, Орос","A herd of Altai argali in Russia"),
  wiki("d/d8","Ovis_ammon_ammon_330746063.jpg",515,"Andrew Bazdyrev","CC BY 4.0","Уулын энгэрт яваа аргалийн том сүрэг, Орос","A large argali herd on a mountain slope, Russia")],
 size:["1.36–2 м","1.36–2 m"],height:["Мөрөөрөө 85–135 см","85–135 cm at the shoulder"],weight:["Эр 97–328 кг, эм 43–100 кг","Males 97–328 kg, females 43–100 kg"],
 young:["165 хоног орчим хээл тээж, ихэвчлэн ганц хурга гаргадаг. Хурга 2.7–4.6 кг жинтэй төрдөг","Pregnancy lasts about 165 days, usually with a single lamb weighing 2.7–4.6 kg"],
 count:["Монголд 18 000 орчим (2009 оны тооллого, түүнээс хойших нэгдсэн тоог бид олоогүй)","About 18,000 in Mongolia (2009 survey, we found no newer national count)"],
 src:[["Монголын аргаль, янгирын тооллого, 2009","https://digitalcommons.unl.edu/biolmongol/180","Mongolia argali and ibex survey, 2009"],W("Argali")]},
buga:{
 photos:[
  wiki("a/a1","28_Каркаралинский_национальный_парк.jpg",833,"Marat Rysbekov","CC BY-SA 4.0","Эвэр нь ургаж буй эр буга, Казахстан","A stag with growing antlers, Kazakhstan"),
  wiki("c/ce","Altai_maral_1.jpg",640,"Dmitry A. Mottl","CC BY-SA 3.0","Алтайн буга ойроос","An Altai deer up close"),
  wiki("4/4d","Red_deer_(Cervus_elaphus)_hind_with_juvenile.jpg",640,"Charles J. Sharp","CC BY-SA 4.0","Согоо төлтэйгээ, Шотланд. Монголын бугын төрөл","A hind with her young, Scotland. A relative of Mongolia's deer")],
 size:["Эр 1.75–2.5 м, согоо 1.6–2.1 м","Males 1.75–2.5 m, females 1.6–2.1 m"],height:["Алтайн эр буга мөрөөрөө 155 см хүрдэг","Altai stags reach 155 cm at the shoulder"],weight:["Алтайн эр буга 300 кг хүрдэг","Altai stags reach 300 kg"],
 young:["8 сар орчим хээл тээдэг. Алтайн бугын төл 11–22 кг жинтэй төрдөг","Pregnancy lasts about 8 months. Altai deer calves weigh 11–22 kg at birth"],
 count:["Монголд 10 000 орчим. 1986 онд 130 000 байсан","About 10,000 in Mongolia, down from 130,000 in 1986"],
 src:[["Global Press Journal","https://globalpressjournal.com/?p=10058986"],W("Red deer"),W("Altai wapiti")]}
};
const L={title:["Жинхэнэ зураг","Real photos"],facts:["Хэмжээ, үр төл, тоо толгой","Size, young and numbers"],size:["Биеийн урт","Body length"],height:["Өндөр","Height"],weight:["Жин","Weight"],young:["Үр төл","Young"],count:["Хэдэн ширхэг үлдсэн бэ?","How many are there?"],by:["Зураг","Photo"],src:["Эх сурвалж","Sources"]};

/* Англи орчуулгыг сайтын толинд нэмнэ */
if(window.chinosAddEN){const d={};const put=a=>{if(Array.isArray(a)&&a.length===2)d[a[0]]=a[1]};
 Object.values(L).forEach(put);
 Object.values(INFO).forEach(o=>{["size","height","weight","young","count","note"].forEach(k=>put(o[k]));o.photos.forEach(p=>d[p.mn]=p.en);o.src.forEach(s=>{if(s[2])d[s[0]]=s[2]})});
 window.chinosAddEN(d);}

const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
function html(id){
 const o=INFO[id];if(!o)return "";
 const pics=o.photos.map(p=>`<figure class="real-photo"><a href="${esc(p.page)}" target="_blank" rel="noopener"><img src="${esc(p.src)}" alt="${esc(p.mn)}" width="${p.w}" height="${p.h}" loading="lazy" decoding="async"></a><figcaption><span>${esc(p.mn)}</span><small><span>${L.by[0]}</span> <a href="${esc(p.page)}" target="_blank" rel="noopener">${esc(p.by)}, ${esc(p.lic)}</a></small></figcaption></figure>`).join("");
 const rows=["size","height","weight","young","count"].filter(k=>o[k]).map(k=>`<div class="info-${k}"><dt>${L[k][0]}</dt><dd>${esc(o[k][0])}</dd></div>`).join("");
 return `<section class="real-photos"><h4>${L.title[0]}</h4><div class="real-grid">${pics}</div></section><section class="animal-info"><h4>${L.facts[0]}</h4><dl>${rows}</dl>${o.note?`<p class="info-note">${esc(o.note[0])}</p>`:""}<p class="verified-src"><span>${L.src[0]}</span> ${o.src.map(s=>`<a href="${esc(s[1])}" target="_blank" rel="noopener">${esc(s[0])}</a>`).join(" ")}</p></section>`;
}
const grid=document.getElementById("animalGrid");
if(grid)grid.addEventListener("click",e=>{
 const b=e.target.closest("[data-animal]");if(!b)return;
 const body=document.getElementById("detailBody");if(!body||body.querySelector(".real-photos"))return;
 const at=body.querySelector(".detail-cols");
 if(at)at.insertAdjacentHTML("beforebegin",html(b.dataset.animal));
 /* Зураг ачаалагдаагүй бол хоосон хүрээ үлдээхгүй */
 body.querySelectorAll(".real-photo img").forEach(i=>i.addEventListener("error",()=>i.closest("figure").remove(),{once:true}));
 body.scrollTop=0;
});
})();
