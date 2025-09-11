let numeros_aleatorios = []

for ( i=0; i < 5 ; i++ ){
    let num = Math.floor(Math.random() * 100)
    numeros_aleatorios.push(num)
   
}
 numeros_aleatorios.pop()


console.log(numeros_aleatorios)

