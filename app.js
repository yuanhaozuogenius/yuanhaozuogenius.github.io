// One continuous collection. All card positions are updated in place.
const sections=window.sections;
const entries=sections.flatMap((section,sectionIndex)=>section.items.map((item,itemIndex)=>({section,sectionIndex,item,itemIndex})));
let lang=localStorage.getItem('portfolio-language')||'cn',active=0,activeSection=-1,suppressClick=false,position=0,target=0,animation=0;
const $=s=>document.querySelector(s), gallery=$('.gallery'),cards=$('#cards'),filters=$('#filters'),detail=$('#detail');
const firstIndex=i=>entries.findIndex(e=>e.sectionIndex===i);
function linkFor(entry){return entry.item[5]||`projects/detail.html?section=${entry.sectionIndex}&item=${entry.itemIndex}`}
function setup(){
 sections.forEach((section,i)=>{const button=document.createElement('button');button.onclick=()=>go(firstIndex(i));filters.append(button)});
 entries.forEach((entry,i)=>{const link=document.createElement('a');link.className='card';link.href=linkFor(entry);link.innerHTML='<small></small><h3></h3><p></p><b>↗</b>';if(entry.item[5]){link.classList.add('with-image');link.style.backgroundImage="linear-gradient(0deg, var(--card) 22%, transparent 100%), url('assets/deh/5.png')"}link.addEventListener('click',e=>{if(suppressClick){e.preventDefault();suppressClick=false}});cards.append(link)});
}
function translate(){document.documentElement.lang=lang==='cn'?'zh-CN':'en';document.querySelectorAll('[data-cn]').forEach(x=>x.textContent=x.dataset[lang]);$('#theme').setAttribute('aria-label',lang==='cn'?'切换主题':'Toggle theme');render(true)}
function go(i){const n=entries.length;let delta=((i-active+n*2)%n);if(delta>n/2)delta-=n;target+=delta;active=((i%n)+n)%n;render();animate()}
function render(force=false){
 const chosen=entries[active];filters.querySelectorAll('button').forEach((b,i)=>{b.textContent=sections[i][lang];b.classList.toggle('active',i===chosen.sectionIndex);b.setAttribute('aria-pressed',String(i===chosen.sectionIndex))});
 if(activeSection!==chosen.sectionIndex||force){activeSection=chosen.sectionIndex;window.setPet(chosen.section.image)}
 cards.querySelectorAll('.card').forEach((card,i)=>{const e=entries[i],it=e.item;card.classList.toggle('selected',i===active);card.querySelector('small').textContent=`${String(i+1).padStart(2,'0')} / ${e.section.en.toUpperCase()} · ${it[4]}`;card.querySelector('h3').textContent=it[lang==='cn'?0:1];card.querySelector('p').textContent=it[lang==='cn'?2:3];});
 layout();
 detail.replaceChildren();let label=document.createElement('div');label.className='eyebrow';label.textContent=chosen.section.en.toUpperCase()+' / '+chosen.item[4];let title=document.createElement('h3');title.textContent=chosen.item[lang==='cn'?0:1];let p=document.createElement('p');p.textContent=chosen.item[lang==='cn'?2:3];let a=document.createElement('a');a.className='project-link';a.href=linkFor(chosen);a.textContent=lang==='cn'?'查看详情 →':'View details →';detail.append(label,title,p,a);
}
function layout(){
 const n=entries.length, narrow=gallery.clientWidth<700, radius=narrow?300:Math.min(700,gallery.clientWidth*.49), step=.48;
 cards.querySelectorAll('.card').forEach((card,i)=>{
  let d=((i-position+n*1000+n/2)%n)-n/2, angle=d*step;
  let x=Math.sin(angle)*radius, y=d*(narrow?52:90), z=(Math.cos(angle)-1)*radius*.8;
  let visible=Math.abs(d)<5.7, fade=Math.max(0,Math.min(1,(5.7-Math.abs(d))*1.5));
  card.style.transform=`translateX(calc(-50% + ${x}px)) translateY(${y}px) translateZ(${z}px) rotateY(${-angle*.38}rad)`;
  card.style.zIndex=String(Math.round(1000+z));card.style.opacity=String(fade);card.style.pointerEvents=visible&&Math.abs(d)<4?'auto':'none';card.tabIndex=visible&&Math.abs(d)<4?0:-1;
  card.style.setProperty('--veil',d<-.15?String(Math.min(.72,.18+Math.abs(d)*.10)):'0');card.classList.toggle('past',d<-.15);
 });
}
let previousTime=0;
function animate(time=0){if(animation)cancelAnimationFrame(animation);if(!previousTime)previousTime=time;let dt=Math.min(50,Math.max(0,time-previousTime));previousTime=time;let amount=matchMedia('(prefers-reduced-motion: reduce)').matches?1:1-Math.exp(-dt/110);position+=(target-position)*amount;if(Math.abs(target-position)<.002){position=target;previousTime=0;animation=0;layout();return}layout();animation=requestAnimationFrame(animate)}
window.addEventListener('resize',layout);
$('#lang').onclick=()=>{lang=lang==='cn'?'en':'cn';localStorage.setItem('portfolio-language',lang);translate()};if(localStorage.getItem('portfolio-theme')==='light')document.body.classList.add('light');$('#theme').onclick=()=>{document.body.classList.toggle('light');localStorage.setItem('portfolio-theme',document.body.classList.contains('light')?'light':'dark')};$('#prev').onclick=()=>go(active-1);$('#next').onclick=()=>go(active+1);
gallery.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)){e.preventDefault();go(active+(['ArrowLeft','ArrowUp'].includes(e.key)?-1:1))}});
let wheelSum=0,lastWheel=0,lastWheelEvent=0;gallery.addEventListener('wheel',e=>{e.preventDefault();let now=Date.now();if(now-lastWheelEvent>500)wheelSum=0;lastWheelEvent=now;wheelSum+=e.deltaY||e.deltaX;if(Math.abs(wheelSum)>=35&&now-lastWheel>300){go(active+Math.sign(wheelSum));wheelSum=0;lastWheel=now}},{passive:false});
let start=null;gallery.addEventListener('pointerdown',e=>{start={x:e.clientX,y:e.clientY};suppressClick=false});gallery.addEventListener('pointerup',e=>{if(start&&Math.abs(e.clientX-start.x)>45){suppressClick=true;const delta=e.clientX-start.x;go(active-Math.sign(delta)*Math.max(1,Math.min(4,Math.round(Math.abs(delta)/120))));setTimeout(()=>suppressClick=false,300)}start=null});
setup();translate();
