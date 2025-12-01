// arithmetic e.g -,/,*,%,//,** 
const costOfBag=5000;
const costOfShoe=800;
//  calculate the total money spent 
let TotalMoneySpent=costOfBag + costOfShoe
let differenceExpenditure=costOfBag - costOfShoe
console.log(TotalMoneySpent,differenceExpenditure)
let x=9
let y=2
console.log(x%y);console.log(x/y);console.log(x**y)
console.log(Math.floor(x/y))
// assignment op e.g ==,+=,-=,*=,/=,%=,=
x=10 
y=2
console.log(x+=y) //x=x+y
console.log(x-=y) //x=x-y
console.log(x%=y) //x=x%y
// comparison op e.g ==,<,>,<=,>=,!=  
let james=20
let daniel=30
console.log(james==daniel)
console.log(james<daniel)
// console.log(james>daniel)
const michael=10
if(michael<20){
    console.log("enter class")
}else{
    console.log("he did not buy bag")
}
console.log(true & true) //the and operator is 
// true when both criteria are true  otherwise is a false
console.log(true & false)
console.log(false & false)
console.log(false & true)

color="red"
TotalSum=200
if(color=="blue" & TotalSum==200){
    console.log(color,TotalSum)
}
// or  
console.log(true | true)  // the or operator is true if either or 
// both criteria are true
console.log(true | false)
console.log(false | true)
console.log(false | false)
console.log("***************************")
color="red"
TotalSum=200
if(color=="blue" | TotalSum==200){
    console.log(color,TotalSum)
}
console.log("***************")
console.log(!(true))
console.log(!(false))