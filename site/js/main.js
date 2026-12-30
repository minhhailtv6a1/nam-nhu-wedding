const get = id => document.getElementById(id);
for(const id of ['title','date','quote']) get(id).textContent=settings[id];
if(settings.names!==document.querySelector('h1 img').alt){
  const heading=document.querySelector('h1');
  heading.textContent=settings.names;
  heading.className='custom';
}
document.title=settings.names+' · '+settings.date;
let timer;
function reveal(){
  document.body.classList.add('show');
  clearTimeout(timer);
  if(get('choices').hidden && get('heart-options').hidden) timer=setTimeout(()=>document.body.classList.remove('show'),settings.hideAfter);
}
function toggle(){
  sky.paused=!sky.paused;
  get('pause').textContent=sky.paused?'▶　Tiếp tục':'Ⅱ　Tạm dừng';
  reveal();
}
async function fullscreen(){
  try{
    if(document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  }catch{get('full').textContent='Nhấn F11';reveal()}
}
document.onfullscreenchange=()=>get('full').textContent=document.fullscreenElement?'⛶　Thu nhỏ':'⛶　Toàn màn hình';
document.onpointermove=reveal;
document.onpointerdown=reveal;
document.onclick=e=>{
  if(!get('heart-options').hidden && !e.target.closest('nav')){get('hearts').click();return}
  if(!get('choices').hidden && !e.target.closest('nav')){get('fonts').click();return}
  if(e.target===get('pause')) toggle();
  else if(e.target===get('full')||(!document.fullscreenElement&&!e.target.closest('nav'))) fullscreen();
};
document.onkeydown=e=>{
  if(!get('choices').hidden || !get('heart-options').hidden || e.target.closest('button') && e.code==='Space')return;
  if(e.repeat||e.ctrlKey||e.altKey||e.metaKey)return;
  if(e.code==='Space'){e.preventDefault();toggle()}
  if(e.code==='KeyF')fullscreen();
};
