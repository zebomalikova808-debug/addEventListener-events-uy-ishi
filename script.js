let inp1 = document.getElementById("inp1");
let h1 = document.getElementById("h1");

let minus = document.getElementById("min");
let plus = document.getElementById("plus");

let color = document.getElementById("color");

inp1.addEventListener("input", (event) => {
  h1.textContent = event.target.value;
});

plus.addEventListener("click", () => {
    let newValue = Number(inp1.value) + 1;
    inp1.value = newValue;
    h1.textContent = newValue;
});

minus.addEventListener("click", () => {
    let newValue = Number(inp1.value) - 1;
    inp1.value = newValue;
    h1.textContent = newValue;
});

color.addEventListener("input", (rangAlmashtirish) => {
    h1.style.color = rangAlmashtirish.target.value;
})
