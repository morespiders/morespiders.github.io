// Runs any <canvas data-shader="file.frag"> and prints any <pre data-source="file.frag">.
(() => {
const load = async url => {
  const r = await fetch(url, { cache: "no-cache" });
  if (!r.ok) throw new Error(`Could not load ${url}`);
  return r.text();
};
const help = "Shader files only load from a web server (GitHub Pages or a local server), not from a double-clicked file.";

document.querySelectorAll("[data-source]").forEach(async el => {
  try { el.textContent = await load(el.dataset.source); }
  catch { el.textContent = help; }
});

document.querySelectorAll("canvas[data-shader]").forEach(async canvas => {
  const gl = canvas.getContext("webgl");
  if (!gl) return;
  gl.getExtension("OES_standard_derivatives");
  let source;
  try { source = await load(canvas.dataset.shader); }
  catch { console.warn(help); return; }

  const program = gl.createProgram();
  const vertex = "attribute vec2 p; void main(){ gl_Position = vec4(p,0.,1.); }";
  for (const [type, src] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, source]]) {
    const s = gl.createShader(type);
    gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS))
      console.error(canvas.dataset.shader, gl.getShaderInfoLog(s));
    gl.attachShader(program, s);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 3,-1, -1,3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

  const U = n => gl.getUniformLocation(program, n);
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let mouse = [-9999, -9999];

  function colors() {
    const css = getComputedStyle(document.documentElement);
    for (const [uniform, name] of [["bg", "--bg"], ["ink", "--accent"]]) {
      const n = parseInt(css.getPropertyValue(name).trim().slice(1), 16);
      gl.uniform3f(U(uniform), (n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255);
    }
  }
  function draw(t = 0) {
    const d = Math.min(devicePixelRatio, 2);
    const w = canvas.clientWidth * d | 0, h = canvas.clientHeight * d | 0;
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w; canvas.height = h; gl.viewport(0, 0, w, h);
    }
    gl.uniform2f(U("res"), w, h);
    gl.uniform2f(U("mouse"), mouse[0] * d, mouse[1] * d);
    gl.uniform1f(U("time"), t / 1000);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (!still) requestAnimationFrame(draw);
  }
  canvas.addEventListener("pointermove", e => mouse = [e.offsetX, canvas.clientHeight - e.offsetY]);
  canvas.addEventListener("pointerleave", () => mouse = [-9999, -9999]);
  addEventListener("themechange", () => { colors(); if (still) draw(); });
  if (still) addEventListener("resize", () => draw());
  colors(); draw();
});
})();
