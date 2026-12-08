/*
JS FUNDAMENTALS 
JS Fundamentals over variabelen, operations en functions.
*/

//Week 1
//Programming User Interaction

// Stap 1
// 1. Selecteer de button waarmee ik mijn menu open
let showMoreButton = document.querySelector('.show-more');

// Stap 2
// 2. Wacht tot iemand erop klikt
showMoreButton.addEventListener('click', function() {

    // Stap 3
    // 3. Verander de class van mijn info, zodat deze zichtbaar wordt
    document.querySelector('.info').classList.add('info-visible');
});


//JS FUndamentals - Introduction

//Variables
let age = 21
let temperature = 20

//Anatomy of variable declarations
let age = 21
/*
If we break this down, there are 4 things happening here:
let
age
=
21
*/
//Variable names
//Variable value

//Define a variable
//let

//JS FUndamentals - Basic Operations
//Next age
let year = 2020
let nextDecade = year + 10
//Addition & multiplication
let a = 5
let b = 2
let product = a * b

let dollars = 2
let cents = 100
let amount = dollars * cents

//JS FUndamentals - Introduction to functions

function double(number) {
    return number * 2
}

sum(1, 3) // 4
sum(2, 4) // 6
sum(6, 3) // 9

//Parameters
//Multiple parameters
function add(a, b) {
    return a + b
}

//Arguments

//variable scope
// number is NOT defined here
function double(number) {
    // number can only be used INSIDE this function
    return number * 2
}
// number is NOT defined here

//total
function sum(x, y) {
    return x + y
}
let total = sum(10,20)
