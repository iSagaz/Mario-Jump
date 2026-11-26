
const mario = document.querySelector('.mario')
const pipe = document.querySelector('.pipe')

const startButton = document.querySelector('.start-button')
const restartButton = document.querySelector('.restart-button')

let loop;
let gameStarted = false;

const jump = () => {

    if (!gameStarted || mario.classList.contains('jump')) return;

    mario.classList.add('jump');

    setTimeout(() => {

        mario.classList.remove('jump')

    }, 500);
}

const startGame = () => {

    gameStarted = true;

    startButton.style.display = 'none';
    restartButton.style.display = 'none';

    pipe.style.animation = 'pipe-animation 1.6s infinite linear';

    loop = setInterval(() => {

        const pipePosition = pipe.offsetLeft;
        const marioPosition = +window.getComputedStyle(mario).bottom.replace('px', '');

        if (pipePosition < 120 && pipePosition > 0 && marioPosition < 80) {

            pipe.style.animation = 'nome';
            pipe.style.left = `${pipePosition}px`;

            mario.style.animation = 'nome';
            mario.style.bottom = `${marioPosition}px`;

            mario.src = './img/game-over.png';
            mario.style.width = '75px';
            mario.style.marginLeft = '50px';

            gameStarted = false;

            restartButton.style.display = 'block';

            clearInterval(loop);
        }

    }, 10);

}

const restartGame = () => {

    clearInterval(loop);

    mario.src = './img/mario.gif';
    mario.style.width = '150px';
    mario.style.marginLeft = '0px';
    mario.style.bottom = '0px';

    pipe.style.left = '';
    pipe.style.animation = 'none';

    mario.style.animation = '';

    startGame();

}

startButton.addEventListener('click', startGame);

restartButton.addEventListener('click', restartGame);

document.addEventListener('keydown', jump);
