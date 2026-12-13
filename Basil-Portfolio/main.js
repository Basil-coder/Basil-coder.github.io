const menu=document.querySelector('#menu'), links=document.querySelector('nav');
function toggle(open){
  links.classList.toggle('open',open);
  menu.setAttribute('aria-expanded',open);
}
menu.onclick=()=>toggle(!links.classList.contains('open'));
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape' && links.classList.contains('open')){toggle(false);menu.focus()}});
const clock=new Intl.DateTimeFormat('en-GB',{timeZone:'Africa/Johannesburg',hour:'2-digit',minute:'2-digit'});
function tick(){document.querySelector('time').textContent=clock.format(new Date())+' SAST'}
tick();
setInterval(tick,10000);
document.querySelector('#year').textContent=new Date().getFullYear();
const copy=document.querySelector('#copy');
copy.onclick=async()=>{
  const email=document.querySelector('[href^="mailto"]');
  try{await navigator.clipboard.writeText(email.href.slice(7));copy.textContent='Copied ✓'}
  catch{const range=document.createRange();range.selectNodeContents(email);const s=getSelection();s.removeAllRanges();s.addRange(range);copy.textContent='Email selected'}
  setTimeout(()=>copy.textContent='Copy email',2500);
};

// Original line studies for each project
document.querySelectorAll('canvas').forEach((canvas,index)=>{
  const c=canvas.getContext('2d'), color=['#69f5bb','#ae9bff','#72cbff'][index];
  c.translate(400,220);
  const glow=c.createRadialGradient(0,0,0,0,0,335);
  glow.addColorStop(0,color+'26');glow.addColorStop(1,color+'00');
  c.fillStyle=glow;c.fillRect(-400,-220,800,440);
  c.strokeStyle=c.fillStyle=color;
  if(index===0){
    for(let i=0;i<4400;i++){
      const z=1-i/2200,a=i*2.39996,r=Math.sqrt(1-z*z)*(150+18*Math.cos(a*4+z*6));
      const size=1.9+1.4*Math.sin(a);
      c.beginPath();c.arc(r*Math.cos(a),z*148+.34*r*Math.sin(a),size,0,Math.PI*2);c.fill();
    }
  }else if(index===1){
    for(let j=0;j<16;j++){
      c.save();c.translate(j*5-37,0);c.transform(.85,-.21,0,1,0,0);
      c.lineWidth=j===15?4:1.5;
      c.beginPath();c.moveTo(0,-160);c.quadraticCurveTo(80,-110,147,-110);c.bezierCurveTo(147,48,123,90,0,165);c.bezierCurveTo(-123,90,-147,48,-147,-110);c.quadraticCurveTo(-80,-110,0,-160);
      c.fillStyle=j===15?'#221f3b':'#16152a';c.fill();c.stroke();
      if(j===15){c.lineWidth=11;c.beginPath();c.moveTo(-58,-14);c.lineTo(-15,28);c.lineTo(64,-52);c.stroke()}
      c.restore();
    }
  }else{
    for(let j=0;j<60;j++){
      c.rotate(Math.PI/30);
      c.lineWidth=j%5?2:5;
      c.beginPath();c.moveTo(0,-160);c.lineTo(0,j%5?-150:-137);c.stroke();
    }
    c.lineWidth=3;c.beginPath();c.arc(0,0,126,0,Math.PI*2);c.stroke();
    c.lineWidth=9;c.beginPath();c.arc(0,-25,38,Math.PI,2*Math.PI);c.stroke();
    c.beginPath();c.roundRect(-63,-25,126,96,14);c.fill();
    c.fillStyle='#102333';c.beginPath();c.arc(0,15,14,0,Math.PI*2);c.fill();c.fillRect(-5,17,10,28);
  }
});
