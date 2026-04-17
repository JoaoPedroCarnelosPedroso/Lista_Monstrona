const prompt = require('prompt-sync')()

let soma = 0
let numero = 1
let quantidade = 0

while (numero !== 0) {
    numero = parseFloat(prompt("Digite um número (0 para parar): "))
    
    if (numero !== 0) {
        soma += numero
        quantidade++
    }
}

console.log(`A soma é ${soma}`)
console.log(`A média é ${soma / quantidade.toFixed(2)}`)