function login(){

let user = document.getElementById("user").value
let pass = document.getElementById("pass").value

if(user === "admin" && pass === "dsao"){
window.location.href = "vip.html"
}else{
alert("login errado")
}

}