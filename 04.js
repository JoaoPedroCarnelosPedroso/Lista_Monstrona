const prompt = require('prompt-sync')()

let numero = parseFloat(prompt("Diga seu número aqui"))

if(numero %2 ==0){
    console.log("Seu numero é par")
}
else{
    console.log("seu numero é impar")
}