chrome.runtime.onInstalled.addListener(() => {
  console.log("Extension installed successfully!");
});

chrome.commands.onCommand.addListener((command) => {
  chrome.tabs.query({active: true, currentWindow: true}, (tabs) => {
    if (tabs.length > 0) {
      chrome.tabs.sendMessage(tabs[0].id, {action: command});
    }
  });
});