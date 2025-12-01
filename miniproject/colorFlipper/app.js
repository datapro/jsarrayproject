const colors = [
    "red",
    "green",
    "blue",
    "pink",
    "#f1f5f2",
    "#cdf2dd"
]

const btn = document.getElementById("btn")
const color = document.querySelector(".color")
btn.addEventListener("click", function () {
    // console.log(Math.floor(Math.random() * colors.length))
    const random = getReandom()
    console.log(random)
    document.body.style.backgroundColor = colors[random]
    color.textContent = colors[random]
})



function getReandom() {
    return Math.floor(Math.random() * colors.length)
}