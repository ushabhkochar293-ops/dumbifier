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