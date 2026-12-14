const byId = id => document.getElementById(id);
const fields = [byId("length"), byId("width")];
const results = [byId("m2"), byId("ares"), byId("ha")];
const format = new Intl.NumberFormat("uk-UA", { maximumFractionDigits: 8 });

function readMetres(field) {
  const value = field.value.trim().replace(",", ".");
  const valid = /^\d+(\.\d{1,2})?$/.test(value) && Number(value) > 0 && Number(value) <= 100000;
  field.setAttribute("aria-invalid", String(!valid));
  return valid ? Number(value) : NaN;
}

function draw(a, b) {
  const scale = Math.min(300 / a, 155 / b);
  const w = a * scale, h = b * scale;
  const x = 211 - w / 2, y = 125 - h / 2;
  const shape = byId("shape");
  shape.setAttribute("x", x);
  shape.setAttribute("y", y);
  shape.setAttribute("width", w);
  shape.setAttribute("height", h);
  byId("top").setAttribute("x", 211);
  byId("top").setAttribute("y", y - 13);
  byId("top").textContent = format.format(a) + " м";
  byId("side").setAttribute("transform", "translate(" + (x - 13) + " 125) rotate(-90)");
  byId("side").textContent = format.format(b) + " м";
}

function calculate() {
  const [a, b] = fields.map(readMetres);
  const valid = Number.isFinite(a * b);
  byId("drawing").style.display = valid ? "" : "none";
  byId("error").textContent = valid ? "" : "Введіть від 0,01 до 100 000 м, не більше двох цифр після коми.";
  if (!valid) {
    results.forEach(out => out.value = "—");
    return;
  }
  const area = a * b;
  results.forEach((out, i) => out.value = format.format(area / [1, 100, 10000][i]));
  draw(a, b);
}

byId("plot").addEventListener("submit", event => {
  event.preventDefault();
  calculate();
});
fields.forEach(field => field.addEventListener("input", () => {
  results.forEach(out => out.value = "—");
  byId("drawing").style.display = "none";
  byId("error").textContent = "";
  field.removeAttribute("aria-invalid");
}));
calculate();
