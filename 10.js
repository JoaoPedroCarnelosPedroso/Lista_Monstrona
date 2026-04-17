const prompt = require('prompt-sync')()

console.log("Contagem regressiva em")

for(let contador =10; contador>=0; contador--){
    console.log(`${contador}`)
if(contador <=0)
    console.log("FOGO")
}