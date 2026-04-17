const prompt = require('prompt-sync')()

let nota1 = parseFloat(prompt("Digite sua primeira nota! "))
let nota2 = parseFloat(prompt("Digite sua segunda nota! "))

 let resuntado = (nota1 + nota2)/2

 console.log(`Sua média/nota final é ${resuntado}`)