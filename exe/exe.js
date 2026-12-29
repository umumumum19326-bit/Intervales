function add(a,b) {
    let result=a+b
    console.log(result)
    
}
function calculate(cb,a,b) {
    cb(a,b)
    
}
calculate(add,10,12)