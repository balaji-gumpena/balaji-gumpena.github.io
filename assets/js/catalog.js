/* Homepage and collection topic navigation. */
(() => {
  const topics = [...document.querySelectorAll('.topic-panel')];
  topics.forEach(panel => panel.addEventListener('toggle', () => {
    if (panel.open) topics.forEach(other => { if (other !== panel) other.open = false; });
  }));
  const openTopicFromHash = () => {
    const panel = topics.find(item => `#${item.id}` === location.hash);
    if (panel) {
      topics.forEach(other => { other.open = other === panel; });
    }
  };
  openTopicFromHash();
  addEventListener('hashchange', openTopicFromHash);
})();
