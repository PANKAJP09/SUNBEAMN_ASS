
let num = 0;

let count = document.getElementById("count");

let inc = document.getElementById("inc");
let dec = document.getElementById("dec");
let reset = document.getElementById("reset");
let positive = document.getElementById("positive");
let negative = document.getElementById("negative");
let zero = document.getElementById("zero");

function changeColor() {

    if(num > 0) {
        count.style.color = "green";
    }
    else if(num < 0) {
        count.style.color = "red";
    }
    else {
        count.style.color = "black";
    }
    positive.innerText = num > 0 ? num : 0;
    negative.innerText = num < 0 ? num : 0;
    zero.innerText = num == 0 ? 0 : 0;

}
inc.addEventListener("click", function() {
    num++;
    count.innerText = num;
    changeColor();

});

dec.addEventListener("click", function() {

    num--;
    count.innerText = num;
    changeColor();

});
reset.addEventListener("click", function() {

    num = 0;
    count.innerText = num;
    changeColor();

});
