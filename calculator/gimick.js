const cal=document.getElementById('cal');
const knob=document.getElementById('knob')
const leds=document.getElementById('leds')
const m=['std','sci','cnv'];
function select(a){
 knob.dataset.mode=a;
 cal.classList.remove('mode-std','mode-sci','mode-cnv');
 cal.classList.add('mode-'+a);
 document.querySelector('.led.rn').classList.remove('rn');
 document.querySelector('.led[data-mode='+a+']').classList.add('rn');
 playSound('knob');
}
function cyc(){
  select(m[(m.indexOf(knob.dataset.mode) + 1) % 3]);
}
function lid(a){
 if(a.target.closest('.led')){
    select(a.target.closest('.led').dataset.mode);
 }
}
knob.addEventListener('click', cyc);
leds.addEventListener('click', lid);
const thmbtn =document.getElementById('thm-btn');
const sndbtn =document.getElementById('snd-b')
let chup=false;
if (localStorage.getItem('calcTheme') == 'light') {
  document.body.classList.add('light');
}
function tt(){
    document.body.classList.toggle('light');
    if (document.body.classList.contains('light')) {
     localStorage.setItem('calcTheme', 'light');
    }
     else {
         localStorage.setItem('calcTheme', 'dark');
        }
    playSound('flash');
}

function ts(){;
    sndbtn.classList.toggle('on',chup);
    chup=!chup;
    playSound('slide', true);
}
thmbtn.addEventListener('click',tt);
sndbtn.addEventListener('click', ts);

const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function playSound(type, force) {
  if (chup && !force) return;
  if (audioCtx.state === 'suspended') audioCtx.resume();




const n = audioCtx.currentTime;
const o = audioCtx.createOscillator();
const g = audioCtx.createGain();
o.connect(g);
g.connect(audioCtx.destination);
if(type=='key'){
    o.type='triangle';
    o.frequency.setValueAtTime(320,n)
    o.frequency.exponentialRampToValueAtTime(75,n +0.045);
    g.gain.setValueAtTime(0.32,n);
    g.gain.exponentialRampToValueAtTime(0.001,n+ 0.045);
    o.start(n);
    o.stop(n+0.045)

}
else if(type=='knob'){
    for( let i=0;i<5;i++){
        let t=n+i*0.028;
        let to=audioCtx.createOscillator();
        let tg=audioCtx.createGain();
        to.connect(tg);
        tg.connect(audioCtx.destination);
     to.type='square';
     to.frequency.setValueAtTime(1250+i*160,t);
     to.frequency.exponentialRampToValueAtTime( 280,t+0.014);
    
     tg.gain.setValueAtTime(0.16,t);
     tg.gain.exponentialRampToValueAtTime(0.001,t+0.014);

     to.start(t);
     to.stop(t+0.014);

    }

}
else if( type=='flash'){
    o.type='sine';
    o.frequency.setValueAtTime(520,n);
    o.frequency.setValueAtTime(880,n+0.025);
    g.gain.setValueAtTime(0.22,n);
    g.gain.exponentialRampToValueAtTime(0.001,n+0.06);
    o.start(n);
    o.stop(n+0.06);
}
else if(type== 'slide'){
    o.type='sawtooth';
      if (chup) {
      o.frequency.setValueAtTime(420, n);
      o.frequency.linearRampToValueAtTime(220, n + 0.035);
    } else {
      o.frequency.setValueAtTime(280, n);
      o.frequency.linearRampToValueAtTime(620, n + 0.035);
    }
    g.gain.setValueAtTime(0.15, n);
    g.gain.exponentialRampToValueAtTime(0.001, n+ 0.035);
    o.start(n);
    o.stop(n + 0.035);



}
}
function key(a){
   if (a.target.closest('.k')) {
       playSound('key');
    }
}
cal.addEventListener('click', key);