document.getElementById("save").onclick = () => {
  const key = document.getElementById("apiKey").value;

  chrome.storage.local.set({ geminiKey: key }, () => {
    alert("API Key Saved ✅");
  });
};