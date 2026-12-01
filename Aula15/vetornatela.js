let num = [8, 1, 7, 4, 2, 9]
num.sort()

/*
for(var pos = 0; pos<num.length; pos++){
    console.log(`A posição ${pos} tem o valor ${num[pos]}`)
}
*/

for(var pos in num){        //somente funciona com arrays (objects)
    console.log(`A posição ${pos} tem o valor ${num[pos]}`)
}