// On first installation, create a dynamic rule with a default redirect URL.
chrome.runtime.onInstalled.addListener(() => {
  const defaultRule = {
    "id": 1,
    "priority": 1,
    "action": {
      "type": "redirect",
      "redirect": { "url": "https://placehold.co/400x300/f06d0a/ffffff?text=FROG" }
    },
    "condition": {
      "resourceTypes": ["image"]
    }
  };

  chrome.declarativeNetRequest.updateDynamicRules({
    addRules: [defaultRule]
  }, () => {
    if (chrome.runtime.lastError) {
      console.error("Failed to add initial rule:", chrome.runtime.lastError.message);
    }
  });
});

// Listen for messages from the popup script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.type === 'updateRedirectRule') {
    updateRule(request.newUrl, sendResponse);
    return true; // Indicates an asynchronous response
  }
});

// Function to update the declarativeNetRequest rule
const updateRule = async (redirectUrl, sendResponse = null) => {
  const rule = {
    "id": 1,
    "priority": 1,
    "action": {
      "type": "redirect",
      "redirect": { "url": redirectUrl }
    },
    "condition": {
      "resourceTypes": ["image"]
    }
  };

  try {
    await chrome.declarativeNetRequest.updateDynamicRules({
      removeRuleIds: [1],
      addRules: [rule]
    });
    console.log(`Successfully updated rule to redirect to: ${redirectUrl}`);
    if (sendResponse) sendResponse({ success: true });
  } catch (e) {
    console.error("Failed to update dynamic rule:", e);
    if (sendResponse) sendResponse({ success: false });
  }
};
