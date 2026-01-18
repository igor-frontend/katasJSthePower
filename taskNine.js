const numbers = [1, 2, 3, 5, 45, 37, 58];

function sumAll(param) {
  let d = 0;
  for (let i = 0;i<param.length;i++){
    d += param[i]
  }
  console.log(d)
}
sumAll(numbers)