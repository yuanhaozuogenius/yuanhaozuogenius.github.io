// One continuous collection. All card positions are updated in place.
const sections=window.sections;
const entries=[0,1,5,2,3,4].flatMap(sectionIndex=>sections[sectionIndex].items.map((item,itemIndex)=>({section:sections[sectionIndex],sectionIndex,item,itemIndex})));
const savedIndex=Number(sessionStorage.getItem('gallery-active'));const initialIndex=Number.isInteger(savedIndex)&&savedIndex>=0&&savedIndex<entries.length?savedIndex:0;
let lang=localStorage.getItem('portfolio-language')||'cn',active=initialIndex,activeSection=-1,suppressClick=false,position=initialIndex,target=initialIndex,animation=0;
const $=s=>document.querySelector(s), gallery=$('.gallery'),cards=$('#cards'),filters=$('#filters'),detail=$('#detail');
const firstIndex=i=>entries.findIndex(e=>e.sectionIndex===i);
function linkFor(entry){return entry.item[5]||`projects/detail.html?section=${entry.sectionIndex}&item=${entry.itemIndex}`}
function setup(){
 [0,1,5,2,3,4].forEach(i=>{const button=document.createElement('button');button.dataset.section=i;button.onclick=()=>go(firstIndex(i));filters.append(button)});
 entries.forEach((entry,i)=>{const link=document.createElement('a');link.className='card';link.href=linkFor(entry);link.innerHTML='<small></small><h3></h3><p></p><b>↗</b>';const previews={"0-0":"assets/osu/autumn.jpg","1-0":"assets/deh/5.png","1-1":"assets/route/result.png","1-2":"assets/bank/ocr.png","1-3":"assets/bank/operations.png","2-0":"assets/vision/tsne.png","2-1":"assets/heart/heart-card.svg"};const preview=previews[`${entry.sectionIndex}-${entry.itemIndex}`];if(preview){link.classList.add("with-image");link.style.backgroundImage=`linear-gradient(0deg,rgba(15,20,33,.96) 4%,rgba(15,20,33,.52) 55%,rgba(15,20,33,.28) 100%),url("${preview}")`}link.addEventListener('click',e=>{if(suppressClick){e.preventDefault();suppressClick=false;return}sessionStorage.setItem('gallery-active',String(i))});cards.append(link)});
}
function translate(){document.documentElement.lang=lang==='cn'?'zh-CN':'en';document.querySelectorAll('[data-cn]').forEach(x=>x.textContent=x.dataset[lang]);$('#theme').setAttribute('aria-label',lang==='cn'?'切换主题':'Toggle theme');render(true)}
function go(i){const n=entries.length;let delta=((i-active+n*2)%n);if(delta>n/2)delta-=n;target+=delta;active=((i%n)+n)%n;sessionStorage.setItem('gallery-active',String(active));render();animate()}
function render(force=false){
 const chosen=entries[active];filters.querySelectorAll('button').forEach(b=>{const i=Number(b.dataset.section);b.textContent=sections[i][lang];b.classList.toggle('active',i===chosen.sectionIndex);b.setAttribute('aria-pressed',String(i===chosen.sectionIndex))});
 if(activeSection!==chosen.sectionIndex){if(activeSection<0)window.setPet('work');else window.nextPet();activeSection=chosen.sectionIndex}
 cards.querySelectorAll('.card').forEach((card,i)=>{const e=entries[i],it=e.item;card.classList.toggle('selected',i===active);card.querySelector('small').textContent=`${String(i+1).padStart(2,'0')} / ${e.section.en.toUpperCase()} · ${it[4]}`;card.querySelector('h3').textContent=it[lang==='cn'?0:1];card.querySelector('p').textContent=it[lang==='cn'?2:3];});
 layout();
 detail.replaceChildren();let label=document.createElement('div');label.className='eyebrow';label.textContent=chosen.section.en.toUpperCase()+' / '+chosen.item[4];let title=document.createElement('h3');title.textContent=chosen.item[lang==='cn'?0:1];let p=document.createElement('p');p.textContent=chosen.item[lang==='cn'?2:3];let a=document.createElement('a');a.className='project-link';a.href=linkFor(chosen);a.textContent=lang==='cn'?'查看详情 →':'View details →';detail.append(label,title,p,a);const repos={"2-0":"https://github.com/yuanhaozuogenius/OSU/tree/main/CS539","2-1":"https://github.com/yuanhaozuogenius/OSU/tree/main/CS546/HW/Final_Project"};const repo=repos[`${chosen.sectionIndex}-${chosen.itemIndex}`];if(repo){const github=document.createElement("a");github.className="project-link gallery-github";github.href=repo;github.target="_blank";github.rel="noopener";github.textContent="GitHub ↗";detail.append(github)}
}
function layout(){
 const n=entries.length, narrow=gallery.clientWidth<700, radius=narrow?Math.min(135,gallery.clientWidth*.38):Math.min(380,gallery.clientWidth*.37), step=.78;
 cards.querySelectorAll('.card').forEach((card,i)=>{
  let d=((i-position+n*1000+n/2)%n)-n/2, angle=d*step;
  let x=Math.sin(angle)*radius, y=d*(narrow?72:105), z=(Math.cos(angle)-1)*radius*.8;
  let visible=d>=-5.25&&d<1.75, fade=Math.max(0,Math.min(1,(d+5.25)*2,(1.75-d)*2));
  card.style.transform=`translateX(calc(-50% + ${x}px)) translateY(${y}px) translateZ(${z}px) rotateY(${-Math.sin(angle)*.18}rad) scale(${1/(1+Math.abs(d)*.13)})`;
  card.style.zIndex=String(Math.round(1000+z));card.style.opacity=String(visible?fade:0);card.style.pointerEvents=visible&&fade>.5?'auto':'none';card.tabIndex=visible&&fade>.5?0:-1;
  const back=d<-1.6;card.style.setProperty('--veil',back?String(Math.min(.68,.38+Math.abs(d)*.05)):(d<-.15?'.12':'0'));card.classList.toggle('past',back);
 });
}
let previousTime=0;
function animate(time=0){if(animation)cancelAnimationFrame(animation);if(!previousTime)previousTime=time;let dt=Math.min(50,Math.max(0,time-previousTime));previousTime=time;let amount=matchMedia('(prefers-reduced-motion: reduce)').matches?1:1-Math.exp(-dt/110);position+=(target-position)*amount;if(Math.abs(target-position)<.002){position=target;previousTime=0;animation=0;layout();return}layout();animation=requestAnimationFrame(animate)}
window.addEventListener('resize',layout);
$('#lang').onclick=()=>{lang=lang==='cn'?'en':'cn';localStorage.setItem('portfolio-language',lang);translate()};function syncHeroTheme(){const light=document.body.classList.contains('light');$('#avatar').src=light?'assets/work-day-comics.png':'assets/work-original.png';$('#avatar').alt=light?'拼豆风格的元昊在白天工作':'拼豆风格的元昊在夜晚工作'}if(localStorage.getItem('portfolio-theme')==='light')document.body.classList.add('light');syncHeroTheme();$('#theme').onclick=()=>{document.body.classList.toggle('light');localStorage.setItem('portfolio-theme',document.body.classList.contains('light')?'light':'dark');syncHeroTheme()};
gallery.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)){e.preventDefault();go(active+(['ArrowLeft','ArrowUp'].includes(e.key)?-1:1))}});
let wheelSum=0,lastWheel=0,lastWheelEvent=0;gallery.addEventListener('wheel',e=>{e.preventDefault();let now=Date.now();if(now-lastWheelEvent>500)wheelSum=0;lastWheelEvent=now;wheelSum+=e.deltaY||e.deltaX;if(Math.abs(wheelSum)>=35&&now-lastWheel>300){go(active+Math.sign(wheelSum));wheelSum=0;lastWheel=now}},{passive:false});
let start=null;gallery.addEventListener('pointerdown',e=>{start={x:e.clientX,y:e.clientY};suppressClick=false});gallery.addEventListener('pointerup',e=>{if(start&&Math.abs(e.clientX-start.x)>45){suppressClick=true;const delta=e.clientX-start.x;go(active-Math.sign(delta)*Math.max(1,Math.min(4,Math.round(Math.abs(delta)/120))));setTimeout(()=>suppressClick=false,300)}start=null});
setup();translate();window.addEventListener('pageshow',e=>{if(e.persisted){const i=Number(sessionStorage.getItem('gallery-active'));if(Number.isInteger(i)&&i>=0&&i<entries.length){active=i;position=i;target=i;render()}}});
