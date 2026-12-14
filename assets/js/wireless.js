const speed = document.querySelector("#speed");
const deployment = document.querySelector("#deployment");
const reading = document.querySelector("#reading");
const chart = document.querySelector("#throughput");

function plot(values) {
  const { width, height } = chart.getBoundingClientRect();
  const scale = window.devicePixelRatio || 1;
  chart.width = Math.round(width * scale);
  chart.height = Math.round(height * scale);
  const c = chart.getContext("2d");
  c.scale(scale, scale);
  const left = 41;
  const bottom = height - 32;
  const x = seconds => left + (width - left - 18) * seconds / 20;
  const y = mbps => bottom - (bottom - 32) * mbps / 400;
  const palette = getComputedStyle(document.documentElement);
  c.font = '13px Inter, sans-serif';
  c.fillStyle = palette.getPropertyValue("--muted");
  c.fillText("Mbps", 4, 13);
  c.textAlign = "right";
  c.strokeStyle = palette.getPropertyValue("--rule");
  for (let v = 0; v <= 400; v += 100) {
    c.fillText(v, left - 9, y(v) + 4);
    c.beginPath();
    c.moveTo(left, y(v));
    c.lineTo(x(20), y(v));
    c.stroke();
  }
  c.textAlign = "center";
  for (let t = 0; t <= 20; t += 5) c.fillText(t + " s", x(t), bottom + 23);
  c.beginPath();
  // Center each mean in its 200 ms time bin.
  values.forEach((value, i) => c.lineTo(x((i + 0.5) * 0.2), y(value)));
  c.strokeStyle = palette.getPropertyValue("--accent");
  c.lineWidth = 2.5;
  c.lineJoin = "round";
  c.stroke();
}

async function loadTraces() {
  const response = await fetch("/assets/data/wireless.json");
  if (!response.ok) throw new Error("Missing trace data");
  const traces = await response.json();
  function render() {
    const run = traces[deployment.value][speed.value];
    reading.textContent = run.mean.toFixed(2) + " Mbps mean throughput · " + run.changes + " serving cell changes";
    chart.setAttribute("aria-label", "Throughput at " + speed.value + " mph over 20 seconds. " + reading.textContent);
    plot(run.values);
  }
  for (const menu of [speed, deployment]) menu.addEventListener("change", render);
  new ResizeObserver(render).observe(chart);
  new MutationObserver(render).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  render();
}

loadTraces().catch(() => {
  chart.hidden = true;
  reading.textContent = "The graph could not load. The original CSV files are linked below.";
});
