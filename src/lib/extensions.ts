export async function runOnActiveTab(func: (...args: any[]) => void) {
  const [tab] = await browser.tabs.query({ active: true, currentWindow: true });
  await browser.scripting.executeScript({
    target: { tabId: tab.id },
    func,
  });
}
