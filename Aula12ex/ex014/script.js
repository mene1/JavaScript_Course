function load(){
    var msg = window.document.getElementById('msg')
    var img = window.document.getElementById('img')
    var data = new Date()
    var hora = data.getHours()
    msg.innerHTML = `Agora são ${hora} horas.`

    if (hora < 12){
    img.src = 'pic_m.png'
    document.body.style.background = '#717ea1'
    } else if (hora <= 18){
    img.src = 'pic_a.png'
    document.body.style.background = '#819c5a'
    } else {
    img.src = 'pic_n.png'
    document.body.style.background = '#67525e'
    }
}