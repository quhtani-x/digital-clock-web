const timeEl = document.getElementById("time");
const dateEl = document.getElementById("date");

function pad(n) {
  // add a leading zero so 9 becomes 09
  return String(n).padStart(2, "0");
}

function tick() {
  const now = new Date();
  // build the HH:MM:SS string
  timeEl.textContent = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;

  // and a nice readable date
  dateEl.textContent = now.toLocaleDateString(undefined, {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

tick();              // run once right away so it doesnt start blank
setInterval(tick, 1000); // then update every second
