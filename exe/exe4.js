let arr=[1,2,3,4,5]

function processArray(arr,cb) {
arr.forEach((num) =>{
  console.log(cb(num))
}

   
);


    
}
function process(num){
     return num*2

}
processArray(arr,process)