let boxs=document.querySelectorAll(".box")
let restbtn=document.querySelector("#reset-btn")
let turnO= true;  //playerX playerY
let newgamebtn=document.querySelector("#new-btn")
let msgContainer=document.querySelector(".msg-container")
let msg=document.querySelector("#msg")

const winPatterns=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];

boxs.forEach((box)=>{
    box.addEventListener("click",(evt)=>{
        console.log("box was clicked")
        if (turnO=== true){
            box.innerText="O"
            turnO=false;
        } 
        else {
            box.innerText="X"
            turnO=true;
        }
        box.disabled=true;
        checkWinner();
    });

});
const disabledboxs=(()=>{
    for (let box of boxs){
        box.disabled=true;

    }

});
const showWinner=(winner)=>{
    msg.innerText=`Congrats Winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disabledboxs();
}

const checkWinner=()=>{
    for (let pattern of winPatterns){
            let pos1Val= boxs[pattern[0]].innerText;
            let pos2Val= boxs[pattern[1]].innerText;
            let pos3Val= boxs[pattern[2]].innerText;

            if(pos1Val!=""&& pos2Val!="" && pos3Val!=""){
                if (pos1Val === pos2Val && pos2Val === pos3Val){
                    console.log("winner",pos1Val)
                    showWinner(pos1Val); 
                    return;

                }
            }
    }

};