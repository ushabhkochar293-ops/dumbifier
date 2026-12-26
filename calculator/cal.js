const dis=document.getElementById('dis');
const keypad=document.getElementById('keypad');
let b=0;
function display(a){
 if(a.target.closest('button')){
     if(a.target.closest('button').dataset.val!='0' && a.target.closest('button').dataset.val!='00' && (a.target.closest('button').dataset.val!='.' || b>0)){
         dis.value +=a.target.closest('button').dataset.val;
         b++;
          }
      else if(a.target.closest('button').dataset.val=='.' && b==0){
        dis.value+='0.'
        b++;
     }     
     else if((a.target.closest('button').dataset.val=='0' || a.target.closest('button').dataset.val=='00') && b>0){
       dis.value+=a.target.closest('button').dataset.val;
     }
    }
}
keypad.addEventListener('click',display);