document.addEventListener('DOMContentLoaded', () => {
  const urlInput = document.getElementById('urlInput');
  const saveButton = document.getElementById('saveButton');
  const statusElement = document.getElementById('status');

  saveButton.addEventListener('click', () => {
    const newUrl = urlInput.value;
    if (newUrl) {
      console.log('Sending update message to background script.');
      // Send a message to the background script
      chrome.runtime.sendMessage({ type: 'updateRedirectRule', newUrl: newUrl }, (response) => {
        if (response && response.success) {
          statusElement.textContent = 'Rule updated successfully!';
        } else {
          statusElement.textContent = 'Failed to update rule.';
        }
      });
    }
  });
});
