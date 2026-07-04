import { genRandomColor, changeBackground, delay, genAnimation } from "./functions.js"

const genButton = document.getElementById("gen-button")
const background = document.getElementById("background")
const colorCode = document.getElementById("color-code")

const startingColor = genRandomColor()

changeBackground(startingColor)
colorCode.innerText = startingColor

genButton.addEventListener("click", genAnimation)