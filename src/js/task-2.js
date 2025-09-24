const input = document.querySelector("#controls input");
const btnNew = document.querySelector('[data-action="render"]');
const btnDelete = document.querySelector('[data-action="destroy"]');
const divs = document.getElementById("boxes");

const randomColor = () =>
  `rgb(${Math.floor(Math.random() * 256)}, ${Math.floor(
    Math.random() * 256
  )}, ${Math.floor(Math.random() * 256)})`;

const createDivs = (amount) => {
  let size = 30;

  for (let i = 0; i < amount; i++) {
    const div = document.createElement("div");
    div.style.width = `${size}px`;
    div.style.height = `${size}px`;
    div.style.backgroundColor = randomColor();
    divs.appendChild(div);
    size += 10;
  }
};

btnNew.addEventListener("click", () => createDivs(Number(input.value)));
btnDelete.addEventListener("click", destroyBoxes);
