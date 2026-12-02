// 1. Pegando os elementos da tela
const luzVermelha = document.getElementById('luz-vermelha');
const luzAmarela = document.getElementById('luz-amarela');
const luzVerde = document.getElementById('luz-verde');
const textoMensagem = document.getElementById('mensagem');

// 2. Função auxiliar para apagar todas as luzes antes de acender a próxima
function apagarLuzes() {
  luzVermelha.classList.remove('vermelho-ativo');
  luzAmarela.classList.remove('amarelo-ativo');
  luzVerde.classList.remove('verde-ativo');
}

// 3. Lógica principal do semáforo
// Complete as aspas vazias ("") com as cores, classes do CSS e mensagens
function mudarCor(corSemaforo) {
  apagarLuzes();

  if (corSemaforo === '') {
    luzVerde.classList.add('');
    textoMensagem.textContent = '';
    textoMensagem.style.color = '';
  } else if (corSemaforo === '') {
    luzAmarela.classList.add('');
    textoMensagem.textContent = '';
    textoMensagem.style.color = '';
  } else if (corSemaforo === '') {
    luzVermelha.classList.add('');
    textoMensagem.textContent = '';
    textoMensagem.style.color = '';
  } else {
    textoMensagem.textContent = '';
    textoMensagem.style.color = '';
  }
}
