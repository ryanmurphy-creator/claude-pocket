let apiUrl = '';
let currentTab = null;

// Load settings and current tab info
async function initialize() {
  // Load API URL from storage
  const result = await chrome.storage.sync.get(['apiUrl']);
  if (result.apiUrl) {
    apiUrl = result.apiUrl;
    document.getElementById('apiUrl').value = apiUrl;
    document.getElementById('settingsSection').style.display = 'none';
    document.getElementById('saveButton').disabled = false;
  }

  // Get current tab
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  currentTab = tab;

  if (tab) {
    document.getElementById('pageTitle').textContent = tab.title;
    document.getElementById('pageUrl').textContent = tab.url;
    document.getElementById('pageInfo').style.display = 'block';
  }

  // Update open app link
  const appUrl = apiUrl.replace(/:\d+$/, ':3000');
  document.getElementById('openApp').href = appUrl || 'http://localhost:3000';
}

// Save settings
document.getElementById('saveSettings').addEventListener('click', async () => {
  const url = document.getElementById('apiUrl').value.trim();
  if (!url) {
    showStatus('Please enter an API URL', 'error');
    return;
  }

  await chrome.storage.sync.set({ apiUrl: url });
  apiUrl = url;
  document.getElementById('settingsSection').style.display = 'none';
  document.getElementById('saveButton').disabled = false;
  showStatus('Settings saved!', 'success');
});

// Save article
document.getElementById('saveButton').addEventListener('click', async () => {
  if (!currentTab || !apiUrl) return;

  const button = document.getElementById('saveButton');
  button.disabled = true;
  button.textContent = 'Saving...';

  try {
    const response = await fetch(`${apiUrl}/api/articles`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        url: currentTab.url
      })
    });

    if (!response.ok) {
      const data = await response.json();
      throw new Error(data.error || 'Failed to save article');
    }

    showStatus('Article saved successfully!', 'success');
    button.textContent = 'Saved!';

    // Reset button after 2 seconds
    setTimeout(() => {
      button.textContent = 'Save to Claude Pocket';
      button.disabled = false;
    }, 2000);
  } catch (error) {
    showStatus(`Error: ${error.message}`, 'error');
    button.textContent = 'Save to Claude Pocket';
    button.disabled = false;
  }
});

// Show status message
function showStatus(message, type) {
  const status = document.getElementById('status');
  status.textContent = message;
  status.className = `status ${type}`;
  status.style.display = 'block';

  if (type === 'success') {
    setTimeout(() => {
      status.style.display = 'none';
    }, 3000);
  }
}

// Initialize on load
initialize();
