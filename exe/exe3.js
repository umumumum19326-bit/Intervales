function fectData(cb) {
    setTimeout(cb, 3000)
}
function callBack() {
    console.log("data Fected successfully")
}
fectData(callBack)