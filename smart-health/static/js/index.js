// LongShot project page: copy-to-clipboard for the BibTeX block (plain JS, no dependencies).
document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('.copy-bib').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const label = btn.querySelector('span:last-child');
      const text = document.getElementById(btn.dataset.target).innerText;
      try {
        navigator.clipboard.writeText(text).then(function () {
          label.textContent = 'Copied';
          setTimeout(function () { label.textContent = 'Copy'; }, 1500);
        }, function () {});
      } catch (e) { /* clipboard unavailable, leave the button as is */ }
    });
  });
});
