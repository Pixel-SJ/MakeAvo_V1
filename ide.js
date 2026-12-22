(()=>{
"use strict";
const samples={html:`<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>My MakeAcode Page</title>
</head>
<body>
  <main class="card">
    <p class="eyebrow">MY FIRST PROJECT</p>
    <h1>Hello, MakeAcode!</h1>
    <p>Edit the HTML, CSS and JavaScript to make this page yours.</p>
    <button id="helloButton">Click me</button>
    <p id="message" aria-live="polite"></p>
  </main>
</body>
</html>`,
css:`* { box-sizing: border-box; }
body {
  margin: 0;
  min-height: 100vh;
  display: grid;
  place-items: center;
  padding: 24px;
  font-family: system-ui, sans-serif;
  background: linear-gradient(135deg, #dbeafe, #f5d0fe);
  color: #172554;
}
.card {
  width: min(100%, 520px);
  padding: 32px;
  border-radius: 20px;
  background: white;
  box-shadow: 0 18px 50px #17255422;
}
.eyebrow { color: #2563eb; font-weight: 800; letter-spacing: 2px; }
button { border: 0; border-radius: 9px; padding: 12px 18px; background: #2563eb; color: white; cursor: pointer; }`,
js:`const button = document.querySelector("#helloButton");
const message = document.querySelector("#message");

button.addEventListener("click", () => {
  message.textContent = "Great work — your JavaScript is running!";
});`};
let active="html"; const editor=document.querySelector("#code-editor"), frame=document.querySelector("#preview-frame"), status=document.querySelector("#run-message"); const values={...samples};
function choose(tab){values[active]=editor.value;active=tab;editor.value=values[active];document.querySelectorAll(".editor-tab").forEach(b=>{const on=b.dataset.tab===tab;b.classList.toggle("active",on);b.setAttribute("aria-selected",String(on));});document.querySelector("#editor-language").textContent=tab.toUpperCase();}
function run(){values[active]=editor.value;const doc=`<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>${values.css}</style></head><body>${values.html.replace(/<\/?(?:html|head|body)[^>]*>/gi,"").replace(/<title[^>]*>[\s\S]*?<\/title>/gi,"")}<script>${values.js.replace(/<\/script/gi,"<\\/script")}<\/script></body></html>`;frame.srcdoc=doc;status.textContent="Preview updated";}
document.querySelectorAll(".editor-tab").forEach(b=>b.addEventListener("click",()=>choose(b.dataset.tab)));editor.value=values.html;document.querySelector("#run-code").addEventListener("click",run);document.querySelector("#reset-code").addEventListener("click",()=>{Object.assign(values,samples);editor.value=values[active];status.textContent="Starter example restored";run();});editor.addEventListener("input",()=>{values[active]=editor.value;status.textContent="Unsaved edits · run to preview";});run();
})();
