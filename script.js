async function loadBooks() {
  const res = await fetch("data.json");
  return res.json();
}

function padNum(n) {
  return String(n).padStart(2, "0");
}

function buildBookCard(b) {
  return `
    <article class="tumblr-card p-7 min-h-[340px] flex flex-col justify-between">
      <div>
        <div class="flex items-center justify-between text-sm text-[#777777] mb-4">
          <span>${b.genre.toLowerCase()}:</span>
          <span>mood ${b.mood}/10</span>
        </div>
        ${b.cover
      ? `<img src="${b.cover}" alt="${b.title}" class="w-full max-h-80 object-cover border border-[#e5e5e5] mb-5" />`
      : ""
    }
        <h3 class="text-[21px] font-normal text-[#141414] leading-snug">${b.title}</h3>
        <p class="text-sm text-[#6b6b6b] mt-1 mb-4">${b.author} · ${b.pages} pp.</p>
        <div class="tumblr-quote">
          ${b.note}
        </div>
        <p class="text-sm text-[#777777] mt-4">(via mercan)</p>
      </div>
      <div class="tumblr-footer">
        <div class="tumblr-actions"><span>↻</span><span>♡</span><span>⇪</span></div>
        <span>#${padNum(b.index)}</span>
      </div>
    </article>
  `;
}

function estimateWeight(b) {
  return 260 + (b.note ? b.note.length * 0.9 : 0) + (b.cover ? 220 : 0);
}

function renderCards(books) {
  const cols = [
    document.getElementById("col-1"),
    document.getElementById("col-2"),
    document.getElementById("col-3")
  ];

  const weights = [520, 980, 560];

  books.forEach((b) => {
    const targetIdx = weights.indexOf(Math.min(...weights));
    cols[targetIdx].insertAdjacentHTML("beforeend", buildBookCard(b));
    weights[targetIdx] += estimateWeight(b);
  });
}

function renderCharts(books) {
  const moodCtx = document.getElementById("moodChart");
  new Chart(moodCtx, {
    type: "line",
    data: {
      labels: books.map((b) => `#${padNum(b.index)}`),
      datasets: [
        {
          label: "Mood",
          data: books.map((b) => b.mood),
          borderColor: "#141414",
          backgroundColor: "rgba(139, 30, 36, 0.10)",
          borderWidth: 1.8,
          tension: 0.25,
          pointRadius: 3.5,
          pointBackgroundColor: "#8b1e24"
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        y: { min: 0, max: 10, ticks: { stepSize: 2, font: { size: 12 } } },
        x: { ticks: { font: { size: 11 } } }
      }
    }
  });

  const counts = {};
  books.forEach((b) => {
    counts[b.genre] = (counts[b.genre] || 0) + 1;
  });

  const pieCtx = document.getElementById("genrePieChart");
  new Chart(pieCtx, {
    type: "pie",
    data: {
      labels: Object.keys(counts),
      datasets: [
        {
          data: Object.values(counts),
          backgroundColor: ["#141414", "#8b1e24", "#666666", "#bdbdbd"],
          borderColor: "#ffffff",
          borderWidth: 2
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: "bottom",
          labels: {
            font: { size: 13 },
            padding: 16,
            boxWidth: 13
          }
        }
      }
    }
  });
}

loadBooks().then((books) => {
  renderCharts(books);
  renderCards(books);
});