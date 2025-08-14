alert("Bem vindo ao jogo do número secreto")
let numeroMaximo = 5000
let numeroSecreto = parseInt(Math.random() * numeroMaximo + 1);
console.log(numeroSecreto);
let chute
let tentativas = 1;

while(chute != numeroSecreto){
            chute = prompt(`Escolha um numero entre 1 e ${numeroMaximo}`)
            if(chute == numeroSecreto){
              break;
} else{
    if(chute > numeroSecreto){
       alert(`O numero secreto é menor que ${chute}`);

    } else {
               alert(`O numero secreto é maior que ${chute}`);
    }
    tentativas = tentativas + 1;
    tentativas++;
}
}

let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa';
    alert(`Você acerto!! Você descobiu o númer osecreto ${numeroSecreto} com ${tentativas} ${palavraTentativa}`);
