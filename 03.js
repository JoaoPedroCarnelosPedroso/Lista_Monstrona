const prompt = require('prompt-sync')()

let salario = parseFloat(prompt("Qual seu salario"))

let resuntado = (salario * 1.15)

console.log(`Seu salario 15% mais alto é igual a ${resuntado.toFixed(2)} `)