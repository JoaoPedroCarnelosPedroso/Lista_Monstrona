const prompt = require('prompt-sync')()

const nota = parseInt(prompt("Digite sua nota aqui!"))
const frequência = parseFloat(prompt("Digite sua frequência aqui!"))

if(nota >= 7 && frequência >= 75){
    console.log("Você esta aprovado!")
}
else{
    console.log("Você esta reprovado!")
}