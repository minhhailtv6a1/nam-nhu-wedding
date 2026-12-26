(()=>{
  const trigger=get('fonts'), panel=get('choices'), title=document.querySelector('h1');
  const original=title.firstElementChild;
  const scripts=['Pinyon Script','Great Vibes','Allura','Alex Brush','Italianno','Ballet',
    'WindSong','Dancing Script','MonteCarlo','Ephesis','Passions Conflict',
    'Imperial Script','Lavishly Yours','Bonheur Royale',
    'Waterfall','Qwigley','Whisper','Inspiration'];
  const previewSizes={'Passions Conflict':34,'Bonheur Royale':33,'Imperial Script':32,
    Waterfall:34,Qwigley:35,Whisper:32,Inspiration:31};
  const read=k=>{try{return localStorage.getItem(k)}catch{return null}};
  function save(k,v){try{localStorage.setItem(k,v)}catch{/* Session only */}}
  const picker=settings.showFontPicker===true;
  trigger.hidden=!picker;
  let selected=(picker && read('wedding.style'))||settings.defaultFont||'Pinyon Script';
  function open(show){
    panel.hidden=!show;
    trigger.setAttribute('aria-expanded',show);
    reveal();
    if(show){
      const current=panel.querySelector('[aria-pressed=true]')||panel.querySelector('button:enabled');
      current?.focus({preventScroll:true});
      if(current)panel.scrollTop=Math.floor([...panel.children].indexOf(current)/8)*8*current.offsetHeight;
      current?.scrollIntoView({block:'nearest'});
    }
  }
  if(picker)trigger.onclick=()=>open(panel.hidden);
  document.addEventListener('keydown',e=>{
    if(panel.hidden)return;
    if(e.key==='Escape'){open(false);trigger.focus();return}
    if(!['ArrowUp','ArrowDown'].includes(e.key))return;
    e.preventDefault();
    const items=[...panel.querySelectorAll('button:enabled')];
    items[(items.indexOf(document.activeElement)+(e.key==='ArrowDown'?1:-1)+items.length)%items.length]?.focus();
  });
  document.addEventListener('focusin',e=>{
    if(!panel.hidden && !panel.contains(e.target)&&e.target!==trigger)open(false);
  });
  function fit(){
    if(!title.matches('.script'))return;
    const unit=parseFloat(getComputedStyle(title.parentElement).fontSize);
    title.style.fontSize=7*unit+'px';
    // Only the lettering and gaps scale with the font. Keep the rings at stage scale.
    const fixed=title.querySelector('img')?.getBoundingClientRect().width||0;
    const textWidth=title.getBoundingClientRect().width-fixed;
    title.style.fontSize=7*unit*Math.min(1,(52*unit-fixed)/textWidth)+'px';
  }
  addEventListener('resize',fit);
  function add(name,src){
    const b=document.createElement('button');
    b.dataset.number=panel.childElementCount+1;
    panel.append(b);
    b.textContent=name;
    function apply(){
      for(const item of panel.children)item.setAttribute('aria-pressed',item===b);
      title.removeAttribute('style');
      title.className='';
      if(src){
        const image=new Image();
        image.src=src;image.alt=settings.names;
        title.replaceChildren(image);
      }else{
        const pair=settings.names.split(/\s*&\s*/);
        if(pair.length===2 && pair.every(Boolean)){
          const rings=new Image();
          rings.src='assets/rings.svg?v=2';
          rings.alt='và';
          title.replaceChildren(pair[0],rings,pair[1]);
        }else title.textContent=settings.names;
        title.className='script';
        title.style.fontFamily='"'+name+'"';
        fit();
      }
    }
    b.onclick=()=>{
      selected=name;save('wedding.style',name);apply();open(false);trigger.focus();
    };
    if(src){
      const sample=new Image();
      sample.src=src;sample.alt='';b.append(sample);
      if(name===selected||!panel.querySelector('[aria-pressed=true]'))apply();
    }else{
      b.disabled=true;
      async function load(){
        b.textContent=name+' · Đang tải…';
        b.disabled=true;
        try{
          const key='wedding.font.1.'+name;
          let css=read(key);
          if(!css){
            const family=encodeURIComponent(name);
            const res=await fetch('https://fonts.googleapis.com/css2?family='+family+'&display=swap',{signal:AbortSignal.timeout(15000)});
            if(!res.ok)throw Error();
            css=await res.text();
            // Only keep the Latin and Vietnamese subsets used on stage.
            const rules=css.match(/@font-face\s*\{[^}]+\}/g);
            css=rules.filter(rule=>!rule.includes('unicode-range')||/U\+0000-00FF|U\+1EA0-1EF9|U\+0102-0103/i.test(rule)).join('\n');
            const urls=[...new Set(css.match(/https:\/\/fonts\.gstatic\.com\/[^)'"\s]+/g))];
            if(!urls.length)throw Error();
            await Promise.all(urls.map(async url=>{
              const file=await fetch(url,{signal:AbortSignal.timeout(15000)});
              if(!file.ok)throw Error();
              const bytes=new Uint8Array(await file.arrayBuffer());
              let raw='';
              for(const byte of bytes)raw+=String.fromCharCode(byte);
              css=css.replaceAll(url,'data:font/woff2;base64,'+btoa(raw));
            }));
          }
          const style=document.createElement('style');
          style.textContent=css;document.head.append(style);
          if(!(await document.fonts.load('32px "'+name+'"',settings.names+name)).length)throw Error();
          save(key,css);
          const sample=document.createElement('span');
          sample.style.fontFamily='"'+name+'"';sample.textContent=name;
          if(previewSizes[name])sample.style.fontSize=previewSizes[name]+'px';
          b.replaceChildren(sample);b.disabled=false;
          if(selected===name)apply();
        }catch{
          if(!picker){
            // Keep the SVG visible if the projector starts offline.
            window.addEventListener('online',load,{once:true});
            return;
          }
          b.textContent=name+' · Thử tải lại';b.disabled=false;
          b.onclick=()=>{b.onclick=choose;load()};
        }
      }
      const choose=b.onclick;
      load();
    }
  }
  if(!picker){
    add(selected);
    reveal();
    return;
  }
  if(original){
    add('Mặc định',original.getAttribute('src'));
    add('Nét thiệp · phỏng dựng','assets/signature.svg?v=2');
  }
  scripts.forEach(name=>add(name));
  reveal();
})();
