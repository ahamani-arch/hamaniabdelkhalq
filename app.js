const pages=[...document.querySelectorAll(".page")];
const links=[...document.querySelectorAll("#nav a, .footer a[href=\"#contact\"]")];
const nav=document.getElementById("nav");
const menu=document.getElementById("menu-toggle");
const languageSelect=document.getElementById("language-select");
const supported=["ar","fr","en"];
let lang="ar";
const startLang=new URLSearchParams(location.search).get("lang");
try {const saved=localStorage.getItem("academicLanguage");if(supported.includes(saved))lang=saved;}catch(_){}
if(supported.includes(startLang))lang=startLang;
function closeMenu(){nav.classList.remove("open");menu.setAttribute("aria-expanded","false");}
menu.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded", String(open));});
function route(){
  const incoming=location.hash.slice(1);
  if(incoming==="library")return {id:"students",anchor:"student-library"};
  if(incoming==="supervision")return {id:"students",anchor:"student-supervision"};
  if(incoming==="publications")return {id:"articles"};
  if(incoming==="studies"||incoming==="judicial-commentaries")return {id:"articles",anchor:"judicial-commentaries"};
  if(incoming==="research-articles")return {id:"articles",anchor:"research-articles"};
  if(["student-library","student-supervision","student-license","student-master","course-ip"].includes(incoming))return {id:"students",anchor:incoming};
  if(incoming==="main")return {id:pages.find(p=>!p.hidden)?.id||"home",anchor:"main"};
  return {id:pages.some(p=>p.id===incoming)?incoming:"home"};
}
function setTitle(id){
  const homeTitles={
    ar:"عبد الخالق حماني (Abdelkhalq Hamani) | أستاذ القانون الخاص",
    fr:"Abdelkhalq Hamani | Professeur de droit privé",
    en:"Abdelkhalq Hamani | Professor of Private Law"
  };
  document.title=id==="home"?homeTitles[lang]:(translations[lang]["nav."+id]+" | "+translations[lang].name);
}
function showPage(scroll=true){
  const {id,anchor}=route();
  pages.forEach(p=>p.hidden=p.id!==id);
  links.forEach(a=>{if(a.hash==="#"+id)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current");});
  setTitle(id);
  if(anchor==="course-ip"){document.getElementById(anchor).open=true;}
  closeMenu();
  if(scroll){if(anchor){document.getElementById(anchor)?.scrollIntoView({block:"start"});}else{window.scrollTo({top:0,behavior:"instant"});}}
}
function setLanguage(next,remember=true){
  if(!supported.includes(next))return;
  lang=next;
  document.documentElement.lang=lang;
  document.documentElement.dir=lang==="ar"?"rtl":"ltr";
  const dictionary=translations[lang];
  document.querySelectorAll("[data-i18n]").forEach(el=>{el.textContent=dictionary[el.dataset.i18n]??el.textContent;});
  document.querySelectorAll("[data-label]").forEach(el=>el.setAttribute("aria-label",dictionary[el.dataset.label]));
  document.querySelectorAll("[data-alt]").forEach(el=>el.alt=dictionary[el.dataset.alt]);
  document.querySelectorAll("[data-title]").forEach(el=>el.title=dictionary[el.dataset.title]);
  languageSelect.value=lang;
  if(remember){
    try{localStorage.setItem("academicLanguage",lang);}catch(_){}
    const url=new URL(location.href);
    if(lang==="ar")url.searchParams.delete("lang");else url.searchParams.set("lang",lang);
    history.replaceState(null,"",url);
  }
  setTitle(route().id);
  window.cmsApplyLanguage?.();
}
languageSelect.addEventListener("change",()=>setLanguage(languageSelect.value));
links.forEach(a=>a.addEventListener("click",closeMenu));
addEventListener("hashchange",()=>showPage());
setLanguage(lang,false);
// A plain site URL starts on the home page at the top; intentional section links remain valid.
if ("scrollRestoration" in history) history.scrollRestoration="manual";
showPage(false);
requestAnimationFrame(()=>{
  const {anchor}=route();
  if(anchor) document.getElementById(anchor)?.scrollIntoView({block:"start"});
  else window.scrollTo({top:0,behavior:"instant"});
});
