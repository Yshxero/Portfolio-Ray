async function inspect() {
  const res = await fetch("http://localhost:3000/v2");
  const html = await res.text();
  for (const id of ["overview", "pillars", "deployments", "stack", "contact"]) {
    const idx = html.indexOf(`id="${id}"`);
    console.log("=== " + id + " ===");
    console.log(html.slice(Math.max(0, idx - 30), idx + 120));
  }
}
inspect();
