const prompt = require('prompt-sync')()

let idade = parseFloat(prompt("Digite sua idade aqui ! "))
let dias = parseFloat(prompt(`Voce tem ${idade} anos`))
let resuntado = parseFloat(prompt(`Você tem ${idade*365} dias de vida`))