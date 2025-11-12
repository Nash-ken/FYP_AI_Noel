browser.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg.type === "GET_EMAIL_BODY") {
    const mailBody = document.querySelector('[role="document"]');
    if (mailBody) {
      sendResponse({ body: mailBody.innerText });
    } else {
      sendResponse({ body: "No email body found" });
    }
  }
});
