const myinput = document.getElementById("myinput")
let number = 0

function add(x) {
    number +=1
    myinput.value = Number(number);
}

function del(x) {
    number -=1
    myinput.value = Number(number);
}