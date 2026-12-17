const EDITOR='https://mariogmazza.github.io/opensign3d/';
const reduceMotion=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;

// Video chapters: jump to a step and keep the current one marked.
const video=document.querySelector('#demo');
const buttons=[...document.querySelectorAll('[data-chapter]')];
const overlay=document.querySelector('#play-overlay');
function choose(i){buttons.forEach((b,j)=>{if(i===j)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current');});}
if(video){
  buttons.forEach((b,i)=>b.addEventListener('click',()=>{
    const time=Number(b.dataset.time||0);
    if(!Number.isFinite(time))return;
    // Setting currentTime before metadata records the default start position,
    // keeping playback initiated by the user's action on mobile Safari.
    video.currentTime=time;
    choose(i);
    video.play().catch(()=>{});
    if(matchMedia('(max-width: 780px)').matches){
      const bounds=video.getBoundingClientRect();
      if(bounds.top<0||bounds.bottom>window.innerHeight)video.scrollIntoView({block:'center',behavior:reduceMotion()?'auto':'smooth'});
    }
  }));
  video.addEventListener('timeupdate',()=>{
    let i=0;
    for(let j=0;j<buttons.length;j++)if(video.currentTime+.15>=Number(buttons[j].dataset.time))i=j;
    choose(i);
  });
  video.addEventListener('error',()=>{document.querySelector('#video-fallback').hidden=false;});
  choose(0);

  // A large play button over the poster. Without JavaScript the normal controls still work.
  if(overlay){
    // Hide the browser's own controls behind the big button until the video starts.
    overlay.hidden=false;
    video.controls=false;
    const showControls=()=>{overlay.hidden=true;video.controls=true;};
    overlay.addEventListener('click',()=>{showControls();video.play().catch(()=>{});video.focus();});
    video.addEventListener('play',showControls);
  }
}

// "See it as a sign": open the editor with the words already typed. Empty starts a blank sign.
const form=document.querySelector('#sign-form');
if(form){
  form.addEventListener('submit',e=>{
    e.preventDefault();
    const words=form.querySelector('input').value.replace(/\s+/g,' ').trim();
    location.href=words?EDITOR+'#text='+encodeURIComponent(words):EDITOR;
  });
}

// Gentle fade-in as sections come into view, only when motion is allowed.
const reveals=document.querySelectorAll('.reveal');
if(!reduceMotion()&&'IntersectionObserver' in window){
  const io=new IntersectionObserver(entries=>entries.forEach(en=>{
    if(en.isIntersecting){en.target.classList.add('is-visible');io.unobserve(en.target);}
  }),{rootMargin:'0px 0px -8% 0px',threshold:.08});
  reveals.forEach(el=>io.observe(el));
}else reveals.forEach(el=>el.classList.add('is-visible'));
