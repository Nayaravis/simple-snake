const menuOptions = document.getElementsByClassName("option");

let currentOption = 0;

function changeSelection(option) {
    for (const menuOption of menuOptions) {
        menuOption.classList.remove("highlighted");
    };

    menuOptions[option].classList.add("highlighted");
}

function openSelection() {
    document.getElementById("menu").remove()
    switch (currentOption){
        case 0:
            console.log("Starting new game...");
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