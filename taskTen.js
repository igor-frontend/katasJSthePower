const numbers = [12, 21, 38, 5, 45, 37, 6];
function average(param) {
    let d = 0;
    for (let i = 0;i<param.length;i++){
        d+=param[i]
    }
    console.log(d/param.length)
}

average(numbers);

