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

// Hero slideshow: a slow crossfade through the samples. Pauses on hover, on focus, when off screen
// or the tab is hidden, and never runs by itself when reduced motion is asked for (WCAG 2.2.2).
const stage=document.querySelector('#stage');
if(stage){
  const slides=[...stage.querySelectorAll('.slide')];
  const dots=[...stage.querySelectorAll('.dot')];
  const pauseBtn=stage.querySelector('#stage-pause');
  const pauseLabel=pauseBtn&&pauseBtn.querySelector('.visually-hidden');
  let current=0,timer=null,userPaused=reduceMotion(),hovered=false,visible=true;
  const show=i=>{
    current=(i+slides.length)%slides.length;
    slides.forEach((s,j)=>{s.classList.toggle('is-active',j===current);if(j===current)s.removeAttribute('aria-hidden');else s.setAttribute('aria-hidden','true');});
    dots.forEach((d,j)=>{if(j===current)d.setAttribute('aria-current','true');else d.removeAttribute('aria-current');});
    const img=slides[current].querySelector('img');if(img)img.loading='eager';
  };
  const stop=()=>{clearInterval(timer);timer=null;};
  const sync=()=>{
    const run=!userPaused&&!hovered&&visible&&!document.hidden;
    if(run&&!timer)timer=setInterval(()=>show(current+1),4200);
    if(!run)stop();
    if(pauseBtn){pauseBtn.classList.toggle('is-paused',userPaused);pauseLabel.textContent=userPaused?'Play the slideshow':'Pause the slideshow';}
  };
  dots.forEach((d,i)=>d.addEventListener('click',()=>{show(i);stop();sync();}));
  if(pauseBtn){pauseBtn.hidden=false;pauseBtn.addEventListener('click',()=>{userPaused=!userPaused;sync();});}
  stage.addEventListener('mouseenter',()=>{hovered=true;sync();});
  stage.addEventListener('mouseleave',()=>{hovered=false;sync();});
  stage.addEventListener('focusin',e=>{if(e.target!==pauseBtn){hovered=true;sync();}});
  stage.addEventListener('focusout',()=>{hovered=false;sync();});
  document.addEventListener('visibilitychange',sync);
  if('IntersectionObserver' in window)new IntersectionObserver(([en])=>{visible=en.isIntersecting;sync();}).observe(stage);
  show(0);sync();
}

// Gentle fade-in as sections come into view, only when motion is allowed.
const reveals=document.querySelectorAll('.reveal');
if(!reduceMotion()&&'IntersectionObserver' in window){
  const io=new IntersectionObserver(entries=>entries.forEach(en=>{
    if(en.isIntersecting){en.target.classList.add('is-visible');io.unobserve(en.target);}
  }),{rootMargin:'0px 0px -8% 0px',threshold:.08});
  reveals.forEach(el=>io.observe(el));
}else reveals.forEach(el=>el.classList.add('is-visible'));

// Light and dark. With no saved choice the page follows the system setting. The switch saves the
// opposite of what is showing; picking the same look as the system clears the saved choice.
const root=document.documentElement;
const systemDark=matchMedia('(prefers-color-scheme: dark)');
const themeBtn=document.querySelector('#theme-toggle');
const isDark=()=>{const t=root.getAttribute('data-theme');return t?t==='dark':systemDark.matches;};
function paintTheme(){
  const dark=isDark();
  root.classList.toggle('is-dark',dark);
  document.querySelectorAll('meta[name="theme-color"]').forEach(m=>{m.content=dark?'#101012':'#fbfbfd';});
  if(themeBtn)themeBtn.setAttribute('aria-label',dark?'Switch to light mode':'Switch to dark mode');
}
if(themeBtn){
  themeBtn.hidden=false;
  themeBtn.addEventListener('click',()=>{
    const next=isDark()?'light':'dark';
    const followsSystem=(next==='dark')===systemDark.matches;
    try{followsSystem?localStorage.removeItem('os3d-theme'):localStorage.setItem('os3d-theme',next);}catch(e){}
    if(followsSystem)root.removeAttribute('data-theme');else root.setAttribute('data-theme',next);
    paintTheme();
  });
}
if(systemDark.addEventListener)systemDark.addEventListener('change',paintTheme);
paintTheme();
