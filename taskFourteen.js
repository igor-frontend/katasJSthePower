/*
Ejercicio 14

Contador de repeticiones: Crea una función que nos devuelva el 
número de veces que se repite cada una de las palabras que lo 
conforma. Puedes usar este array para probar tu función:
*/

const counterWords = [
    'code',
    'repeat',
    'eat',
    'sleep',
    'code',
    'enjoy',
    'sleep',
    'code',
    'enjoy',
    'upgrade',
    'code'
];
function repeatCounter(param) {
    let arr = []
    let zero = []
    let one = []
    let two =[]
    let three = []
    let four = []
    let five =[]
    for (let i = 0; i<param.length;i++){
        if (!arr.includes(param[i])){
            arr.push(param[i])
        }
    }
    for (let i = 0; i<param.length;i++){
        if (arr[0]==param[i]){
            zero.push(i)
        }
        if (arr[arr.length/arr.length]==param[i]){
            one.push(i)
        }
        if (arr[2]==param[i]){
            two.push(i)
        }
        if (arr[3]==param[i]){
            three.push(i)
        }
        if (arr[4]==param[i]){
            four.push(i)
        }
        if (arr[5]==param[i]){
            five.push(i)
        }
        
    }
    console.log(arr)
    console.log(arr[0] + " " + zero)
    console.log(arr[arr.length/arr.length] + " " + one)
    console.log(arr[2] + " " + two)
    console.log(arr[3] + " " + three)
    console.log(arr[(arr.length/arr.length)*4] + " " + four)
    console.log(arr[5] + " " + five)
}
repeatCounter(counterWords)
