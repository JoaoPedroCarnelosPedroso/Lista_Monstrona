const prompt = require('prompt-sync')()

let idade = parseFloat(prompt("Você nasceu em que ano?"))

if(idade <= 2008){
    console.log("Você tem 18 anos pode acessar está página")
}
else{
    console.log("Você não possui acesso a está página")
}