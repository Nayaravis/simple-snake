const menuOptions = document.getElementsByClassName("option");
const gameSurface = document.createElement("div");
const gameRoot = document.getElementById("game-root");
const snake = document.createElement("div");

snake.classList.add("actor");

gameSurface.classList.add("game-surface");
gameSurface.id = "game-surface";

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
<div class="snake-bounding-box" id="bounding-box">

</div>
`

function changeSelection(option) {
    for (const menuOption of menuOptions) {
        menuOption.classList.remove("highlighted");
    };

    menuOptions[option].classList.add("highlighted");
}

function startNewGame(){
    let direction = "right";
    let previousDirection = "right";
    gameRoot.appendChild(gameSurface);
    document.getElementById("end-game-btn").addEventListener("click", () => window.location.reload())
    const scoreDisplay = document.getElementById("score-display");
    const boundingBox = document.getElementById("bounding-box");
    //calculate random starting postion
    const boxRect = boundingBox.getBoundingClientRect();
    const snakeHeight = snake.offsetHeight || 20; // fallback if not yet styled
    const minY = 0;
    const maxY = boxRect.height - snakeHeight;
    const startingY = Math.floor(Math.random() * (maxY - minY + 1)) + minY;     
    // Set snake position
    snake.style.top = `${startingY}px`;
    snake.style.left = `0px`;

    let position = {
        x: 0,
        y: startingY
    }

    if (document.getElementById("game-surface")) {
        document.addEventListener("keydown", (e) => {
            if (e.key == "ArrowUp" && direction !== "down") {
                direction = "up";
            } else if (e.key == "ArrowDown" && direction != "up") {
                direction = "down";
            } else if (e.key == "ArrowLeft" && direction != "right") {
                direction = "left";
            } else if (e.key == "ArrowRight" && direction != "left") {
                direction = "right";
            }
        })
    }

    boundingBox.appendChild(snake);

    function updatePosition() {
        setInterval(() => {
            switch (direction) {
                case "right":
                    position.x += 1;
                    break;
                case "left":
                    position.x -= 1;
                    break;
                case "up":
                    position.y -= 1;
                    break;
                case "down":
                    position.y += 1;
                    break;
            }
            snake.style.top = `${position.y}px`
            snake.style.left = `${position.x}px`
        }, 50 / 8)    
    }

    function updateScore(score) {
        scoreDisplay.innerText = `Score: ${score}`;
    }

    updatePosition()

}

function openSelection() {
    document.getElementById("menu").remove()
    // document.removeEventListener("keydown");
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