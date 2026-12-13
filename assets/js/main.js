(function(){
  document.body.classList.remove('no-js');

  // Technology marquee (home page only; duplicated for a seamless loop)
  var track=document.getElementById('track');
  if(track){
    var tech=["Python","TypeScript","React","Next.js","Node.js","NestJS","FastAPI","PyTorch","Ultralytics YOLO","OpenCV","OpenVINO","Yjs","WebSockets","PostgreSQL","MongoDB","Docker","AWS","GitHub Actions","VS Code Extension API","Java","C++"];
    var html=tech.map(function(t){return '<span>'+t+'</span>';}).join('');
    track.innerHTML=html+html;
  }

  // Nav background on scroll
  var nav=document.getElementById('nav');
  function onScroll(){nav.classList.toggle('scrolled',window.scrollY>24);}
  onScroll();window.addEventListener('scroll',onScroll,{passive:true});

  // Mobile menu
  var burger=document.getElementById('burger'),menu=document.getElementById('menu');
  function closeMenu(){menu.classList.remove('open');burger.setAttribute('aria-expanded','false');burger.setAttribute('aria-label','Open menu');}
  burger.addEventListener('click',function(){
    var open=menu.classList.toggle('open');
    burger.setAttribute('aria-expanded',open);
    burger.setAttribute('aria-label',open?'Close menu':'Open menu');
  });
  menu.addEventListener('click',function(e){if(e.target.tagName==='A')closeMenu();});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&menu.classList.contains('open')){closeMenu();burger.focus();}});

  // Reveal on scroll
  if('IntersectionObserver' in window){
    var rv=new IntersectionObserver(function(entries){
      entries.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');rv.unobserve(en.target);}});
    },{rootMargin:'0px 0px -8% 0px',threshold:.08});
    document.querySelectorAll('.reveal').forEach(function(el,i){el.style.transitionDelay=(i%3)*70+'ms';rv.observe(el);});
  } else {
    document.querySelectorAll('.reveal').forEach(function(el){el.classList.add('in');});
  }

  var year=document.getElementById('year');
  if(year)year.textContent=new Date().getFullYear();
})();
