let son = 1;
let narx = 149.99;

const number = document.getElementById("number");
const price = document.getElementById("price");

document.getElementById("plus").onclick = function () {
    son++;
    update();
}

document.getElementById("minus").onclick = function () {
    if (son > 1) {
        son--;
        update();
    }
}

function update() {
    number.textContent = son;
    price.textContent = "$" + (son * narx).toFixed(2);
}




const mainImg = document.getElementById("mainImg");
const items = document.querySelectorAll(".gallery .item img");

items.forEach(img => {
    img.addEventListener("click", function () {
        mainImg.src = this.src;
    });
});