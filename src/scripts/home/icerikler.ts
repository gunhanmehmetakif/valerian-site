import gsap from 'gsap';

// The section is pinned and the cards arrive one by one around the bottle.
export function init(): () => void {
  const ingredients = document.querySelector<HTMLElement>('.home-ingredients')!;
  const items = gsap.utils.toArray<HTMLElement>('[data-ingredient]');
  ingredients.classList.add('is-pinned');
  const ingredientsLength = (items.length - 1) * 0.8 + 0.6 + 0.4;
  const ingredientsTl = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: {
      trigger: ingredients,
      start: 'top top',
      end: () => `+=${Math.round(ingredientsLength * 0.6 * window.innerHeight)}`,
      pin: true,
      scrub: 0.4,
      anticipatePin: 1,
      invalidateOnRefresh: true,
    },
  });
  items.forEach((item, i) =>
    ingredientsTl.fromTo(item, { opacity: 0, y: 36 }, { opacity: 1, y: 0, duration: 0.6 }, i * 0.8),
  );
  ingredientsTl.to({}, { duration: 0.4 });

  return () => ingredients.classList.remove('is-pinned');
}

// Small screens: no pin, the cards fade in once when the list scrolls into view.
export function initMobile(): () => void {
  gsap.fromTo(
    '.home-ingredient-item',
    { opacity: 0.5, y: 20 },
    {
      opacity: 1,
      y: 0,
      stagger: 0.08,
      scrollTrigger: { trigger: '.home-ingredient-items', start: 'top 85%', once: true },
    },
  );
  return () => {};
}
