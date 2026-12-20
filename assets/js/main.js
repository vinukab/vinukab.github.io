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

  // Project details dialog (projects page)
  var pm=document.getElementById('pmodal');
  if(pm&&pm.showModal){
    var opener=null;
    function openProject(card){
      opener=card.querySelector('.pc-open');
      var cover=pm.querySelector('.pm-cover');
      cover.innerHTML=card.querySelector('.pc-cover').innerHTML;
      var img=cover.querySelector('img');if(img){img.loading='eager';img.onerror=function(){this.remove();};}
      document.getElementById('pm-title').textContent=card.querySelector('h3').textContent;
      var c=document.getElementById('pm-content');c.innerHTML='';
      c.appendChild(card.querySelector('template.pdetail').content.cloneNode(true));
      var gh=card.querySelector('.pc-ext a[href*="github.com"]'),ghb=document.getElementById('pm-gh');
      if(gh){ghb.href=gh.href;ghb.hidden=false;}else{ghb.hidden=true;}
      pm.querySelector('.pm-body').scrollTop=0;
      pm.showModal();document.body.classList.add('modal-open');
    }
    document.querySelectorAll('.pgrid .pcard').forEach(function(card){
      card.addEventListener('click',function(e){if(!e.target.closest('a'))openProject(card);});
    });
    pm.querySelectorAll('[data-close]').forEach(function(b){b.addEventListener('click',function(){pm.close();});});
    pm.addEventListener('click',function(e){if(e.target===pm)pm.close();});
    pm.addEventListener('close',function(){document.body.classList.remove('modal-open');if(opener)opener.focus();});
  }

  // Contact form: sends through Web3Forms when an access key is set,
  // otherwise opens the visitor's email app with the message filled in.
  var form=document.getElementById('contact-form');
  if(form){
    var status=document.getElementById('form-status'),btn=form.querySelector('button[type=submit]');
    function v(n){return form.elements.namedItem(n);}
    function say(msg,cls){status.textContent=msg;status.className='fstatus'+(cls?' '+cls:'');}
    form.addEventListener('submit',function(e){
      e.preventDefault();
      if(v('botcheck').checked)return;
      var d={name:v('name').value.trim(),email:v('email').value.trim(),subject:v('subject').value.trim(),message:v('message').value.trim()};
      var key=form.getAttribute('data-key');
      if(!key){
        var body=d.message+'\n\n— '+d.name+' ('+d.email+')';
        window.location.href='mailto:vinukabuddhima32@gmail.com?subject='+encodeURIComponent(d.subject)+'&body='+encodeURIComponent(body);
        say('Opening your email app\u2026 If nothing happens, email me at vinukabuddhima32@gmail.com.');
        return;
      }
      btn.disabled=true;say('Sending\u2026');
      fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},
        body:JSON.stringify({access_key:key,name:d.name,email:d.email,subject:'Portfolio: '+d.subject,message:d.message,from_name:'Portfolio contact form'})})
        .then(function(r){return r.json();})
        .then(function(res){
          if(res.success){form.reset();say('Thanks! Your message is on its way. I\u2019ll reply soon.','ok');}
          else{say('Something went wrong. Please email me at vinukabuddhima32@gmail.com.','err');}
        })
        .catch(function(){say('Couldn\u2019t send right now. Please email me at vinukabuddhima32@gmail.com.','err');})
        .then(function(){btn.disabled=false;});
    });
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
})();
