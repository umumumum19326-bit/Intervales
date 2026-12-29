let arr = [1, 2, 3, 4, 45, 6, 7, 8]
function myFilter(arr, cb) {
    let new_arr = []
    arr.forEach(num => {
        let new_num = cb(num)
        if(new_num){
            new_arr.push(num)
        }


    });
    console.log(new_arr)

}
function filter(num) {
    return num%2==0

}
myFilter(arr, filter)