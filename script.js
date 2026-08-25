const html = document.querySelector('html');
// BUTTONS
const focoBt = document.querySelector('.app__card-button--foco');
const curtoBt = document.querySelector('.app__card-button--curto');
const longoBt = document.querySelector('.app__card-button--longo');
const startBt = document.querySelector('#start-pause');
const botoes = document.querySelectorAll('.app__card-button')

// CONTADOR
let tempoDecorrido = 1500 //em segundos


// AUDIOS
const musicaFocoInput = document.querySelector('#alternar-musica')
const musica = new Audio ('./sons/luna-rise-part-one.mp3')
const soundPlay = document.querySelector('#start-pause')
const play = new Audio ('./sons/play.wav')

musicaFocoInput.addEventListener('change', () =>{
    if(musica.paused){
        musica.play()
    }else{
        musica.pause()
    }
})

// HEADER
const banner = document.querySelector('.app__image');
const titulo = document.querySelector('.app__title')

// TIMER
const temporizador = document.querySelector('#timer');

//

focoBt.addEventListener('click', () => {
    alterarContexto('foco');
    focoBt.classList.add('active')
})

curtoBt.addEventListener('click', () => {
    alterarContexto('descanso-curto');
    curtoBt.classList.add('active')
})

longoBt.addEventListener('click', () => {
    alterarContexto('descanso-longo');
    longoBt.classList.add('active')
})


function alterarContexto(contexto) {
    
    botoes.forEach(function(contexto){
        contexto.classList.remove('active')
    })
    
    html.setAttribute('data-contexto', contexto)
    banner.setAttribute('src', `./imagens/${contexto}.png`)

    switch(contexto){ 
        case "foco":
            titulo.innerHTML = `
            Otimize sua produtividade,<br>
            <strong class="app__title-strong">mergulhe no que importa.</strong>
            `
            break;

        case "descanso-curto":
            titulo.innerHTML = `
            Que tal dar uma respirada? <br>
            <strong class="app__title-strong">Faça uma pausa curta.</strong>
            `
            break;
        
        case "descanso-longo":
            titulo.innerHTML = `
            Hora de voltar à superfície. <br>
            <strong class="app__title-strong">Faça uma pausa longa.</strong>
            `
            break;
    }
}

const contagemRegressiva() => {
    if(tempoDecorrido <= 0){
        zerar()
        alert('Tempo finalizado')
        return
    }
    tempoDecorrido -= 1
    console.log('Temporizador: ' + tempoDecorrido);
}

startBt.addEventListener('click', iniciar)
function iniciar(){
    intervaloId = setInterval((contagemRegressiva, 1000)
}

function zerar(){
    clearInterval(intervaloId)
}