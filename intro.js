console.log(2+2)
console.log("Hello World")
// document.write("hi")
console.log("Learning Javascript")
document.getElementById('demo').innerHTML="Learning Javascript"
document.getElementById('demo').style.backgroundColor="red"
document.getElementById('demo').style.color="white"
document.getElementById('demo').style.fontSize="50px"

document.querySelector(".img").src="thumbnail-2.webp"
// document.querySelector(".img").style.borderRadius="50%"
// var or let or const 
let name="tomide"
var address="adebayo"
const state="Ekiti"
// state="Oyo"
name="Mickael"
address="ikeja lagos"
console.log(name, address,state);

// variable type 
// Number
let num1=30.98854848548548438434; let num2=40; let num3=50; 
let num4=20; let num5=6;
let avg=(num1 + num2 +num3 + num4 + num5)/5
console.log(avg, typeof(num1))

console.log(Math.sin(30))
r=parseInt(prompt("Enter your Radius here: "))
let areeOfCircle=Math.PI * r**2
console.log(areeOfCircle)
// string 50
document.querySelector('.average').textContent="the average of five number is: " + avg
document.querySelector('#area').textContent="the area of a circle is : " + areeOfCircle
// boolean 
// array 
// null
