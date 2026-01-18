//includes()
//Crear un array en el que solo añadir algo que no este ahi, asi evitando repes
const duplicates = [
    'sushi',
    'pizza',
    'burger',
    'potatoe',
    'pasta',
    'ice-cream',
    'pizza',
    'chicken',
    'onion rings',
    'pasta',
    'soda'
];
function removeDuplicates(param) {
    let no = [];
    for (let i=0;i<param.length;i++){
        if (!no.includes(param[i])){
            no.push(param[i])  
        }
    }
    return(no)
}

console.log(removeDuplicates(duplicates));