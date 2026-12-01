function verificar(){
    var data = new Date()
    var ano = data.getFullYear()
    var fAno = document.getElementById('txtano')
    var res = document.getElementById('res')

    if (fAno.value.length == 0 || fAno.value > ano){
        window.alert('Ano inválido, verifique os dados e tente novamente.')
    } else { 
        var fsex = document.getElementsByName('radsex')
        var idade = ano - Number(fAno.value)
        var sexo = ''
        var img = document.createElement('img')
        img.setAttribute('id', 'foto')

        if(fsex[0].checked){
            sexo = 'Homem'
            if(idade >= 0 && idade < 10){
                img.setAttribute('src', 'm_baby.png')
            } else if(idade < 23){
                img.setAttribute('src', 'm_teen.png')
            } else if(idade < 60){
                img.setAttribute('src', 'm_adult.png')
            } else {
                img.setAttribute('src', 'm_elder.png')
            }
        } else if(fsex[1].checked){
            sexo = 'Mulher'
            if(idade >= 0 && idade < 10){
                img.setAttribute('src', 'f_baby.png')
            } else if(idade < 23){
                img.setAttribute('src', 'f_teen.png')
            } else if(idade < 60){
                img.setAttribute('src', 'f_adult.png')
            } else {
                img.setAttribute('src', 'f_elder.png')
            }
        }
    }
    res.style.textAlign = 'center'
    res.innerHTML = `${sexo} com ${idade} anos.`
    res.appendChild(img)
}