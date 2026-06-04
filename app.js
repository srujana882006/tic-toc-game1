let popup = document.getElementById("popup");
let game = document.getElementById("game");

document.getElementById("yesBtn").addEventListener("click", () => {
    popup.style.display = "none";
    // Game starts
});

document.getElementById("noBtn").addEventListener("click", () => {

   let te= document.body.innerHTML = "<h1>Game Cancelled</h1>";
    
});

document.getElementById("yesBtn").addEventListener("click", () => {
    popup.style.display = "none";
    game.style.display = "block";
});


let boxes=document.querySelectorAll(".box");

let reset=document.querySelector(".reset");
let newbutton=document.querySelector(".newbutton");
let msgContainer=document.querySelector(".msg_container");
let msg=document.querySelector(".msg");


let player0=true;
let count=0;
let winnerFound=false;

const posWinner=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];

const resetGame=()=>{
    count=0;
    player0=true;
    enableBoxes();
    msgContainer.classList.add("hide");

};



boxes.forEach((box)=>{
    box.addEventListener("click",()=>{

        count++;
        
        if(player0){
            box.innerText="0";
            player0=false;
        }
        else
        {
            box.innerText="X";
            player0=true;
        }

     box.disabled=true;
     checkWinner();

    });
});

const disableBoxes=()=>{
    for(box of boxes){
        box.disabled=true;
    }
};

const enableBoxes=()=>{
    for(box of boxes){
        box.disabled=false;
        box.innerText="";
    }
};

const showWinner=(winner)=>{

    winnerFound=true;
    
    msg.innerText=`Congratulations!!winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disableBoxes();
    

};


const checkWinner=()=>{
    winnerFound=false;

    for(let pattern of posWinner)
    {

        let pos1val=boxes[pattern[0]].innerText;
        let pos2val=boxes[pattern[1]].innerText;
        let pos3val=boxes[pattern[2]].innerText;

        if(pos1val !=""&& pos1val !="" && pos1val !="")
        {
            if(pos1val===pos2val && pos2val===pos3val)
            {
               
              console.log("winner",pos1val);
              showWinner(pos1val);
              return;

            }
            
        }

       
    }

    if(count === 9)
    {
        msg.innerText = "Game Draw!!!\nNo Winner in this Game";
        msgContainer.classList.remove("hide");
    }

};

newbutton.addEventListener("click", resetGame);
reset.addEventListener("click", resetGame);



