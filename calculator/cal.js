const dis=document.getElementById('dis');
const keypad=document.getElementById('keypad');
let b=0;
function display(a){
 if(a.target.closest('button')){
     if(a.target.closest('button').dataset.val!='0' && a.target.closest('button').dataset.val!='00'){
         dis.value +=a.target.closest('button').dataset.val;
         b++;
          }
     if((a.target.closest('button').dataset.val=='0' || a.target.closest('button').datset.val=='00') && b>0){
       dis.value+=a.target.closest('button').dataset.val;
     }
    }
}
keypad.addEventListener('click',display);