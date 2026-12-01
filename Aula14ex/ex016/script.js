function contar(){
    var start = document.getElementById('txtstart')
    var final = document.getElementById('txtfinal')
    var step = document.getElementById('txtstep')
    var res = document.getElementById('res')

    if(start.value.length == 0 || final.value.length == 0){
        res.innerHTML = "Impossível contar"
        window.alert("ERRO! Faltam dados.")
    } else {
        res.innerHTML = 'Contando: <br>'
        var start = Number(start.value)
        var final = Number(final.value)
        var step = Number(step.value)

        if(step <= 0){
        window.alert("Passo Inválido! Contando a partir de um")
        step = 1
        }

        //crescrente
        if(start < final){
            for(var c = start; c <= final; c += step){
            res.innerHTML += `${c} \u{27A1}`
            }
        } else {        //decrescente
            for(var c = start; c >= final; c -= step){
            res.innerHTML += `${c} \u{27A1}`
            } 
        } res.innerHTML += `\u{2705}`
    } 
    res.style.textAlign = 'center'
}