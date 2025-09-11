let Lista_numeros = [3, 5, 7, 9, 11]

let verdadeiro = false

Lista_numeros.forEach(numero => {
    if (numero === 7) {
        verdadeiro = true
        console.log("O número 7 está na lista.")
    }
});

if (!verdadeiro) {
    console.log("O número 7 não está na lista.")
}