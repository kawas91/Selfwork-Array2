
let numbers = [3, 5, 10, 2, 8]

let length = numbers.length

let media = (numbers.reduce((acc, number) => acc + number)) / length

let nSottoMedia = numbers.filter((number, i) => number < media)

let nSopraMedia = numbers.filter((number, i) => number > media)

nSottoMedia.sort((a, b) => a - b)



console.log(`media = ${media}, valori minori = ${nSottoMedia}, ci sono ${nSottoMedia.length} sotto la media e ${nSopraMedia.length} sopra`);

