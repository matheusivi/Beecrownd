let lines = '3.0 4.0 5.2'.split(" ").map(Number)

let [valor1, valor2, valor3] = lines

function  triânguloRetângulo(valor1, valor3){
    
    let resultado = (valor1 * valor3) / 2

    return resultado
}

function circulo(valor3) {
    let resultado = 3.14159 * (valor3**2)
    return resultado
}

function trapezio(valor1, valor2, valor3){
    let resultado = ((valor1 + valor2) * valor3) / 2
    return resultado
}

function quadrado(valor2){
    let resultado = valor2**2
    return resultado
}
''
function retangulo(valor1, valor2) {
    let resultado = valor1 * valor2
    return resultado
}

console.log(`TRIANGULO: ${triânguloRetângulo(valor1, valor3).toFixed(3)}`)
console.log(`CIRCULO: ${circulo(valor3).toFixed(3)}`)     
console.log(`TRAPEZIO: ${trapezio(valor1,valor2, valor3).toFixed(3)}`)    
console.log(`QUADRADO: ${quadrado(valor2).toFixed(3)}`)   
console.log(`RETANGULO: ${retangulo(valor1, valor2).toFixed(3)}`)   
