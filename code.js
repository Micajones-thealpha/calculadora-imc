const btn = document.getElementById("btncalcular")
btn.addEventListener("click", calcular)

function calcular() {
    const peso = parseFloat(document.getElementById("peso").value)
    const altura = parseFloat(document.getElementById("altura").value)
    const imc = peso / (altura * altura)
    
    let classificacao = ""
    let classeCor = ""

    if (imc < 18.5) {
        classificacao = "⚠️ Abaixo do peso!"
        classeCor = "azul"
    } else if (imc < 25) {
        classificacao = "✅ Peso normal"
        classeCor = "verde"
    } else if (imc < 30) {
        classificacao = "⚠️ Sobrepeso"
        classeCor = "amarelo"
    } else {
        classificacao = "🚨 Obesidade"
        classeCor = "vermelho"
    }

    const resultadoDiv = document.getElementById("resultado")
    
    resultadoDiv.innerHTML = `Seu IMC é ${imc.toFixed(2)} - ${classificacao}`
    
    resultadoDiv.className = classeCor
}