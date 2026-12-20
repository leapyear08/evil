console.log('fuck you amber')

let user;
let pass;
let check;
let levelone = "Example123"
let leveltwo = "PlaceHolder"
let levelthree = "YouGetThePointByNow"

document.getElementById("submitBtn").onclick = function(){
    user = document.getElementById("username").value;
    pass = document.getElementById("password").value;
    check = user + pass;
    if(check == levelone){
        alert("You have rank one permissions.")
    }
    else if(check == leveltwo){
        alert("You have rank two permissions.")
    }
    else if(check == levelthree){
        alert("You have rank three permissions.")
    }
    else{
        alert("Bro who the fuck ARE you?")
    }
}