const prompt = require('prompt-sync')()

let nota = parseFloat(prompt("Digite uma nota entre 0 e 10: "))

while (isNaN(nota) || nota < 0 || nota > 10) {
    console.log("Valor inválido! Tente novamente.")
    nota = parseFloat(prompt("Digite uma nota entre 0 e 10: "))
}

console.log(`Parabéns, sua nota é ${nota}`)