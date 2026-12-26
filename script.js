
// Task 1: Change Heading Text

let heading = document.getElementById("heading");

heading.innerText = "Welcome to JavaScript DOM";


// Task 2: Change Paragraph Text on Button Click

let paragraph = document.getElementById("myParagraph");

let changeTextBtn = document.getElementById("changeTextBtn");

changeTextBtn.onclick = function () {
    paragraph.innerText = "Paragraph text changed!";
};


// Task 3: Change Background Color on Button Click

let backgroundBtn = document.getElementById("backgroundBtn");

backgroundBtn.onclick = function () {
    document.body.style.backgroundColor = "lightblue";
};


// Task 4: Show Alert Message on Button Click

let alertBtn = document.getElementById("alertBtn");

alertBtn.onclick = function () {
    alert("DOM is working!");
};


// Task 5: Update Text Using Input Field

let userInput = document.getElementById("userInput");

let updateBtn = document.getElementById("updateBtn");

let outputParagraph = document.getElementById("outputParagraph");

updateBtn.onclick=  () =>{
    outputParagraph.innerText = userInput.value;
};
