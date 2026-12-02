// Keep the visitor's section when switching languages. Links work without JavaScript.
document.querySelectorAll('.language-switch a').forEach(link => {
  link.addEventListener('click', () => {
    link.hash = window.location.hash;
  });
});
