let arr=[1,2,3,4,4,3,4,3,3]
function myMap(arr,cb) {
    let new_arr=[]
    arr.forEach(num => {
       let dnum= cb(num)
        new_arr.push(dnum)

        
    });
    console.log(new_arr)


    
}
function doble(num) {
    return num*2
    
}
myMap(arr,doble)