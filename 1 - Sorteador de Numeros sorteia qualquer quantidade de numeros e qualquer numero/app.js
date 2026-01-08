// Função para sortear os numeros
function sortear(){
    let quantidade = parseInt(document.getElementById('quantidade').value);
    let de = parseInt(document.getElementById('de').value);
    let ate = parseInt(document.getElementById('ate').value);

    
// Validação dos campos
    if (de >= ate) {
      alert('Campo "Do número" deve ser inferior ao campo "Até o número". Verifique!');
      return;
    }


//Validação da quantidade e interrompendo a função 'sortear()' com o "return"
    if (quantidade > (ate - de + 1)) {
      alert('Campo "Quantidade" deve ser menor ou igual ao intervalo informado no "Do número" até o campor "Até o número". Verifique!');
      return;
    }


//Array
   let sorteados = [];


//Variavel
   let numero;


//loop do "de" e "ate"
   for (let i = 0; i < quantidade; i++) {
    numero = obterNumeroAleatorio(de, ate);

    while (sorteados.includes(numero)) {
      numero = obterNumeroAleatorio(de, ate);
      alert('Tentando obter número inédito');
    }
//Adiciona o numero ao array
    sorteados.push(numero);
  }


// Exibir resultado na pagina do HTML
  let resuldato = document.getElementById('resultado');
  resultado.innerHTML = `<label class="texto__paragrafo">Números sorteados: ${sorteados}</label>`;
  alterarStatusBotao();
}


// Função para obter numero aleatorio
function obterNumeroAleatorio(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}


// Função para alterar o status para liberar o botao reiniciar fazendo uma verificação da classeList
function alterarStatusBotao(){
   let botao = document.getElementById('btn-reiniciar');
   if (botao.classList.contains('container__botao-desabilitado')) {
      botao.classList.remove('container__botao-desabilitado');
      botao.classList.add('container__botao');
   } else {
      botao.classList.remove('container__botao');
      botao.classList.add('container__botao-desabilitado');
   }
}


// Função para reinicar os campos do imput e o resultados da pagina
function reiniciar() {

// Para limpar o ".value" o valor digitado dentro de um imput no HTML e só atribuir ao "value" dele uma string vasia ''.
   document.getElementById('quantidade').value = '';
   document.getElementById('de').value = '';
   document.getElementById('ate').value = '';

// para limpar o resultado da pagina HTML
   document.getElementById('resultado').innerHTML = '<label class="texto__paragrafo">Números sorteados:  nenhum até agora</label>';
   alterarStatusBotao();

}