let amigos = [];

function adicionar(){

    let amigo = document.getElementById('nome-amigo');
    // valida se o campo tem nome para adicionar caso esteja vazio ele retorna ao começo e nao deixa o codigo proceguir.
    if (amigo.value == '') {
        alert('Informe o nome de um amigo!');
        return;
    }
    // verificando se ja existe o nome no array com o metodo dele mesmo de verificação ".includes"
    // fazendo a seguinte pergunta " Array amigos ja esta includes ai dentro amigos.value" se der verdadeiro ele mostra o alerta.
    if (amigos.includes(amigo.value)) {
        alert('Nome ja adicionado!');
        return;
    }


    let lista = document.getElementById('lista-amigos');
    amigos.push(amigo.value);
    if(lista.textContent == ''){
        lista.textContent = amigo.value;
    } else {
        lista.textContent = lista.textContent + ', ' + amigo.value;
    }
    amigo.value = '';
}

function sortear(){
    // se a lista de amigos for menor q 4 nao realiza o sorteio e nao realiza o sorteio "length lê o tamano final de um aray"
    if (amigos.length < 4) {
        alert('Adicionar pelomenos 4 amigos!');
        return;
    }
    embaralha(amigos);
    let sorteio = document.getElementById('lista-sorteio');

    for (let i = 0; i < amigos.length; i++){

        if (i == amigos.length - 1) {
            sorteio.innerHTML = sorteio.innerHTML + amigos[i] + ' --> ' + amigos[0] + '<br>'
        } else {
            sorteio.innerHTML = sorteio.innerHTML + amigos[i] + ' --> ' + amigos[i + 1] + '<br>'
        }
        
    }
    
}

function embaralha(lista) {

    for (let indice = lista.lenghth; indice; indice--) {

        const indiceAleatorio = Math.floor(Math.random() * indice);

        // Atribuição via destructuring
        [lista[indice - 1], lista[indiceAleatorio]] = [lista[indiceAleatorio], lista[indice -1]];
    }
}


function reiniciar(){
    amigos = [];
    document.getElementById('lista-amigos').innerHTML = '';
    document.getElementById('lista-sorteio').innerHTML = '';
}

//Finish