function getInputBox() {
  let el = document.querySelector("textarea");
  if (el) return el;

  el = document.querySelector('[contenteditable="true"]');
  if (el) return el;

  return null;
}

function injectButton() {
  const input = getInputBox();
  if (!input) return;

  if (document.getElementById("enhance-btn")) return;

  const btn = document.createElement("button");
  btn.innerText = "✨ Enhance";
  btn.id = "enhance-btn";

  // Better styling
  btn.style.display = "block";
  btn.style.margin = "8px 0";
  btn.style.padding = "6px 12px";
  btn.style.borderRadius = "6px";
  btn.style.border = "1px solid #ccc";
  btn.style.background = "#fff";
  btn.style.cursor = "pointer";

  // Find a stable container
  const container = input.closest("form") || input.parentElement;

  // Insert button ABOVE container
  container.parentElement.insertBefore(btn, container);

  btn.onclick = () => {
    alert("Button working ✅");
  };
}

setInterval(injectButton, 2000);