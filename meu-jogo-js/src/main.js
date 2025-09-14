const canvas = document.createElement('canvas');
const ctx = canvas.getContext('2d');
canvas.width = 800;
canvas.height = 600;
document.body.appendChild(canvas);

const personagem = new Image();
personagem.src = '../assets/personagem.jpeg'; 

let posX = canvas.width / 2;
let posY = canvas.height / 2;
const speed = 5;
const largura = 50;
const altura = 50;

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#87CEEB'; 
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(personagem, posX, posY, largura, altura);
}

function update() {
    draw();
    requestAnimationFrame(update);
}

document.addEventListener('keydown', (event) => {
    switch (event.key) {
        case 'ArrowUp':
            posY -= speed;
            break;
        case 'ArrowDown':
            posY += speed;
            break;
        case 'ArrowLeft':
            posX -= speed;
            break;
        case 'ArrowRight':
            posX += speed;
            break;
    }
});

personagem.onload = () => {
    update();
};