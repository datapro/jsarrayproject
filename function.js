// types of function 
// user define function 
// built function 
// user define function 
// conventional function 
// arrow function


// conventional function 

// function add(){
//     statetement(s)
// }
// arrow function

// const add=()=>{
//     statement(s)
// }

function Operation() {
    let a = 20
    let b = 30
    let Greet = "Hello Class"
    let c = a + b
    let d = a - b
    let e = a * b
    let f = a % b
    let g = a ** b
    return Greet + " " + c + " " + d + " " + e
}

console.log(Operation())

Opp = () => {
    let a = 20
    let b = 30
    let Greet = "Hello Class"
    let c = a + b
    let d = a - b
    let e = a * b
    let f = a % b
    let g = a ** b
    return Greet + " " + c + " " + d + " " + e
}
console.log(Opp())

// a function with parament 
function sayHello(name) {
    let d = " good morning class Mr " + name
    return d
}
document.querySelector('.show').innerHTML = sayHello("Victor")

console.log(sayHello("Tunde"))

function Products(num1, num2, num3) {
    return num1 * num2 * num3
}

console.log(Products(20, 3, 5))

function Hi(name = "james") {
    return name
}

console.log(Hi("Mercy"))
console.log(Hi())