const menuOptions = document.getElementsByClassName("option");
const gameSurface = document.createElement("div");
const gameRoot = document.getElementById("game-root");
gameSurface.classList.add("game-surface");

let score = 0;
let currentOption = 0;

gameSurface.innerHTML = `
<div class="in-game-header">
    <div id="end-game-btn">
        <img src="/assets/close.svg" alt="end game" title="End Game">
    </div>
    <div>
        <p id="score-display">Score: ${score}</p>
    </div>
</div>
<div class="snake-bounding-box">

</div>
`

function changeSelection(option) {
    for (const menuOption of menuOptions) {
        menuOption.classList.remove("highlighted");
    };

    menuOptions[option].classList.add("highlighted");
}

function startNewGame(){
    gameRoot.appendChild(gameSurface);
    document.getElementById("end-game-btn").addEventListener("click", () => window.location.reload())
    const scoreDisplay = document.getElementById("score-display");
    function updateScore(score) {
        scoreDisplay.innerText = `Score: ${score}`;
    }

}

function openSelection() {
    document.getElementById("menu").remove()
    switch (currentOption){
        case 0:
            startNewGame();
            break;
        case 1:
            console.log("Opening scores list");
            break;
    }
}

if (document.getElementById("menu")) {
    // key navigation
    document.addEventListener("keydown", (e) => {
        if (e.key === "ArrowUp") {
            if (currentOption !== 0) {
                currentOption -= 1;
                changeSelection(currentOption);
            } else {
                currentOption = 0;
                changeSelection(currentOption);
            }
        } else if (e.key === "ArrowDown") {
            if (currentOption != menuOptions.length - 1) {
                currentOption += 1;
                changeSelection(currentOption);
            } else {
                currentOption = (menuOptions.length - 1);
                changeSelection(currentOption);
            }
        } else if(e.key === "Enter") {
            openSelection();
        }
    })
}