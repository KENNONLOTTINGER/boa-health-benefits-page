// Quick-action handlers — demo only, no real operations performed

document.addEventListener('DOMContentLoaded', () => {
  // Animate progress bar on load
  const fill = document.querySelector('.progress-fill');
  if (fill) {
    const pct = fill.dataset.pct || '0';
    fill.style.width = pct + '%';
  }

  // Quick action buttons
  const actions = {
    'submit-claim':   'Submit a Claim feature is not available in this demo preview.',
    'view-card':      'Card details are not available in this demo preview.',
    'download-stmt':  'Statement download is not available in this demo preview.',
  };

  Object.entries(actions).forEach(([id, msg]) => {
    const btn = document.getElementById(id);
    if (btn) {
      btn.addEventListener('click', () => {
        alert('⚠️ DEMO PREVIEW\n\n' + msg + '\n\nThis page is a non-affiliated mockup for demonstration purposes only.');
      });
    }
  });
});
