let arr=[1,2,3,4,5,6,7,8]
function checkArray(arr,cb) {
    arr.forEach(num => {
        cb(num)
        
    });

    
}
function check(num) {
    if(num%2 == 0){
        console.log(`${num} is even`)
    }
    else{
         console.log(`${num} is odd`)
    }
}
checkArray(arr,check)