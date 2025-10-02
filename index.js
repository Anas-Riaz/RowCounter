let count = 0;
const h1 = document.getElementById("count-el");

function increment(){
    count++;
    h1.innerText = count;
}


const p = document.getElementById("record")
function save(){
    p.textContent += count + " - "
    count = 0
    h1.innerText = 0;
}