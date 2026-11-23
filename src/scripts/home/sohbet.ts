import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Sticky chat window (pure CSS sticky): scroll progress of the track decides how many messages show.
export function init(): () => void {
  const section = document.querySelector<HTMLElement>('.home-sohbet');
  const track = section?.querySelector<HTMLElement>('[data-sohbet-track]');
  if (!section || !track) return () => {};
  const msgs = [...section.querySelectorAll<HTMLElement>('[data-msg]')];
  let shown = -2;

  const showUpTo = (n: number) => {
    if (n === shown) return;
    shown = n;
    msgs.forEach((msg, i) => {
      // typing dots only while they are the latest message
      const on = msg.hasAttribute('data-typing') ? i === n : i <= n;
      msg.classList.toggle('show', on);
    });
  };

  section.classList.add('is-live');
  showUpTo(0);
  const trigger = ScrollTrigger.create({
    trigger: track,
    start: 'top top',
    end: 'bottom bottom',
    onUpdate: (self) => showUpTo(Math.min(msgs.length - 1, Math.floor(self.progress * (msgs.length + 0.6)))),
  });

  return () => {
    trigger.kill();
    msgs.forEach((msg) => msg.classList.remove('show'));
    section.classList.remove('is-live');
  };
}
