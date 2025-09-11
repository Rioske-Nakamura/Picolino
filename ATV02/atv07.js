let numeros = []


for ( i=0; i < 20 ; i++ ){
    let num = Math.floor(Math.random() * 50)
    numeros.push(num)
}


let maior =0 
numeros.forEach(numero => {
    if (numero > maior){
        maior  = numero 
    }
});

console.log(numeros)
console.log("O maior número é: " + maior)