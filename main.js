// const buttonElements = document.querySelectorAll("button");

// for (button of buttonElements) {
//   button.addEventListener("click", (e) => {
//     document.body.style.backgroundColor = e.target.innerText;
//   });
// }

// const inputElement = document.querySelector("#input");
// const buttonElements = document.querySelector("#create");
// const listElement = document.querySelector(".list");

// buttonElements.addEventListener("click", () => {
//     const liElement = document.createElement("li");
//     liElement.innerText = inputElement.value;
//     listElement.append(liElement); 
// })

//1
const counterElement = document.querySelector("#counter");
const incrementButtonElement = document.querySelector(".increment");
const decrementButtonElement = document.querySelector(".decrement");

let counterValue = 0;

incrementButtonElement.addEventListener("click", () => {
    counterValue++;
    counterElement.style.color = "green";
    counterElement.innerText = counterValue;
});

decrementButtonElement.addEventListener("click", () => {
    if (counterValue > 0) {
        counterValue--;
        counterElement.style.color = "red";
        counterElement.innerText = counterValue;
    } else {
        counterElement.innerText = "упс, нельзя уменьшать значение ниже нуля";
    }
});


//2

const divElement = document.querySelector(".block");

divElement.addEventListener("mousemove", (event) => {
  const x = event.clientX
  const y = event.clientY
  divElement.innerText = `x = ${x} y=${y}`
})


//3

const inputElement = document.querySelector("#input");

inputElement.addEventListener("input", (event) => {
  document.body.style.backgroundColor = "white"
  document.body.style.backgroundColor = event.target.value
})