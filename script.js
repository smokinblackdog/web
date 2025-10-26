// Generates random HEX color code (e.g. #FFFFFF)
function getRandomHexColor(){
    const symbols = "1234567890ABCDEF";
    let color = "#";
    for (let i = 0; i < 6; i++)
    {
        color += symbols[Math.floor(Math.random() * 16)];
    }
    return color;
}

function applyColor()
{
    const color = getRandomHexColor();
    document.body.style.backgroundColor = color;
}

window.onload = applyColor();