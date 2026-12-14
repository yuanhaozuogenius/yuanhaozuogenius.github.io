(() => {
 const script=document.currentScript, base=new URL('assets/',script.src), pet=document.querySelector('#pet'), image=document.querySelector('#pet-image'), speech=document.querySelector('#pet-speech'), toggle=document.querySelector('#pet-toggle');
 const states=['work','rest','celebrate','wreath','super','cake'];let current=0, drag=null, moved=false;
 const files={work:'pet.png',rest:'pet-rest.png',celebrate:'pet-celebrate.png',wreath:'pet-wreath.png',super:'pet-super.png',cake:'pet-cake.png'};
 const words={work:['一起探索吧！','Let’s explore!'],rest:['喝口可乐，休息一下！','Time for a cola!'],celebrate:['一起看看这些作品！','Let’s explore!'],wreath:['戴上草环去探索！','Ready for an adventure!'],super:['能量满格！','Powering up!'],cake:['来吃蛋糕！','Time for cake!']};
 window.setPet=(state)=>{current=Math.max(0,states.indexOf(state));image.src=new URL(files[state],base).href;speech.textContent=words[state][document.documentElement.lang.startsWith('zh')?0:1];image.classList.remove('react');void image.offsetWidth;image.classList.add('react')};
 window.nextPet=()=>window.setPet(states[(current+1)%states.length]);
 function position(x,y,save=true){const r=pet.getBoundingClientRect();x=Math.max(0,Math.min(x,innerWidth-r.width));y=Math.max(0,Math.min(y,innerHeight-r.height));pet.style.left=x+'px';pet.style.top=y+'px';pet.style.right='auto';pet.style.bottom='auto';if(save)sessionStorage.setItem('pet-position',JSON.stringify({x,y}))}
 try{const pos=JSON.parse(sessionStorage.getItem('pet-position'));if(pos)position(pos.x,pos.y,false)}catch{}
 image.addEventListener('pointerdown',e=>{if(e.button!==0)return;const r=pet.getBoundingClientRect();drag={x:e.clientX,y:e.clientY,left:r.left,top:r.top};moved=false;image.setPointerCapture(e.pointerId)});
 image.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(Math.hypot(dx,dy)>5)moved=true;if(moved)position(drag.left+dx,drag.top+dy)});
 image.addEventListener('pointerup',e=>{if(!drag)return;if(!moved)window.nextPet();drag=null});image.addEventListener('pointercancel',()=>drag=null);
 toggle.addEventListener('click',()=>{pet.classList.toggle('collapsed');const r=pet.getBoundingClientRect();position(r.left,r.top)});window.addEventListener('resize',()=>{const r=pet.getBoundingClientRect();position(r.left,r.top)});
})();
