const prompt = require('prompt-sync')()

const Original = "Currasier" //senha fixa
let senha = prompt("Digite a senha ")

if(Original === senha){
    console.log("Voce obteve acesso")
}
else{
    console.log("acesso negado")
}