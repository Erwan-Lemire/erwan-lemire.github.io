const highlightTimers = new WeakMap<Element, number>();

function highlight(element: HTMLElement): void {
  const activeTimer = highlightTimers.get(element);

  if (activeTimer !== undefined) {
    window.clearTimeout(activeTimer);
  }

  element.classList.remove('search-target-highlight');
  void element.offsetWidth;
  element.classList.add('search-target-highlight');

  const timer = window.setTimeout(() => {
    element.classList.remove('search-target-highlight');
    highlightTimers.delete(element);
  }, 2800);

  highlightTimers.set(element, timer);
}

export function scrollToSection(id: string): void {
  const element = document.getElementById(id);

  if (!element) {
    return;
  }

  highlight(element);
  element.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
