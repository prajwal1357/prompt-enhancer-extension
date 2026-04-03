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

  btn.onclick = async () => {
    const original = getPrompt(input);

    if (!original.trim()) {
      alert("Type something first");
      return;
    }

    const { geminiKey } = await chrome.storage.local.get("geminiKey");

    if (!geminiKey) {
      alert("Please add your Gemini API key in the extension popup");
      return;
    }

    btn.innerText = "✨ Enhancing...";
    btn.disabled = true;

    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1/models/gemini-pro:generateContent?key=${geminiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [
              {
                parts: [
                  {
                    text: `Act as an expert prompt engineer. Improve this prompt:\n\n${original}`,
                  },
                ],
              },
            ],
          }),
        },
      );

      if (!res.ok) {
        throw new Error(`API error: ${res.status} ${res.statusText}`);
      }

      const data = await res.json();
      const enhanced = data.candidates?.[0]?.content?.parts?.[0]?.text;

      if (!enhanced) throw new Error("No response from Gemini");

      setPrompt(input, enhanced);
    } catch (err) {
      alert("Enhancement failed: " + err.message);
    } finally {
      btn.innerText = "✨ Enhance";
      btn.disabled = false;
    }
  };
}

setInterval(injectButton, 2000);
