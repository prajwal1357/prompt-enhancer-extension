function injectButton() {
  const textarea = document.querySelector("textarea");

  if (!textarea) return;

  if (document.getElementById("enhance-btn")) return;

  const btn = document.createElement("button");
  btn.innerText = "✨ Enhance";
  btn.id = "enhance-btn";

  btn.style.marginBottom = "8px";
  btn.style.padding = "6px 10px";
  btn.style.cursor = "pointer";

  textarea.parentElement.insertBefore(btn, textarea);

  btn.onclick = () => {
    alert("Button working ✅");
  };
}

// Run repeatedly (AI sites are dynamic)
setInterval(injectButton, 2000);