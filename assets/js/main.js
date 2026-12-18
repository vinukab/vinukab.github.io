(function(){
  document.body.classList.remove('no-js');

  // Marquees (logos, projects): each list is cloned once for a seamless loop.
  // Clones are hidden from assistive tech and taken out of the tab order.
  document.querySelectorAll('[data-marquee]').forEach(function(track){
    Array.prototype.slice.call(track.children).forEach(function(li){
      var c=li.cloneNode(true);
      c.setAttribute('aria-hidden','true');
      c.querySelectorAll('a').forEach(function(a){a.tabIndex=-1;});
      track.appendChild(c);
    });
  });

  // Cursor spotlight on project cards
  document.querySelectorAll('.pcard').forEach(function(card){
    card.addEventListener('pointermove',function(e){
      var r=card.getBoundingClientRect();
      card.style.setProperty('--mx',(e.clientX-r.left)+'px');
      card.style.setProperty('--my',(e.clientY-r.top)+'px');
    });
  });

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
})();
