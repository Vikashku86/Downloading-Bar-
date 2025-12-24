let progress = 0;

const bar = document.getElementById("progressBar");
const text = document.getElementById("progressText");
const statu = document.getElementById("status");

const interval = setInterval(() => {
  progress++;

  bar.style.width = progress + "%";
  text.innerText = progress + "%";

  if (progress === 100) {
    clearInterval(interval);
    statu.innerText = "Downloaded ✔";
  }
},100 );
