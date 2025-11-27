let gameseq=[];
let userseq=[];

btns = ["red","yellow","green","purple"];

let started = false;
level = 0;

let h2 = document.querySelector("h2");

document.addEventListener("keypress",function(){
    if(started==false){
        console.log("game is started");
        started = true;
        levelup();
    }
});

function btnflash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },250)
}

function userflash(btn){
    btn.classList.add("userflash");
    setTimeout(function(){
        btn.classList.remove("userflash");
    },250)
}

function levelup(){
    userseq = [];
    level++;
    h2.innerText=`level ${level}`

    //code for random color choose
    let randInd = Math.floor(Math.random()*3);
    let randColor = btns[randInd];
    gameseq.push(randColor);
    console.log(gameseq);
    let randBtn = document.querySelector(`.${randColor}`)

    btnflash(randBtn);
}
 function checkans(idx){
    if(userseq[idx]===gameseq[idx]){
        if(userseq.length==gameseq.length){
            setTimeout(levelup,1000);
        }
    }
    else{
        h2.innerHTML=`Game Over!ypur score was <b>${level}</b> try again, <br>press anykey to start`;
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor="white";
        },150);
        reset();
    }
 }
function btnpress(){
    console.log(this);
    let btn = this;
    userflash(this);

    usercolor = btn.getAttribute("id");
    userseq.push(usercolor);
    checkans(userseq.length-1);
}
let allbtns = document.querySelectorAll(".btn");
for (let btn of allbtns) {
    btn.addEventListener("click", btnpress);
}
function reset(){
    started=false;
    gameseq=[];
    userseq=[];
    level=0;
}

