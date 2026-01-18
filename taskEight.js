const avengers = ['Hulk', 'Thor', 'IronMan', 'Captain A.', 'Spiderman', 'Captain M.'];
function findLongestWord(param) {
    let d = param[0];
    for (let i = 1; i < param.length; i++){
        if (param[i].length > d.length){
            d=param[i]
        }
    }
    console.log(d)
}

findLongestWord(avengers)