import ExecutionEnvironment from '@docusaurus/ExecutionEnvironment';

// Marks the document as scrolled, for styling the sticky navbar.
if (ExecutionEnvironment.canUseDOM) {
  const update = () =>
    document.documentElement.toggleAttribute('data-scrolled', window.scrollY > 0);
  window.addEventListener('scroll', update, {passive: true});
  update();
}
