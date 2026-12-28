const dis=document.getElementById('dis');
const keypad=document.getElementById('keypad');
let b=0;
let op=true;
let decuse=false;
let c=[];
let open=0;
function display(a){
 if(a.target.closest('button')){
     if (a.target.closest('button').dataset.val) {
     if(a.target.closest('button').dataset.val>='1'&&  a.target.closest('button').dataset.val<='9' ){
         dis.value +=a.target.closest('button').dataset.val;
         b++;
         op=true;
          }
      else if(a.target.closest('button').dataset.val=='.' && b==0){
         dis.value+='0.';
         b++;
         decuse=true;
          }
     else if( a.target.closest('button').dataset.val=='.' && decuse==false){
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
        else if(a.target.closest('button').dataset.val='('){
            dis.value+='(';
            open++;
            c.push(b);
            op=false;
            b=0;
            decuse=false;
        }
        else if(a.target.closest('button').dataset.val=')' && open>0 && op==true){
            dis.value+=')';
            open--;
            decuse=false;
        }
    }
    else{
        if(a.target.closest('button').dataset.action=='clear'){
        dis.value='';
        b=0;
        c=[];
        decuse=false;
        op=true;
        open=0;
        document.getElementById('pre').textContent = '';

     }
     else if(a.target.closest('button').dataset.action=='delete'){
         if(dis.value.slice(-1)=='.' && b==1){
             decuse=false;
             b=0;
             dis.value = dis.value.slice(0, -2);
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
     else if(dis.value.slice(-1) == '('){
         open--;
         if(c.length > 0){
             b = c.pop();
            }
         else{
             b = 0;
            }
         dis.value = dis.value.slice(0, -1);
        }
        else if(dis.value.slice(-1) == ')'){
         open++;
         dis.value = dis.value.slice(0, -1);
        }
     else{
            b--;
         dis.value=dis.value.slice(0,-1);
        }
     }
     else if(a.target.closest('button').dataset.action=='equals'){
         if(dis.value.slice(-1)=='('){
             dis.value=dis.value.slice(0,-1);
             open--;
            }
         if(dis.value.slice(-1)=='+' || dis.value.slice(-1)=='-' || dis.value.slice(-1)=='x' || dis.value.slice(-1)=='÷' ){
             dis.value=dis.value.slice(0,-1);
            }
         if (dis.value == ''){
             return;
            }
         while (open > 0){
             dis.value+=')';
             open--;
            }
         document.getElementById('pre').textContent = dis.value + ' =';
         let cal=dis.value[0];
         for(let i=1;i<dis.value.length;i++){
             if(dis.value[i]=='(' && ((dis.value[i-1]>='0' && dis.value[i-1]<='9')|| dis.value[i-1] == ')')){
                 cal+='x('
                }
             else if((dis.value[i]>='0' && dis.value[i]<='9')&& dis.value[i-1]==')'){
                 cal+='x'+dis.value[i]
                }
             else{
                cal+=dis.value[i];
             }
            }
         while(cal.includes('(')){
             let st = cal.lastIndexOf('(');
             let end = cal.indexOf(')', st);
             let ins = calculate(cal.slice(st + 1, end));
             cal = cal.slice(0, st) + ins + cal.slice(end + 1);
             }
         dis.value=String(calculate(cal));
         b=dis.value.length;
         c=[];
         decuse=dis.value.includes('.');
         op=true;
        }
    }
}
}
keypad.addEventListener('click',display);
function calculate(A){
 let nums=[];
 let ops=[];
 let num='';
 for(let i=0;i<A.length;i++){
    if((A[i]>='0' &&  A[i]<='9') || A[i]=='.' || (A[i]=='-' && num=='') ){
        num+=A[i];
    }
    else{
        nums.push(parseFloat(num));
        ops.push(A[i]);
        num='';
    }
 }
  nums.push(parseFloat(num));
  for(let i=0;i<ops.length;i++){
    if(ops[i]=='x' || ops[i]=='÷'){
        if (ops[i] == '÷' && nums[i + 1] == 0){
            return 'nuh uh mister';
        }
        else if(A.target.closest('button').dataset.val==')' && open >0 && op==true ){
            dis.vale +='(';
            open--;
            decuse=false;
        }
        else if( ops[i]=='x'){
         nums.splice(i, 2, nums[i]*nums[i+1]);
         ops.splice(i, 1);
         i--;
        }
        else{
            nums.splice(i, 2, nums[i]/nums[i+1]);
         ops.splice(i, 1);
         i--;
        }

    }
  }
  let t=nums[0];
  for( let i=0;i<ops.length;i++){
      if(ops[i]=='+'){
        t+=nums[i+1];
      }
      else{
        t-=nums[i+1];
      }
  }
  return Math.round(t*1e9)/1e9;
}