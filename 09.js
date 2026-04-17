const prompt = require('prompt-sync')()

console.log("alerta do numero 1")
const tabuada =parseInt(prompt("Digite aqui o numero da tabuada que deseja saber"))

for(let contador =0; contador<=10; contador++){
    console.log(`${tabuada} X ${contador} = ${tabuada*contador}`)
}