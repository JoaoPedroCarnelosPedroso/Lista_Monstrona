const prompt = require('prompt-sync')()

let repetir = true

let notas = 0

let aluno = 0 

while(repetir ==true){
    let pergunta = prompt("quer falar uma nova nota ?")
    if(pergunta=="sim" || pergunta == "SIM"){
        notas += parseFloat(prompt("Fale a nota para guardar"))
        aluno++
    }else{
        repetir = false
    }
}
console.log(`sua média é ${notas/aluno}`)