'use client';

import { useLayoutEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

const targets = [
  '.showcase-heading', '.spotlight-layout', '.profile-card', '.about-statement', '.method-grid li', '.feature-project', '.impact-grid', '.credential-list article', '.section-title', '.project-card', '.service-list article', '.process li',
  '.timeline article', '.skill-list > div', '.lab-list article', '.gallery-section > h2', '.gallery',
  '.case-content .prose section', '.case-content aside', '.cta',
].join(', ');

export function ScrollReveal() {
  const pathname = usePathname();

  const seenElements = useRef(new WeakSet<Element>());

  useLayoutEffect(() => {
    const main = document.getElementById('content');
    if (!main || !('IntersectionObserver' in window)) return;

    const seen = seenElements.current;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        seen.add(target);
        if (target.getAttribute('data-scroll-state') !== 'pending') continue;
        if (reducedMotion.matches || target.matches(':focus-within')) {
          target.removeAttribute('data-scroll-state');
        } else {
          target.setAttribute('data-scroll-state', 'revealed');
        }
      }
    });

    const observe = (target: Element) => {
      if (seen.has(target)) return;
      // Once an element could already have been seen, never hide it to animate it.
      if (target.getBoundingClientRect().top < window.innerHeight + 24 || reducedMotion.matches) {
        seen.add(target);
        return;
      }
      target.setAttribute('data-scroll-state', 'pending');
      observer.observe(target);
    };

    const showFocused = (event: FocusEvent) => {
      if (!(event.target instanceof Element)) return;
      let target = event.target.closest('[data-scroll-state]');
      while (target && main.contains(target)) {
        seen.add(target);
        observer.unobserve(target);
        target.removeAttribute('data-scroll-state');
        target = target.parentElement?.closest('[data-scroll-state]') ?? null;
      }
    };

    const clearPending = () => {
      main.querySelectorAll('[data-scroll-state="pending"]').forEach(target => {
        observer.unobserve(target);
        target.removeAttribute('data-scroll-state');
        if (reducedMotion.matches) seen.add(target);
      });
    };

    const handleMotionPreference = () => {
      if (reducedMotion.matches) clearPending();
    };

    main.querySelectorAll(targets).forEach(observe);
    reducedMotion.addEventListener('change', handleMotionPreference);
    main.addEventListener('focusin', showFocused);

    // Project filters can replace cards without changing the route.
    const mutations = new MutationObserver(records => {
      for (const record of records) {
        for (const node of record.removedNodes) {
          if (!(node instanceof Element) || main.contains(node)) continue;
          const clearRemoved = (target: Element) => {
            observer.unobserve(target);
            if (target.getAttribute('data-scroll-state') === 'pending') target.removeAttribute('data-scroll-state');
          };
          clearRemoved(node);
          node.querySelectorAll(targets).forEach(clearRemoved);
        }
        for (const node of record.addedNodes) {
          if (!(node instanceof Element) || !main.contains(node)) continue;
          if (node.matches(targets)) observe(node);
          node.querySelectorAll(targets).forEach(observe);
        }
      }
    });
    mutations.observe(main, { childList: true, subtree: true });

    return () => {
      mutations.disconnect();
      observer.disconnect();
      main.removeEventListener('focusin', showFocused);
      reducedMotion.removeEventListener('change', handleMotionPreference);
      clearPending();
    };
  }, [pathname]);

  return null;
}
