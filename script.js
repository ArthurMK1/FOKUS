const html = document.querySelector('html');
// BUTTONS
const focoBt = document.querySelector('.app__card-button--foco');
const curtoBt = document.querySelector('.app__card-button--curto');
const longoBt = document.querySelector('.app__card-button--longo');
const startBt = document.querySelector('.start-pause');
// HEADER
const banner = document.querySelector('.app__image');
const titulo = document.querySelector('.app__title')
// TIMER
const temporizador = document.querySelector('#timer');

//
function alterarContexto(contexto) {
    html.setAttribute('data-contexto', contexto)
    banner.setAttribute('src', `/imagens/${contexto}.png`)
}

focoBt.addEventListener('click', () => {
    alterarContexto('foco');
})
''
curtoBt.addEventListener('click', () => {
    alterarContexto('descanso-longo');
})

longoBt.addEventListener('click', () => {
    alterarContexto('descanso-longo');
})