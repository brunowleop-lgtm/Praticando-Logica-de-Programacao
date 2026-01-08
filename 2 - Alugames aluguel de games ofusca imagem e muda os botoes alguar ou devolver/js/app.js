let jogosAlugados = 0; // Variável global para rastrear o número de jogos alugados

function contarEExibirJogosAlugados() {
   console.log(`Total de jogos alugados: ${jogosAlugados}`);
}


function alterarStatus(id) {
    let gameClicado = document.getElementById(`game-${id}`);
    let imagem = gameClicado.querySelector('.dashboard__item__img'); // recuperou a Div com a imagem do jogo
    let botao = gameClicado.querySelector('.dashboard__item__button'); // recuperou o botao do jogo
    let nomeJogo = gameClicado.querySelector('.dashboard__item__name'); // recuperou o nome do jogo

    if (imagem.classList.contains('dashboard__item__img--rented')) { // segnifica: imagem me da sua lista de classes e voce contem essa classe? "dashboard__item__img--rented"
        confirmacao(); // chama a funcao de confirmacao
        imagem.classList.remove('dashboard__item__img--rented'); // remove serve para tirar a classe de alugado 
        botao.classList.remove('dashboard__item__button--return'); // remove a classe do botao de alugado
        botao.textContent = 'Alugar'; // altera o texto do botao para Alugar
        jogosAlugados--;// Subtrai menos um jogo alugado
    } else {
        imagem.classList.add('dashboard__item__img--rented'); // add serve para adicionar a classe de alugado
        botao.classList.add('dashboard__item__button--return'); // remove a classe do botao de alugado
        botao.textContent = 'Devolver'; // altera o texto do botao para Alugar
        jogosAlugados++; // Soma mais um jogo alugado
    }

contarEExibirJogosAlugados();

}


function confirmacao() {

    let resultado = confirm('Você tem certeza que deseja devolver o jogo ?');

    if (resultado == true) {
        // codigo a ser executado caso o usuario clique em "Ok"
        alert('Jogo devolvido com sucesso!');
        
    } else {
        // codigo a ser executado caso o usuario clique em "Cancelar"
        alert('Ação cancelada. O jogo não foi devolvido.');
        imagem.classList.add('dashboard__item__img--rented'); // add serve para adicionar a classe de Devolver
        botao.classList.add('dashboard__item__button--return'); // remove a classe do botao de Devolver
        botao.textContent = 'Devolver'; // altera o texto do botao para Devolver
    }
}

// inicializa a pagina com a contagem considerando que os jogos ja começam alugados ou nao uzando "DOMContentLoaded"
document.addEventListener('DOMContentLoaded', function() {
    jogosAlugados = document.querySelectorAll('.dashboard__item__img--rented').length;
    contarEExibirJogosAlugados();
});