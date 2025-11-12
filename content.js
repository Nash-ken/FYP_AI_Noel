browser.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg.type === "GET_PAGE_HTML") {
    // Get the full HTML of the page
    sendResponse({ html: document.documentElement.outerHTML });
  }
});
