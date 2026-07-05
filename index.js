const body = document.getElementsByTagName("body") [0]

function setColor(name) {
    body.style.backgroundColor = name;
}

function randomColor(){
    const cyan = Math.floor(Math.random() * 256)
    const yellow = Math.floor(Math.random() * 256)
    const purple = Math.floor(Math.random() * 256)

    const color = `rgb(${cyan}, ${yellow}, ${purple})`
    body.style.backgroundColor = color;
}

