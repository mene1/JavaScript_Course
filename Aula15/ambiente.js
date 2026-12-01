let num = [5, 8, 2, 9, 3]

// num[7] = 6
num.push(5)
num.sort()

console.log(`Nosso vetor é ${num}`)
console.log(`O vetor em ${num.length} posições`)
console.log(`O Primeiro valor é ${num[0]}`)

var pos = num.indexOf(8)

if(pos == -1){
    console.log('O valor não foi encontrado')
}else console.log(`O Valor 8 está na posição ${pos}`)

num.indexOf(3)