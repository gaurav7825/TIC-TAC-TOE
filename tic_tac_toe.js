
let boxes = document.querySelectorAll(".box");
let resetbtn = document.querySelector("#reset-btn");
let newgamebtn = document.querySelector("#new-btn");
let msgcontainer= document.querySelector(".msg-container")
let turno = true; //playerX, playerY

const winPatterns = [
          [0,1,2],
          [0,3,6],
          [0,4,8],
          [1,4,7],
          [2,5,8],
          [2,4,6],
          [3,4,5],
          [6,7,8],
          ];
alert("working:")
boxes.forEach((box) => {
    box.addEventListener("click",  () => {
        console.log("box was clicked:");
        if(turno){ //playerO
            box.innerText="0";
            turno=false;
        }else{ //PlayerX
            box.innerText="X";
            turno=true;
        }
        box.disabled=true; //to disable box 
        checkwinner();
    });
});

const showwinner = (winner) => {
    msg.innerText= `Congratulations, winner is ${winner}`;
    msgcontainer.classList.remove("hide");
}

const checkwinner = () => {
    for(let pattern of winPatterns){
        let pos1val = boxes[pattern[0]].innerText;
        let pos2val = boxes[pattern[1]].innerText;
        let pos3val = boxes[pattern[2]].innerText;

        if(pos1val != "" && pos2val != "" && pos3val != ""){
            if(pos1val === pos2val && pos2val === pos3val){
                console.log("winner:", pos1val);
                showwinner(pos1val);
            }
        }
    }
}


const resetgame = () =>{

}
