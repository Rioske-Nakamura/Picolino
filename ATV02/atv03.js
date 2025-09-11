let numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

let soma = 0

numeros.forEach(numero => {
    if (numero % 2 === 0){
    soma += numero
    }
})

console.log(soma)