const dis=document.getElementById('dis');
const keypad=document.getElementById('keypad');
let b=0;
let op=true;
let decuse=false;
function display(a){
 if(a.target.closest('button')){
     if(a.target.closest('button').dataset.val=='1' || a.target.closest('button').dataset.val=='2' || a.target.closest('button').dataset.val=='3' || a.target.closest('button').dataset.val=='4' || a.target.closest('button').dataset.val=='5' || a.target.closest('button').dataset.val=='6' || a.target.closest('button').dataset.val=='7' || a.target.closest('button').dataset.val=='8' || a.target.closest('button').dataset.val=='9'  ){
         dis.value +=a.target.closest('button').dataset.val;
         b++;
         op=true;
          }
      else if(a.target.closest('button').dataset.val=='.' && b==0){
         dis.value+='0.';
         b++;
         decuse=true;
          }
     else if( a.target.closest('button').dataset.val=='.' && !decuse){
         dis.value+='.';
         b++;
         decuse=true;
        }
     else if((a.target.closest('button').dataset.val=='0' || a.target.closest('button').dataset.val=='00') && b>0){
          dis.value+=a.target.closest('button').dataset.val;
         }
     else if((a.target.closest('button').dataset.val=='+' || a.target.closest('button').dataset.val=='-' && a.target.closest('button').dataset.val=='x' && a.target.closest('button').dataset.val=='÷') && b>0 && op){
         dis.value+=a.target.closest('button').dataset.val;
         decuse=false;
         b=0;
         op=false;
     }  
    }
}
keypad.addEventListener('click',display);