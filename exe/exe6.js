let userName = "ALi"
function greet(cb, userName) {
    cb(userName)


}
function hello(userName) {
    console.log(`hello ${userName}`)

}
function welcome(userName) {
    console.log(`WellCome ${userName}`)

}
function goodbye(userName) {
    console.log(`GoodBye ${userName}`)

}
greet(hello, userName)
greet(welcome, userName)
greet(goodbye, userName)