/*agrega elementos al final*/
const arreglo1 = [1,2,3,4,5]
arreglo1.push('Iroman')
console.log(arreglo1) /*[1,2,3,4,5,'hola'] */

/*agregar al princio*/ 
arreglo1.unshift('Superman')
console.log(arreglo1)

/* agrega n una posicion*/
arreglo1.splice(2, 0, "Hawkeye")
console.log(arreglo1)

//elimina en una posicion 
arreglo1.splice(2, 2)
console.log(arreglo1) 

/*
let superHeroes = [
    "Iroman", 
    "Superman",
    "Hawkeye"
]
*/                     