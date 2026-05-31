const texts = [
"AI & Data Science Student",
"Python Developer",
"Research Enthusiast",
"Best Paper Award Winner",
"Future Data Scientist"
];

let count = 0;
let index = 0;
let currentText = "";
let letter = "";

(function type(){

if(count === texts.length){
count = 0;
}

currentText = texts[count];

letter = currentText.slice(0, ++index);

document.getElementById("typing").textContent = letter;

if(letter.length === currentText.length){

count++;

index = 0;

setTimeout(type, 1500);

}else{

setTimeout(type, 100);

}

})();