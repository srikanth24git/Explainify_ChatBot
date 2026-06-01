// content.js
document.addEventListener('mouseup', () => {
  const selectedText = window.getSelection().toString();
  if (selectedText.length > 0) {
    // Send the selected text to the React App (storage is easiest)
    chrome.storage.local.set({ 'selectedText': selectedText });
  }
});