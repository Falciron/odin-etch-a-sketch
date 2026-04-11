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

function generateGrid(gridRows) {
    // Ensures that users don't scuff their design during/after generation.
    disableEditing();

    // Removes all squares from the grid, if any are already present.
    gridContainer.textContent = "";

    const squarePixelDimension = GRID_CONTAINER_SIZE / gridRows + "px";

    for (let xCount = 0; xCount < gridRows; xCount++) {
        for (let yCount = 0; yCount < gridRows; yCount++) {
            const gridSquare = document.createElement("div");
            gridSquare.setAttribute("id", `gridSquare-${xCount}-${yCount}`);
            gridSquare.classList.add("gridSquare");
            gridSquare.style.border = "1px solid black";
            gridSquare.style.height = squarePixelDimension;
            gridSquare.style.width = squarePixelDimension;
            gridContainer.appendChild(gridSquare);
        }
    }
}

function darkenSquare(event) {
    if (event.target.id.startsWith("gridSquare")) {
        event.target.style.backgroundColor = "black";
    }
}

function resetGrid(event) {
    event.preventDefault();
    const promptAnswer = prompt("Please type in a (positive integer) number of squares, from 1 - 100.");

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