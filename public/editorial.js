(()=>{
  const area=document.querySelector('.editorial-art');
  const film=document.querySelector('#silhouette-film');
  const control=document.querySelector('#silhouette-control');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let queued=false, inView=false, manuallyPaused=false;
  const sync=()=>{
    queued=false;
    if(reduced.matches||!area)return;
    const b=area.getBoundingClientRect();
    if(b.bottom<0||b.top>innerHeight)return;
    const p=Math.min(1,Math.max(0,(innerHeight-b.top)/(innerHeight+b.height)));
    area.style.setProperty('--silk-mix',p>.62?'1':'0');
    area.style.setProperty('--workspace-shift',((.5-p)*30).toFixed(1)+'px');
  };
  const schedule=()=>{if(!queued){queued=true;requestAnimationFrame(sync)}};
  addEventListener('scroll',schedule,{passive:true});
  addEventListener('resize',schedule,{passive:true});
  schedule();
  if(!film||!control)return;
  const label=()=>{control.textContent=film.paused?'Play film':'Pause film'};
  const play=()=>film.play().catch(label);
  new IntersectionObserver(entries=>{
    inView=entries[0].isIntersecting;
    if(!inView)film.pause();
    else if(!reduced.matches&&!manuallyPaused)play();
  },{threshold:.45}).observe(film);
  control.addEventListener('click',()=>{if(film.paused){manuallyPaused=false;play()}else{manuallyPaused=true;film.pause()}label()});
  film.addEventListener('play',label);
  film.addEventListener('pause',label);
  film.addEventListener('error',()=>{control.hidden=true});
  reduced.addEventListener('change',()=>{if(reduced.matches)film.pause();else if(inView&&!manuallyPaused)play()});
  label();
})();
