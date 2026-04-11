const GRID_CONTAINER_SIZE = 640;
const DEFAULT_GRID_ROWS = 16;

const $ = document.querySelector.bind(document)
const $$ = document.querySelectorAll.bind(document)

const gridContainer = $("#gridContainer");
const newGridButton = $("#newGridButton");

generateGrid(DEFAULT_GRID_ROWS);
newGridButton.addEventListener("click", resetGrid);

function generateGrid(gridRows) {
    // Removes all squares from the grid, if any are already present.
    gridContainer.textContent = "";

    const squarePixelDimension = GRID_CONTAINER_SIZE / gridRows + "px";

    for (let xCount = 0; xCount < gridRows; xCount++) {
        for (let yCount = 0; yCount < gridRows; yCount++) {
            const gridSquare = document.createElement("div");
            gridSquare.style.border = "1px solid black";
            gridSquare.style.height = squarePixelDimension;
            gridSquare.style.width = squarePixelDimension;
            gridContainer.appendChild(gridSquare);
            gridSquare.addEventListener("mouseover", darkenSquare);
        }
    }
}

function darkenSquare(event) {
    event.target.style.backgroundColor = "black";
}

function resetGrid(event) {
    event.preventDefault();
    const promptAnswer = prompt("Please type in a (positive integer) number of squares, from 1 - 100, make sure your mouse is outside of the grid, then press enter. (These extra steps help to avoid unintentional drawing.)");

    if (!Number.isInteger(+promptAnswer)) {
        alert("The value you entered was not an integer. Please try again.");
    } else if (promptAnswer < 1 || promptAnswer > 100) {
        alert("You entered a value outside of 1-100. Please try again.");
    } else {
        generateGrid(+promptAnswer);
    }
}