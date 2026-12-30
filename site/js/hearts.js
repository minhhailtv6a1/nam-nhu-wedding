(()=>{
  const trigger=get('hearts'), panel=get('heart-options'), date=get('date');
  const designs=[
    ['classic','Cổ điển'],
    ['outline','Viền mảnh'],
    ['script','Nét thư pháp'],
    ['facet','Kim cương'],
    ['pair','Tim đôi']
  ];
  const key='wedding.dateHeart';
  let selected='script';

  const icon=id=>{
    const svg=trigger.querySelector('svg').cloneNode(true);
    svg.querySelector('use').setAttribute('href','#heart-'+id);
    return svg;
  };
  const parts=settings.date.trim().split(/\s*\.\s*/);
  if(parts.length!==3){trigger.hidden=true;return}
  date.setAttribute('role','img');
  date.setAttribute('aria-label','Ngày '+parts[0]+' tháng '+parts[1]+' năm '+parts[2]);
  function render(){
    date.replaceChildren(parts[0],icon(selected),parts[1],icon(selected),parts[2]);
    trigger.querySelector('use').setAttribute('href','#heart-'+selected);
    for(const button of panel.children){
      button.setAttribute('aria-pressed',button.dataset.id===selected);
    }
  }
  if(!settings.showHeartPicker){
    render();
    return;
  }
  trigger.hidden=false;
  try{
    const saved=localStorage.getItem(key);
    if(designs.some(([id])=>id===saved))selected=saved;
  }catch{/* Use the default when storage is unavailable. */}
  function open(show){
    panel.hidden=!show;
    trigger.setAttribute('aria-expanded',show);
    reveal();
    if(show)panel.querySelector('[aria-pressed=true]').focus({preventScroll:true});
  }
  for(const [index,[id,label]] of designs.entries()){
    const button=document.createElement('button');
    button.dataset.id=id;
    button.dataset.number=index+1;
    button.append(icon(id),label);
    button.onclick=()=>{
      selected=id;
      try{localStorage.setItem(key,id)}catch{/* Keep the selection for this session. */}
      render();
      open(false);
      trigger.focus();
    };
    panel.append(button);
  }
  trigger.onclick=()=>open(panel.hidden);
  document.addEventListener('focusin',e=>{
    if(!panel.hidden && !panel.contains(e.target) && e.target!==trigger)open(false);
  });
  document.addEventListener('keydown',e=>{
    if(panel.hidden)return;
    if(e.key==='Escape'){
      e.preventDefault();
      open(false);
      trigger.focus();
    }else if(e.key==='ArrowDown'||e.key==='ArrowUp'){
      e.preventDefault();
      const items=[...panel.children];
      const next=items.indexOf(document.activeElement)+(e.key==='ArrowDown'?1:-1);
      items[(next+items.length)%items.length].focus();
    }
  });
  render();
})();
