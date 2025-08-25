let gameSeq=[];
let userSeq=[];
let btns=["yellow","red","purple","green"];
let started=false;
 let level=0;
 let h2=document.querySelector('h2');
 
//  Step 1
 document.addEventListener('keypress',()=>{
    if(started==false){
        console.log('Game is started');
        started=true;
        levelUp();
    }
 });

//  Step 2
 function gameFlash(btn){
    btn.classList.add('flash');
      setTimeout(function(){
        btn.classList.remove('flash')
      },250)
 }
  function userFlash(btn){
    btn.classList.add('userFlash');
      setTimeout(function(){
        btn.classList.remove('userFlash')
      },250)
 }


 function levelUp(){
    userSeq=[];
level++;
     h2.innerText=`Level ${level}`;
    //  random button choose
    let randomIdx=Math.floor(Math.random()*3);
    let randomColor=btns[randomIdx];
    let randomBtn=document.querySelector(`.${randomColor}`);
    gameSeq.push(randomColor);
    console.log(gameSeq);
      gameFlash(randomBtn);
 }

function checkAns(idx){
    if(userSeq[idx]===gameSeq[idx]){
        
        if(userSeq.length==gameSeq.length){
           setTimeout(levelUp,1000);
        }
    } else{
        h2.innerHTML=`Game Over! Your score was <b>${level}<b> <br> Press any key to start`;
        document.querySelector('body').style.backgroundColor="red";
        setTimeout(function(){
 document.querySelector('body').style.backgroundColor="white";
        },150)
           

        reset();
    }
}


 //Step 3
 function btnPress(){
    let btn=this;
    userFlash(btn);
    userColor=btn.getAttribute("id");
    userSeq.push(userColor);
    checkAns(userSeq.length-1);
 }

 let allBtns=document.querySelectorAll('.btn');
  for(btn of allBtns){
    btn.addEventListener('click',btnPress)
  }

  function reset(){
    started=false;
    gameSeq=[];
    userSeq=[];
    level=0;
  }