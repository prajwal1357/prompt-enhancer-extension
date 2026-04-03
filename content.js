function getInputBox() {
  let el = document.querySelector("textarea");
  if (el) return el;

  el = document.querySelector('[contenteditable="true"]');
  if (el) return el;

  return null;
}

// Get text
function getPrompt(input) {
  if (input.tagName === "TEXTAREA") {
    return input.value;
  } else {
    return input.innerText;
  }
}

// Set text
function setPrompt(input, text) {
  if (input.tagName === "TEXTAREA") {
    input.value = text;
  } else {
    input.innerText = text;
  }
}

function injectButton() {
  const input = getInputBox();
  if (!input) return;

  if (document.getElementById("enhance-btn")) return;

  const btn = document.createElement("button");
  btn.innerText = "✨ Enhance";
  btn.id = "enhance-btn";

  btn.style.display = "block";
  btn.style.margin = "8px 0";
  btn.style.padding = "6px 12px";
  btn.style.cursor = "pointer";

  const container = input.closest("form") || input.parentElement;
  container.parentElement.insertBefore(btn, container);

  btn.onclick = () => {
    const original = getPrompt(input);

    if (!original.trim()) {
      alert("Type something first");
      return;
    }

    // 🔥 Mock enhancement (we’ll replace with Gemini later)
    const enhanced = `Act as an expert.\n\nImprove this prompt:\n${original}\n\nProvide a clear, structured, and detailed response.`;

    setPrompt(input, enhanced);
  };
}

setInterval(injectButton, 2000);