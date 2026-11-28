let boxes=document.querySelectorAll(".box");
let turn=true;
let newbtn=document.querySelector("button");
let msg= document.querySelector("#msg");
let newContainer = document.querySelector(".new-container");
let gameOver = false;
let resetBtn=document.querySelector("#restart");

const enableBtn=()=>{
    for( let box of boxes){
        box.innerText=("");
        box.disabled=false;
    }
}
const resetgame=()=>{
    gameOver = false;
    let turn = true;
    newContainer.classList.add("hide");
    enableBtn();
};
const newgame=()=>{
    gameOver = false;
    let turn=true;
    newContainer.classList.add("hide");
    enableBtn();
};

newbtn.addEventListener("click", newgame);

resetBtn.addEventListener("click", resetgame);


let winPatterns=[[0,1,2],[0,3,6],[0,4,8],[1,4,7],[2,4,6],[2,5,8],[3,4,5],[6,7,8]];
boxes.forEach((box) =>{
    box.addEventListener("click",()=>{
        if (gameOver) {
    return;
}
if(turn){
    box.innerText="O";
    turn=false;
}else{
    box.innerText="X";
    turn=true;
}
box.disabled=true;
checkWinner();
    });
});
const winningMsg=(winner)=>{
    msg.innerText = (`Congratulations, Winner is ${winner}`);
    newContainer.classList.remove("hide");
}
const checkWinner =() =>{
    for(let pattern of winPatterns){
        let pos1val = boxes[pattern[0]].innerText;
        let pos2val = boxes[pattern[1]].innerText;
        let pos3val = boxes[pattern[2]].innerText;

        if(pos1val !="" && pos2val !="" && pos3val !=""){
            if(pos1val === pos2val && pos2val === pos3val){
                console.log("Winner",pos1val);
                winningMsg(pos1val);
                gameOver=true;
            }
        }
    }
}






