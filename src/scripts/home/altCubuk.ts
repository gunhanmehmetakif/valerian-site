// The mobile buy bar is shown once the hero has scrolled away.
export function init(hero: HTMLElement): () => void {
  const buy = document.querySelector<HTMLElement>('[data-home-buy]');
  if (!buy) return () => {};
  const observer = new IntersectionObserver(([entry]) => buy.classList.toggle('is-visible', !entry.isIntersecting), {
    threshold: 0,
  });
  observer.observe(hero);
  return () => observer.disconnect();
}
