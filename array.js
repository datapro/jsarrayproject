// let names = [
//     "Tomiwa",
//     "Tunde",
//     "Michael",
//     "David",
//     "Victor",
// ];
// console.log(names, names[0])
// // index

// console.log(names)
// console.log(names.pop())
// console.log(names.shift())
// console.log(names.length  -  1)

// for(let i=0;i<names.length;i++){
//     console.log(names[i])
//     document.querySelector(".array").innerHTML+=names[i] + "<br>"
// }
// console.log(typeof(names))

// const colors = ["red", "green", "blue", "yellow", "pink", "white"]
// colors.forEach(function (d, i, arr) {
//     document.querySelector('.foreach').innerHTML = i + " :" + d + ": " + arr + "<br>"
// })

// console.log(colors)
// console.log(colors.join())
// str=colors.join()
// console.log(str)
// console.log(typeof(str))
// console.log(str.split(""))
// const address="23 adebayo roaad ado-ekiti"
// arr=address.split("")
// console.log(arr)
// console.log(typeof(arr))
// // array merge 
// console.log(names.concat(colors))

// console.log(names.indexOf("Tundeetetety"))
// console.log(names.includes("Tunde"))
// console.log(names.splice(0, 4))
// names[0] = "joseph"
// console.log(names)
const navToggle = document.querySelector('.nav-toggle')
const links = document.querySelector('.links')
navToggle.addEventListener("click", function () {
    // console.log('hello')
    // console.log(links.classList.contains('datapro'))
    // Method 1
    // if (links.classList.contains('show-links')) {
    //     links.classList.remove('show-links')
    // } else {
    //     links.classList.add('show-links')
    // }

    // method2 
    links.classList.toggle('show-links')

})

const images = [
    'f1.jpg',
    'f2.jpg',
    'f3.webp',
    'f4.webp',
    'f5.webp',
    'f6.jpeg',
]
const imgContainer = document.createElement('div')
imgContainer.style.display = "flex";
imgContainer.style.flexWrap = 'wrap';

images.forEach(function (image) {
    const imgElement = document.createElement("img")
    imgElement.src = image
    imgElement.alt = "image"
    imgElement.style.width = '200px'
    imgElement.style.margin = '10px'
    imgContainer.appendChild(imgElement)
})



document.body.appendChild(imgContainer)