//let arrays = ["a","b"];
//console.log(arrays.includes("a"))
//true
const nameFinder = [
    'Peter',
    'Steve',
    'Tony',
    'Natasha',
    'Clint',
    'Logan',
    'Xabier',
    'Bruce',
    'Peggy',
    'Jessica',
    'Marc'
];
function finderName(param, name) {
    if (param.includes(name)){
        console.log("true")
        for (let i=0;i<param.length;i++){
            if (param[i] === name){
                console.log(i)
            }
        }
    }
    else{
        console.log("The name introduced in the function as a parameter is not included in the array.")
    }
}

finderName(nameFinder, "Steve")