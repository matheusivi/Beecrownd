let lines = ['3'];

let a = lines[0]

function esfera(raio) {

    let calculo = (4/3) * 3.14159 * raio**3

    return calculo
}


console.log(`VOLUME = ${esfera(a).toFixed(3)}`)