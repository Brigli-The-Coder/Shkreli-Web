const heroSection = document.querySelector('.hero');
  const layers = document.querySelectorAll('.layer');

  const ends = {
    'bun-top':    { y: -480, x: 0, r: 0, s: 0.92 },
    'bacon':      { y: -300, x: 0, r: 0, s: 0.92 },
    'cheese':     { y: -140, x: 0, r: 0, s: 0.92 },
    'patty':      { y: 160,  x: 0, r: 0, s: 0.92 },
    'greens':     { y: 320,  x: 0, r: 0, s: 0.92 },
    'bun-bottom': { y: 500,  x: 0, r: 0, s: 0.92 }
  };
  const BREAK_END = 0.42;
  const TEXT_END  = 0.62;
  const HOLD_END  = 0.85;

  function easeInCubic(t){ return t*t*t; }
  function easeOutCubic(t){ return 1 - Math.pow(1 - t, 3); }

  function onScroll(){
    const rect = heroSection.getBoundingClientRect();
    const total = heroSection.offsetHeight - window.innerHeight;
    const scrolled = Math.min(Math.max(-rect.top, 0), total);
    const progress = total > 0 ? scrolled / total : 0;

    
    let breakT = 0;
    if(progress <= 0){
      breakT = 0;
    } else if(progress >= BREAK_END){
      breakT = 1;
    } else {
      breakT = progress / BREAK_END;
    }
    const eased = easeInCubic(breakT);

    layers.forEach(layer => {
      const key = layer.dataset.layer;
      const en = ends[key];
      if(!en) return;
      const y = en.y * eased;
      const x = en.x * eased;
      const r = en.r * eased;
      const s = 1 + (en.s - 1) * eased;
      layer.style.setProperty('--ly', y + 'px');
      layer.style.setProperty('--lx', x + 'px');
      layer.style.setProperty('--lr', r + 'deg');
      layer.style.setProperty('--ls', s);
    });

    
    const stackOpacity = 1 - eased;
    document.getElementById('burgerStack').style.opacity = stackOpacity;

    
    let textT = 0;
    if(progress <= BREAK_END){
      textT = 0;
    } else if(progress >= TEXT_END){
      textT = 1;
    } else {
      textT = (progress - BREAK_END) / (TEXT_END - BREAK_END);
    }
    const textEased = easeOutCubic(textT);

    let textFade = textEased;
    
    if(progress > HOLD_END){
      const exitT = Math.min(1, (progress - HOLD_END) / (1 - HOLD_END));
      textFade = 1 - exitT;
    }

    const heroText = document.getElementById('heroText');
    if(heroText){
      heroText.style.opacity = textFade;
      heroText.style.transform = `translateY(${(1-textEased)*24}px) scale(${0.97 + textEased*0.03})`;
      heroText.style.pointerEvents = textFade > 0.5 ? 'auto' : 'none';
    }

    const hint = document.getElementById('scrollHint');
    if(hint) hint.style.opacity = progress > 0.04 ? 0 : 1;
  }

  window.addEventListener('scroll', onScroll, { passive:true });
  window.addEventListener('resize', onScroll);
  onScroll();
