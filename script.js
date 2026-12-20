async function loadBooks() {
  const res = await fetch("data.json");
  return res.json();
}

function renderCards(books) {
  const container = document.getElementById("sec-log");
  container.innerHTML = books
    .map(
      (b) => `
      <article class="tumblr-card p-4 flex flex-col justify-between">
        <div>
          <div class="flex items-center justify-between meta-font text-[11px] text-neutral-400 mb-2">
            <span>${b.genre}</span>
            <span>${b.date}</span>
          </div>
          <h3 class="text-base font-semibold text-neutral-900">${b.title}</h3>
          <p class="meta-font text-xs text-neutral-500 mb-3">${b.author}</p>
          <blockquote class="border-l-2 border-neutral-900 pl-3 text-sm text-neutral-700 leading-relaxed">
            ${b.note}
          </blockquote>
        </div>
        <div class="mt-4 pt-2 border-t border-neutral-100 flex items-center justify-between meta-font text-[11px] text-neutral-400">
          <span>${b.pages} pp.</span>
          <span>mood ${b.mood}/10</span>
        </div>
      </article>
    `
    )
    .join("");
}

function renderCharts(books) {
  const moodCtx = document.getElementById("moodChart");
  new Chart(moodCtx, {
    type: "line",
    data: {
      labels: books.map((b) => `${b.month} · ${b.title.split(" ")[0]}`),
      datasets: [
        {
          label: "Mood",
          data: books.map((b) => b.mood),
          borderColor: "#111111",
          backgroundColor: "rgba(127, 29, 29, 0.12)",
          borderWidth: 1.5,
          tension: 0.25,
          pointRadius: 3,
          pointBackgroundColor: "#7f1d1d"
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        y: { min: 0, max: 10, ticks: { stepSize: 2 } },
        x: { ticks: { maxRotation: 45, font: { size: 10 } } }
      }
    }
  });

  const counts = {};
  books.forEach((b) => {
    counts[b.genre] = (counts[b.genre] || 0) + 1;
  });

  const genreCtx = document.getElementById("genreChart");
  new Chart(genreCtx, {
    type: "bar",
    data: {
      labels: Object.keys(counts),
      datasets: [
        {
          label: "Books",
          data: Object.values(counts),
          backgroundColor: ["#111111", "#525252", "#7f1d1d", "#a3a3a3"]
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: { y: { beginAtZero: true, ticks: { stepSize: 2 } } }
    }
  });
}

loadBooks().then((books) => {
  renderCharts(books);
  renderCards(books);
});