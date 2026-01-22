// Background script: Handles extension lifecycle and communication with content scripts
import browser from "../shared/api";

browser.runtime.onInstalled.addListener(() => {
  // Initialize extension on install or update - add setup logic here
  console.log("Tab Workspace installed");
});

browser.action.onClicked.addListener(async (tab) => {
  // Handle toolbar icon click - communicate with content script on the active tab
  if (!tab.id) return;

  await browser.tabs.sendMessage(tab.id, {
    type: "ACTION_CLICKED",
  });
});
