let userscore=document.querySelector("#user-score");
let compscore=document.querySelector("#computer-score");
let stone=document.querySelector("#rock");
let paper=document.querySelector("#paper");
let scissor=document.querySelector("#scissors");
let playbtn=document.querySelector("#msg");
let reset=document.querySelector("button");

let choices=["rock","paper","scissor"];
let winner=[
    ["paper","rock"],
    ["scissor","paper"],
    ["rock","scissor"]
];


const randomno=()=>{
 return choices[Math.floor(Math.random()* choices.length)];
};

const checkWinner=(userinput)=>{
    if(userinput===compinput){
             playbtn.innerText="It was draw";
            playbtn.style.backgroundColor="black";   
            return;
    }
    winner.forEach((win)=>{
        if(userinput===win[0] && compinput===win[1]){
            userscore.innerText=parseInt(userscore.innerText)+1;
            playbtn.innerText=`You won! ${userinput} beats ${compinput}`;
            playbtn.style.backgroundColor="green";
            return;
        }
        else if(compinput===win[0] && userinput===win[1]){
            compscore.innerText=parseInt(compscore.innerText)+1;
            playbtn.innerText=`You lost.${compinput} beats ${userinput}`;
            playbtn.style.backgroundColor="#b0413e";
            return;
        }
    });
}


let compinput;
let userinput;

stone.addEventListener("click",()=>{
    compinput=randomno();
    userinput="rock";
    checkWinner(userinput);

});

paper.addEventListener("click",()=>{
    compinput=randomno();
    userinput="paper";
    checkWinner(userinput);

});

scissor.addEventListener("click",()=>{
    compinput=randomno();
    userinput="scissor";
    checkWinner(userinput);

});


reset.addEventListener("click",()=>{
    userscore.innerText="0";
    compscore.innerText="0";
    playbtn.innerText="Play Your Move";
    playbtn.style.backgroundColor="rgb(5, 89, 41)";
});



























