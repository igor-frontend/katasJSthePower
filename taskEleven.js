//let f = "hello";
//console.log(typeof(f) == "number")
const mixedElements = [6, 1, 'Rayo', 1, 'vallecano', '10', 'upgrade', 8, 'hub'];
function averageWord(param) {
    let d = 0;
    for (let i = 0;i<mixedElements.length;i++){
        if (typeof(mixedElements[i]) == "string"){
            d+=mixedElements[i].length
        }
        else if(typeof(mixedElements[i]) == "number"){
            d+=mixedElements[i]
        }
    }
    console.log(d)
}

averageWord(mixedElements)