const dis=document.getElementById('dis');
const keypad=document.getElementById('keypad');
let b=0;
let op=true;
let decuse=false;
let c=[];
let open=true;
function display(a){
 if(a.target.closest('button')){
     if (a.target.closest('button').dataset.val) {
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
          b++;
           if(a.target.closest('button').dataset.val=='00'){
             b++;
            }
         }
     else if((a.target.closest('button').dataset.val=='+' || a.target.closest('button').dataset.val=='-' || a.target.closest('button').dataset.val=='x' || a.target.closest('button').dataset.val=='÷') && b>0 && op){
         dis.value+=a.target.closest('button').dataset.val;
         decuse=false;
         c.push(b);
         b=0;
         op=false;
        }  
    }
    else{
        if(a.target.closest('button').dataset.action=='clear'){
        dis.value='';
        b=0;
        c=[];
        decuse=false;
        op=true;
        open=true;
     }
     else if(a.target.closest('button').dataset.action=='delete'){
         if(dis.value.slice(-1)=='.' && b==1){
              decuse=false;
             b=0;
             dis.value='';
            }
            else if(dis.value.slice(-1)=='+' || dis.value.slice(-1)=='-' || dis.value.slice(-1)=='x' || dis.value.slice(-1)=='÷'){
             op=true;
             if(c.length>0){
             b=c.pop();
            }
           else{
             b=0;
            }
         dis.value=dis.value.slice(0,-1)
        }
     else if(dis.value.slice(-1)=='.'){
         b--;
         dis.value=dis.value.slice(0,-1);
         decuse=false;
        }
     else if( dis.value.slice(-1)=='('){
            open=true;
            if(c.length>0){
                b=c.pop();
            }
            else{
                b=0;
            }
            dis.value=dis.value.slice(0,-1);
        }
     else if(dis.value.slice(-1)==')'){
         open=false;
         dis.value=dis.value.slice(0,-1);
        }
     else{
            b--;
         dis.value=dis.value.slice(0,-1);
        }
     }
     else if(a.target.closest('button').dataset.action=='parens'){
        if(open){
            dis.value+='(';
            open=false;
            c.push(b);
            op=false;
            b=0;
            decuse=false;

        }
        else if(open==false && op==true){
            dis.value+=')';
            open=true;
            decuse=false;
            
        }
     }
    }
}
}
keypad.addEventListener('click',display);