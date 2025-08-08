document.getElementById("run").addEventListener("click", async () => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  chrome.scripting.executeScript({
    target: { tabId: tab.id },
    function: () => {
      if (window.startOneClickFlow) {
        window.startOneClickFlow();
      } else {
        console.warn("startOneClickFlow not defined");
      }
    }
  });
});
