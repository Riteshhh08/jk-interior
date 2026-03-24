'use client';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export function initAllGSAP(): void {
  if (typeof window === 'undefined') return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  gsap.utils.toArray<HTMLElement>('[data-gold-line]').forEach((el) => {
    gsap.fromTo(
      el,
      { scaleX: 0, transformOrigin: 'left center' },
      {
        scaleX: 1,
        duration: 0.9,
        ease: 'power3.inOut',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
      },
    );
  });

  gsap.utils.toArray<HTMLElement>('[data-char-reveal]').forEach((el) => {
    if (el.dataset.ready === '1') return;

    const originalText = el.textContent ?? '';
    el.dataset.ready = '1';
    el.innerHTML = originalText
      .split('')
      .map((char) => {
        const value = char === ' ' ? '&nbsp;' : char;
        return `<span style="display:inline-block;opacity:0;transform:translateY(18px)">${value}</span>`;
      })
      .join('');

    gsap.to(el.querySelectorAll('span'), {
      opacity: 1,
      y: 0,
      duration: 0.42,
      stagger: 0.016,
      ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 82%', once: true },
    });
  });

  gsap.utils.toArray<HTMLElement>('[data-img-reveal]').forEach((el) => {
    gsap.fromTo(
      el,
      { clipPath: 'inset(100% 0% 0% 0%)' },
      {
        clipPath: 'inset(0% 0% 0% 0%)',
        duration: 1,
        ease: 'power4.inOut',
        scrollTrigger: { trigger: el, start: 'top 86%', once: true },
      },
    );
  });

  gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
    const depth = parseFloat(el.dataset.parallax ?? '28');
    gsap.to(el, {
      y: depth,
      ease: 'none',
      scrollTrigger: {
        trigger: el,
        start: 'top bottom',
        end: 'bottom top',
        scrub: true,
      },
    });
  });
}
