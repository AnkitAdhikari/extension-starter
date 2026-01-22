// Content script: Injected into web pages to interact with page content
import browser from "../shared/api";
import { isExtensionMessage } from "../shared/typeGuards";

browser.runtime.onMessage.addListener((message: unknown) => {
  // Listen for messages from background script
  if (!isExtensionMessage(message)) return;

  if (message.type === "ACTION_CLICKED") {
    // Handle toolbar button click - add page manipulation logic here
    console.log("Toolbar button clicked on this page");
  }
});
