const dis=document.getElementById('dis');
const keypad=document.getElementById('keypad');
function display(a){
 if(a.target.closest('button')){
     if(a.target.closest('button').dataset.val){
         dis.value +=a.target.closest('button').dataset.val;
          }
    }
}
keypad.addEventListener('click',display);