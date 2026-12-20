let booksData = [];

function setup() {
  const holder = document.getElementById("p5-holder");
  const w = holder ? Math.min(holder.clientWidth || 640, 680) : 640;
  const canvas = createCanvas(w, 420);
  canvas.parent("p5-holder");
  noLoop();

  fetch("data.json")
    .then((r) => r.json())
    .then((d) => {
      booksData = d;
      redraw();
    });
}

function draw() {
  background(255);
  if (!booksData.length) return;

  const rowH = (height - 24) / booksData.length;
  textFont("sans-serif");
  textSize(11);

  booksData.forEach((b, i) => {
    const y = 12 + i * rowH;
    const barW = map(b.pages, 90, 900, 36, width - 210);

    fill(30);
    noStroke();
    text(b.title, 12, y + rowH * 0.72);

    fill(b.mood >= 7 ? "#7f1d1d" : b.mood <= 4 ? "#737373" : "#111111");
    rect(195, y + 3, barW, Math.max(6, rowH - 6));
  });
}