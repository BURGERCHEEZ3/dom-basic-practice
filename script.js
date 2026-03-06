console.log("Script started")

function changeColor(){
    console.log("click");
    let size = document.getElementById("poem");
    let color = prompt("Enter the new color");
    size.style.color = color;
}

function changeFont(){
    console.log("click");
    let size = document.getElementById("poem");
    let font = prompt("Enter the new font size");
    size.style.fontSize = font;
}

function changePoem(){
    console.log("click");
    let size = document.getElementById("poem");
    let poem = prompt("Enter the new poem");
    size.innerText = poem;
}