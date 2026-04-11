const GRID_CONTAINER_SIZE = 640;
const DEFAULT_GRID_ROWS = 16;

const $ = document.querySelector.bind(document)
const $$ = document.querySelectorAll.bind(document)

const gridContainer = $("#gridContainer");
const newGridButton = $("#newGridButton");
const editButton = $('#editButton');

generateGrid(DEFAULT_GRID_ROWS);
newGridButton.addEventListener("click", resetGrid);
editButton.addEventListener("click", toggleEditing);

const body = $("body");
body.addEventListener("keydown", (event) => {
    // Only respond to new key combinations, not continually pressed combinations.
    if (event.repeat) return;

    // React to the key combination Ctrl + Space.
    if (event.ctrlKey && event.key === " "){
        event.preventDefault();
        toggleEditing();
    }
});
    
function generateGrid(gridRows) {
    // Ensures that users don't scuff their design during/after generation.
    disableEditing();

    // Removes all squares from the grid, if any are already present.
    gridContainer.textContent = "";

    for (let rowCount = 0; rowCount < gridRows; rowCount++) {
        const gridRow = document.createElement("div");
        gridRow.classList.add("gridRow");

        for (let colCount = 0; colCount < gridRows; colCount++) {
            const gridSquare = document.createElement("div");
            gridSquare.setAttribute("id", `gridSquare-${rowCount}-${colCount}`);
            gridSquare.classList.add("gridSquare");
            gridSquare.style.backgroundColor = `rgb(${randColorIntensity()},${randColorIntensity()},${randColorIntensity()})`;
            gridSquare.style.opacity = 0;
            gridRow.appendChild(gridSquare);
        }

        gridContainer.appendChild(gridRow);
    }
}

function randColorIntensity() {
    return Math.floor(Math.random()*255);
}

function darkenSquare(event) {
    if (event.target.id.startsWith("gridSquare")) {
        event.target.style.opacity = +event.target.style.opacity + 0.1;
    }
}

function resetGrid(event) {
    event.preventDefault();
    const promptAnswer = prompt("Please enter your desired (positive integer) number of squares for the grid width and length, from 1 - 100.");

    if (!Number.isInteger(+promptAnswer)) {
        alert("The value you entered was not an integer. Please try again.");
    } else if (promptAnswer < 1 || promptAnswer > 100) {
        alert("You entered a value outside of 1-100. Please try again.");
    } else {
        generateGrid(+promptAnswer);
    }
}

function toggleEditing() {
    if (editButton.classList.contains("editingOff")) {
        enableEditing();
    } else {
        disableEditing();
    }
}

function disableEditing() {
    gridContainer.removeEventListener("mouseover", darkenSquare);
    editButton.textContent = "Editing: Disabled";
    editButton.classList.remove("editingOn");
    editButton.classList.add("editingOff");
}

function enableEditing() {
    gridContainer.addEventListener("mouseover", darkenSquare);
    editButton.textContent = "Editing: Enabled";
    editButton.classList.add("editingOn");
    editButton.classList.remove("editingOff");
}