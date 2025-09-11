
// Exercício 01 - Taboada
const Multiplicador = (multiplo, numero) => {
    return `<p>${multiplo} x ${numero} = ${multiplo * numero} </p>`
};

function Multiplicar(event) {
    event.preventDefault()
    let tabuada = Number(document.getElementById("tabuada").value)

    document.getElementById("resultadoTaboada").innerHTML = ""
    for (i = 1; i <= 10; i++) {
        document.getElementById("resultadoTaboada").innerHTML += Multiplicador(tabuada, i)
    }
};




// Exercício 02 - Recursividade
function Recursividade(event){
    event.preventDefault()
    let quantidade = Number(document.getElementById("quantidade").value);
    let inicial = Number(document.getElementById("inicial").value);
    let resultado = document.getElementById("resultadoRecursividade");
    resultado.innerHTML = ""

    let contador = 1;
    function elevar(){
        if (contador <= quantidade){
            resultado.innerHTML += `<p>${inicial} elevado a ${contador} é igual a ${Math.pow(inicial, contador)}</p>`;
            contador++;
            elevar();
        }
    }
    elevar();
}

// Exercício 03 - Salario Liquido

function Reajuste(salario, resultado){
    
    let percentual = 0
    if (salario <= 280){
        percentual = 1.20
    } else if (salario > 280 && salario <= 700){
        percentual = 1.15
    } else if (salario > 700 && salario <= 1500){
        percentual = 1.10
    } else {
        percentual = 1.05
    }    
    resultado.innerHTML += `<p>Salário antes do reajuste: R$ ${salario.toFixed(2)}</p>`;
    resultado.innerHTML += `<p>Percentual de aumento aplicado: ${((percentual-1)*100).toFixed(2)}%</p>`;
    resultado.innerHTML += `<p>Valor do aumento: R$ ${(salario * (percentual-1)).toFixed(2)}</p>`;
    resultado.innerHTML += `<p>Salário após o aumento: R$ ${(salario * percentual)}</p>`;
}

function calcularAumentoParaFuncionarios(event){
    event.preventDefault()
    let salario = Number(document.getElementById("salario").value);
    let resultado = document.getElementById("exibirResultadoFuncionario");
    resultado.innerHTML = ""
    Reajuste(salario, resultado)


}