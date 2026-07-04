export const genRandomHex = () => {
    const dec = Math.floor(Math.random() * 16)
    
    return dec.toString(16).toUpperCase()
}

export const genRandomColor = () => {
    let color = "#"
    
    for (let i = 0; i < 6; i++) {
        color += genRandomHex()
    }
    
    return color
}

export const changeBackground = (hexColor) => {
    background.style.backgroundColor = hexColor
}

export const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

export async function genAnimation(e) {
    const btn = e.currentTarget
    const img = btn.firstElementChild
    const color = btn.previousElementSibling.previousElementSibling
    const bg = btn.parentElement.parentElement
    const newColor = genRandomColor()
    
    img.classList.add("rotate")
    btn.classList.add("press")
    
    img.addEventListener("animationend", () => {
        img.classList.remove("rotate")
    })
    
    btn.addEventListener("animationend", () => {
        btn.classList.remove("press")
    })
    
    color.classList.add("change")
    
    await delay(250)
    
    color.innerText = newColor
    changeBackground(newColor)
    
    color.addEventListener("animationend", () => color.classList.remove("change"))
}