let booksData = [];

function setup() {
  const holder = document.getElementById("p5-holder");
  const w = holder ? Math.max(holder.clientWidth || 360, 320) : 360;
  const canvas = createCanvas(w, 540);
  canvas.parent("p5-holder");

  fetch("data.json")
    .then((r) => r.json())
    .then((d) => {
      booksData = d;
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
    const labelW = width * 0.56;
    const barMax = width - labelW - 22;
    const barW = map(b.pages, 90, 1300, 14, Math.max(barMax, 30));
    const isHovered = mouseY >= y && mouseY < y + rowH && mouseX >= 0 && mouseX <= width;

    fill(isHovered ? "#8b1e24" : "#141414");
    noStroke();
    const shortTitle = b.title.length > 24 ? b.title.slice(0, 23) + "…" : b.title;
    text(`#${String(b.index).padStart(2, "0")} ${shortTitle}`, 10, y + rowH * 0.72);

    fill(isHovered ? "#8b1e24" : b.mood >= 7 ? "#141414" : b.mood <= 4 ? "#9e9e9e" : "#595959");
    rect(labelW, y + 3, barW, Math.max(7, rowH - 8));
  });

  if (mouseX > 0 && mouseX < width && mouseY > 0 && mouseY < height) {
    textSize(18);
    text("🕯️", mouseX + 8, mouseY + 6);
  }
}