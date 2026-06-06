chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "getPageData") {
    const url = window.location.href;
    const rawText = document.body ? document.body.innerText : "";
    const pageText = rawText.slice(0, 1500);
    sendResponse({ url: url, pageText: pageText });
  }
  return true;
});