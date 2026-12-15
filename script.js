// Select HTML Elements
const selectBox = document.querySelector(".select-box"),
selectXBtn = selectBox.querySelector(".playerX"),
selectOBtn = selectBox.querySelector(".playerO"),
playBoard = document.querySelector(".play-board"),
allBox = document.querySelectorAll("section span"),
players = document.querySelector(".players"),
resultBox = document.querySelector("result-box"),
wonText = document.querySelector(".won-text"),
replayBtn = resultBox.querySelector("button");

// Start Window
window.onload = ()=>{

    for (let i = 0; i < allBox.length; i++){
        allBox[i].setAttribute("onclick", "clickedBox(this)");
    }

    selectXBtn.onclick = ()=>{
        selectBox.classList.add("hide");
        playBoard.classList.add("show");
    }

    selectOBtn.onclick = () => {
        selectBox.classList.add("hide");
        playBoard.classList.add("show");
        players.setAttribute("class", "players active player");
    }
}

// Player Icons and Sign
let playerXIcon = "fas fa-times";
let playerOIcon = "far fa-circle";
let playerSign = "X";
let runBot = true;

// Clicked Box Function
function clickedBox(element) {

    if (players.classList.contains("player")) {
        playerSign = "O";
        element.innerHTML = `<i class="${playerOIcon}"></i>`;
        players.classList.add("active");
        playerSign = "O";
        element.setAttribute("id", playerSign);
    }else{
        element.innerHTML = `<i class="${playerXIcon}"></i>`;
        players.classList.add("active");
        element.setAttribute("id", playerSign);
    }
    playBoard.computedStyleMap.pointerEvents = "none";
    element.style.pointerEvents = "none";
    let randomDelayTime = ((Math.random() * 1000) +200).toFixed();
    setTimeout(() =>{
        bot(runBot);
    }, randomDelayTime);
}


//Bot Function

function bot(runBot) {
    if(runBot){
        playerSign = "0";
        let array = [];
        for (let i = 0; i < allBox.length; i++) {
            if (allBox[i].childElementCount == 0) {
                array.push(i);
            };
        }
        let randomBox = array[Math.floor(Math.random() * array.length)];
        if (array.length > 0) {
           if (players.classList.contains("player")) {
                 allBox[randomBox].innerHTML = `<i class="${playerXIcon}"></i>`;
                 players.classList.remove("active");
                 playerSign = "X";
                 allBox[randomBox].setAttribute("id", playerSign);
            }else{
                allBox[randomBox].innerHTML = `<i class="${playerOIcon}"></i>`;
                 players.classList.remove("active");
                 allBox[randomBox].setAttribute("id", playerSign);
            }
            allBox[randomBox].style.pointerEvents = "none";
            playBoard.style.pointerEvents = "auto";
            playerSign = "X";
        }
    }
}

//Winnner
function getClass(idname){
    return document.querySelector(".box" + idname).id;
}

//  Select Winner Function