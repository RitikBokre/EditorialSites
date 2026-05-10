const imgArr = [
  {
    src: "https://imgd.aeplcdn.com/1056x594/n/96ucaib_1891017.png",
    color: "white",
  },
  {
    src: "https://imgd.aeplcdn.com/1056x594/n/ziutaib_1891677.png",
    color: "black",
  },
  {
    src: "https://imgd.aeplcdn.com/1056x594/n/jxvcaib_1891019.png",
    color: "red",
  },
  {
    src: "https://imgd.aeplcdn.com/1056x594/n/nzadaib_1891021.png",
    color: "silver",
  },
];

const divEl = document.querySelectorAll(".img-wrapper");

async function wait(params) {
  return new Promise((res) => {
    setTimeout(res, 2000);
  });
}

async function animate(index, prev) {
  divEl[index].classList.remove("none");
  divEl[index].classList.add("width-full");
  await wait();
  if (prev) {
    prev.classList.add("none");
    prev.classList.remove("width-full");
  }
  animate((index + 1) % divEl.length,divEl[index]);
}

animate(0);
