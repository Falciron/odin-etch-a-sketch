const $ = document.querySelector.bind(document)
const $$ = document.querySelectorAll.bind(document)

const gridContainer = $("#gridContainer");
const GRID_DIMENSION = 16;
for (let xCount = 0; xCount < GRID_DIMENSION; xCount++){
    for (let yCount = 0; yCount < GRID_DIMENSION; yCount++){
        const gridSquare = document.createElement("div");
        gridSquare.classList.add("gridSquare");
        gridSquare.style.border = "1px solid black";
        gridContainer.appendChild(gridSquare);
        gridSquare.addEventListener("mouseover",darkenSquare);
    }
}

function darkenSquare(event){
    event.target.style.backgroundColor = "black";
}