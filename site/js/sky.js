const sky={paused:false};
(()=>{
  const canvas=document.querySelector('canvas'), ctx=canvas.getContext('2d');
  const rand=Math.random, tau=Math.PI*2;
  let w,h,u,layers,drops,clock=0,last=0;
  const [upper,lower]=settings.bands;
  document.body.style.setProperty('--upper',upper*100+'%');
  document.body.style.setProperty('--lower',lower*100+'%');
  function resize(){
    const scale=Math.min(devicePixelRatio,2560/innerWidth,1440/innerHeight);
    w=canvas.width=Math.round(innerWidth*scale);
    h=canvas.height=Math.round(innerHeight*scale);
    u=Math.min(h/1080,w/1150);
    // Cache dust in separate strips so individual points need no per-frame blur.
    layers=[];
    for(const center of settings.bands){
      for(let i=0;i<5;i++){
        const strip=document.createElement('canvas');
        strip.width=w;strip.height=Math.ceil(h*.32);
        const c=strip.getContext('2d');
        c.fillStyle='#e1e6ff';
        for(let n=0;n<settings.dust/5;n++){
          const x=rand(),dy=(rand()+rand()+rand()+rand()-2)*.078;
          const y=dy+.16+.017*Math.cos((x-.5)*6);
          const r=(.56+rand()**3*1.18)*u;
          c.globalAlpha=(.25+rand()*.74)*(center===upper&&Math.abs(x-.5)<.065&&dy>0?.42:1);
          c.beginPath();c.ellipse(x*w,y*h,r,r*.67,0,0,tau);c.fill();
        }
        layers.push({strip,center,phase:rand()*tau});
      }
    }
    drops=Array.from({length:settings.trails},()=>({x:rand(),phase:rand(),duration:5+rand()*6,length:20+rand()*42}));
    sky.points=Array.from({length:settings.stars},()=>{
      const y=rand()**1.5*.48;
      return [rand()*w,(rand()<.5?y:1-y)*h,(.4+rand()**4*2.2)*u,rand()*tau,1+rand()*2,Math.max(.06,1-y*2.5)];
    });
    draw(clock);
  }
  function draw(t){
    ctx.clearRect(0,0,w,h);
    for(let i=0;i<21;i++){
      const x=(i+.45*Math.sin(i*9+t*.15))*w/21;
      const beam=ctx.createLinearGradient(x-28*u,0,x+28*u,0);
      beam.addColorStop(0,'transparent');beam.addColorStop(.5,'#9facf40a');beam.addColorStop(1,'transparent');
      ctx.fillStyle=beam;ctx.globalAlpha=.45+.3*Math.sin(i+t*.4);
      ctx.fillRect(x-28*u,0,56*u,h);
    }
    for(const {strip,center,phase} of layers){
      ctx.globalAlpha=.79+.16*Math.sin(t*1.25+phase);
      ctx.drawImage(strip,Math.sin(phase+t*.18)*12*u,(center-.16)*h+Math.cos(phase+t*.35)*4*u);
    }
    ctx.fillStyle='#e5eaff';
    for(const [x,y,r,p,v,a] of sky.points){
      ctx.globalAlpha=a*(.42+.34*Math.sin(p+t*v));
      const cy=y+Math.sin(t*.32+p)*8*u;
      ctx.beginPath();ctx.arc(x,cy,r,0,tau);ctx.fill();
      if(r>1.6*u){ctx.globalAlpha*=.15;ctx.beginPath();ctx.arc(x,cy,r*2,0,tau);ctx.fill()}
    }
    for(const d of drops){
      const f=t/d.duration+d.phase, progress=f%1;
      const x=((d.x+Math.floor(f)*.618+progress*.055)%1)*w,y=progress*h,L=d.length*u;
      ctx.globalAlpha=.43*Math.sin(progress*Math.PI);
      const tail=ctx.createLinearGradient(x,y-L,x,y);
      tail.addColorStop(0,'transparent');tail.addColorStop(1,'#cbd4fa');
      ctx.strokeStyle=tail;ctx.lineWidth=u;
      ctx.beginPath();ctx.moveTo(x-L*.095,y-L);ctx.lineTo(x,y);ctx.stroke();
      ctx.beginPath();ctx.arc(x,y,1.85*u,0,tau);ctx.fill();
    }
    ctx.globalAlpha=1;
  }
  function frame(now){
    requestAnimationFrame(frame);
    if(now-last<1000/settings.fps-1)return;
    if(!sky.paused){clock+=Math.min(.1,(now-last)/1000)*settings.speed;draw(clock)}
    last=now;
  }
  resize();addEventListener('resize',resize);requestAnimationFrame(frame);
})();
