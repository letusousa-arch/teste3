window.alert("oi eu sou barbosa")
window.confirm("você gosta de sorvente?")
var comida= window.prompt("qual é sua comida favorita?")
window.alert('Sua comida favorita é ' + comida + ' e minha comida favorita é pizza')
var n1=Number.parseInt(window.prompt('digite um número'))
var n2=Number.parseInt(window.prompt('digite outro número'))
var n3=Number.parseInt(window.prompt('digite mais um número'))
var soma=n1 * n2 - n3
window.alert('A mutiplicação do ' + n1 + ' com o ' + n2 + ' menos o ' + n3 + ' é: ' + soma)
window.alert('clique no botão do cachorro para imagem do gato mudar para cachorro e clique no botão do gato para imagem do cachorro mudar para gato')
window.alert('clique no botão de cima para o gato subir e clique no botão de baixo para o gato descer')

let jogoIniciado = false;
let intervaloInimigos;
let loopJogo;
let tiros = [];
let inimigos = [];

setInterval(atualizarTiros, 1000 / 60);
setInterval(atualizarInimigos, 1000 / 60);

function gato(){
    document.getElementById('gato').src = "img/cachorro.png";
    let gato = document.getElementById('gato');

}
function TITAN(){
    document.getElementById('gato').src = "img/TITA.png";
    let TITAN = document.getElementById('gato');
}
function cachorro(){
    document.getElementById('gato') .src = "img/gato.png"
    let cachorro = document.getElementById('gato');
}
function pato(){
    document.getElementById('gato').src = "img/pato.png";
    let pato = document.getElementById('gato');
}
function subir(){
    let gato = document.getElementById('gato');
    let posicaoAtual = parseInt(gato.style.top) || 100;
    gato.style.top = (posicaoAtual - 50) + "px";
}
function baixo(){
    let gato = document.getElementById('gato');
    let posicaoAtual = parseInt(gato.style.top) || 100;
    gato.style.top = (posicaoAtual + 50) + "px"

}
function moverEsquerda() {
    let gato = document.getElementById('gato');
    let posicaoAtual = parseInt(gato.style.left) || 0;
    let novaPosicao = posicaoAtual - 50; // Move 10 pixels to the left
    gato.style.left = novaPosicao + "px";
}
function moverDireita() {
    let gato = document.getElementById('gato');
    let posicaoAtual = parseInt(gato.style.left) || 0;
    let novaPosicao = posicaoAtual + 50; // Move 10 pixels to the right
    gato.style.left = novaPosicao + "px";
}

function atirar() {
    let gato = document.getElementById('gato');
    let posX = parseInt(gato.style.left) || 300;
    let posY = parseInt(gato.style.top) || 100;

    let bola = document.createElement('div');
    bola.className = 'bolinha';

    // Posição inicial saindo da frente da imagem
    let tiroX = posX + 200;
    let tiroY = posY + 60;

    bola.style.left = tiroX + 'px';
    bola.style.top = tiroY + 'px';

    document.body.appendChild(bola);

    tiros.push({
        elemento: bola,
        x: tiroX,
        y: tiroY
    });
}

    function atualizarTiros() {
    for (let i = tiros.length - 1; i >= 0; i--) {
        let tiro = tiros[i];
        tiro.x += 12; // Velocidade do tiro
        tiro.elemento.style.left = tiro.x + 'px';

        // Remove tiro se sair da tela
        if (tiro.x > window.innerWidth) {
            tiro.elemento.remove();
            tiros.splice(i, 1);
        }
    }
}

document.addEventListener('keydown', function(event) {
    if (event.key === "ArrowUp" || event.key === "w" || event.key === "W") {
        subir();
    } else if (event.key === "ArrowDown" || event.key === "s" || event.key === "S") {
        baixo();
    } else if (event.key === "ArrowLeft" || event.key === "a" || event.key === "A") {
        moverEsquerda();
    } else if (event.key === "ArrowRight" || event.key === "d" || event.key === "D") {
        moverDireita();
    }
      else if (event.key === " " || event.code === "Space") { // Atalho para Atirar
        atirar();
   }


    if (event.key === "z" || event.key === "Z") {
        cachorro(); // Muda a imagem para gato ao pressionar Z
    } else if (event.key === "x" || event.key === "X") {
        gato();     // Opcional: troca para cachorro ao pressionar X
    } else if (event.key === "c" || event.key === "C") {
        pato();     // Opcional: troca para pato ao pressionar C
    } else if (event.key === "v" || event.key === "V") {
        TITAN();     // Opcional: troca para TITA ao pressionar V
    }
    
   
});

function iniciarJogo() {
    if (jogoIniciado) return;
    jogoIniciado = true;
    alert("Jogo Iniciado! Defenda-se dos inimigos!");

    // Reseta/Limpa inimigos anteriores
    inimigos.forEach(ini => ini.elemento.remove());
    tiros.forEach(t => t.elemento.remove());
    inimigos = [];
    tiros = [];

    // Cria um inimigo a cada 1.5 segundos
    intervaloInimigos = setInterval(criarInimigo, 1500);

    // Inicia o loop principal do jogo (atualizações de posição e colisão)
    loopJogo = setInterval(atualizarJogo, 1000 / 60); // 60 FPS
}

function criarInimigo() {
    if (!jogoIniciado) return;

    let inimigo = document.createElement('div');
    inimigo.className = 'inimigo';

    // Nasce no canto direito da tela em uma altura aleatória
    let posX = window.innerWidth - 60;
    let posY = Math.floor(Math.random() * (window.innerHeight - 100));

    inimigo.style.left = posX + 'px';
    inimigo.style.top = posY + 'px';

    document.body.appendChild(inimigo);

    inimigos.push({
        elemento: inimigo,
        x: posX,
        y: posY,
        largura: 50,
        altura: 50
    });
}

function atualizarInimigos() {
    if (!jogoIniciado) return;

    let gatoElem = document.getElementById('gato');
    let gatoX = parseInt(gatoElem.style.left) || 300;
    let gatoY = parseInt(gatoElem.style.top) || 100;
    let gatoLargura = 200;
    let gatoAltura = 150;

    for (let i = inimigos.length - 1; i >= 0; i--) {
        let ini = inimigos[i];
        ini.x -= 4; // Velocidade do inimigo
        ini.elemento.style.left = ini.x + 'px';

        // Colisão: Tiro x Inimigo
        for (let j = tiros.length - 1; j >= 0; j--) {
            let tiro = tiros[j];

            if (
                tiro.x < ini.x + ini.largura &&
                tiro.x + 20 > ini.x &&
                tiro.y < ini.y + ini.altura &&
                tiro.y + 20 > ini.y
            ) {
                tiro.elemento.remove();
                tiros.splice(j, 1);

                ini.elemento.remove();
                inimigos.splice(i, 1);
                break;
            }
        }

        // Colisão: Inimigo x Jogador (Game Over)
        if (
            ini.x < gatoX + gatoLargura &&
            ini.x + ini.largura > gatoX &&
            ini.y < gatoY + gatoAltura &&
            ini.y + ini.altura > gatoY
        ) {
            gameOver();
            break;
        }

        // Remove se passar do canto esquerdo
        if (ini.x < -50) {
            ini.elemento.remove();
            inimigos.splice(i, 1);
        }
    }
}

function gameOver() {
    jogoIniciado = false;
    clearInterval(intervaloInimigos);
    clearInterval(loopJogo);
    alert("Game Over! Um inimigo te pegou!");
}