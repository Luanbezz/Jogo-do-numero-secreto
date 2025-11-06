let listaDeNumerosSorteados = [];
let numeroLimite = 10;
let numeroSecreto = numeroAleatorio();
let tentativas = 0;

function aparecerTextoNaTela(tag, texto){
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
}

function mensagemInicial() {
    aparecerTextoNaTela ('h1', 'Jogo do número secreto');
aparecerTextoNaTela ('p', 'Escolha um numero de 1 a 10');
}

mensagemInicial();

function verificarChute() {
        let chute  = document.querySelector('input').value;

                 tentativas ++
                 let numeroDeTentativas = tentativas > 1 ? 'tentativas' : 'tentativa';
    if(chute == numeroSecreto){
        aparecerTextoNaTela('h1', 'Acertou');
        aparecerTextoNaTela('p', `Voce acertou o numero secreto com ${tentativas} ${numeroDeTentativas}`);
        document.getElementById('reiniciar').removeAttribute('disabled');
    }else{
        if(chute > numeroSecreto){
            aparecerTextoNaTela('p', 'tente um numero menor!');
        }else{aparecerTextoNaTela('p', 'tente um numero maior!');
        };
    }
    limparCampo()
    }

function numeroAleatorio() {
   let numeroEscolhido = parseInt(Math.random() * numeroLimite + 1);
    let quantidadeDeElementosNaLista = listaDeNumerosSorteados.length;
     if (quantidadeDeElementosNaLista == numeroLimite) {
        listaDeNumerosSorteados = [];
    }
    if (listaDeNumerosSorteados.includes(numeroEscolhido)) {
        return gerarNumeroAleatorio();
    } else {
        listaDeNumerosSorteados.push(numeroEscolhido);
        console.log(listaDeNumerosSorteados)
        return numeroEscolhido;
    }
}

function limparCampo() {
    chute=document.querySelector('input');
    chute.value = '';
}

function verificarNovoJogo(){
    numeroSecreto = numeroAleatorio();
    tentativas = 0;
    mensagemInicial();
    document.getElementById('reiniciar').setAttribute('disabled', true)
}