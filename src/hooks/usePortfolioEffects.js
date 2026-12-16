import { useEffect } from 'react';

export function usePortfolioEffects() {
  useEffect(() => {
    const cleanups = [];
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const dot = document.querySelector('.cursor-dot');
    const ring = document.querySelector('.cursor-ring');

    if (isFinePointer && dot && ring) {
      let mouseX = window.innerWidth / 2;
      let mouseY = window.innerHeight / 2;
      let ringX = mouseX;
      let ringY = mouseY;
      let cursorFrame = 0;

      document.body.classList.add('has-cursor');

      const animateCursor = () => {
        ringX += (mouseX - ringX) * 0.15;
        ringY += (mouseY - ringY) * 0.15;
        ring.style.transform = `translate(${ringX}px, ${ringY}px)`;

        if (Math.abs(mouseX - ringX) > 0.1 || Math.abs(mouseY - ringY) > 0.1) {
          cursorFrame = requestAnimationFrame(animateCursor);
        } else {
          cursorFrame = 0;
        }
      };

      const onMouseMove = (event) => {
        mouseX = event.clientX;
        mouseY = event.clientY;
        dot.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
        if (reduceMotion) {
          ring.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
        } else if (!cursorFrame) {
          cursorFrame = requestAnimationFrame(animateCursor);
        }
      };

      window.addEventListener('mousemove', onMouseMove, { passive: true });
      cleanups.push(() => {
        window.removeEventListener('mousemove', onMouseMove);
        cancelAnimationFrame(cursorFrame);
        document.body.classList.remove('has-cursor');
      });

      document.querySelectorAll('[data-cursor]').forEach((element) => {
        const onEnter = () => {
          ring.classList.add('is-hover');
          ring.dataset.label = element.dataset.cursor === 'view' ? 'View' : '';
        };
        const onLeave = () => ring.classList.remove('is-hover');

        element.addEventListener('mouseenter', onEnter);
        element.addEventListener('mouseleave', onLeave);
        cleanups.push(() => {
          element.removeEventListener('mouseenter', onEnter);
          element.removeEventListener('mouseleave', onLeave);
        });
      });

      (reduceMotion ? [] : document.querySelectorAll('.magnetic')).forEach((element) => {
        const onMove = (event) => {
          const rect = element.getBoundingClientRect();
          const x = event.clientX - rect.left - rect.width / 2;
          const y = event.clientY - rect.top - rect.height / 2;
          element.style.transform = `translate(${x * 0.25}px, ${y * 0.35}px)`;
        };
        const onLeave = () => {
          element.style.transform = '';
        };

        element.addEventListener('mousemove', onMove);
        element.addEventListener('mouseleave', onLeave);
        cleanups.push(() => {
          element.removeEventListener('mousemove', onMove);
          element.removeEventListener('mouseleave', onLeave);
        });
      });

      (reduceMotion ? [] : document.querySelectorAll('.tilt')).forEach((element) => {
        const onMove = (event) => {
          const rect = element.getBoundingClientRect();
          const x = (event.clientX - rect.left) / rect.width;
          const y = (event.clientY - rect.top) / rect.height;
          const rotateX = (y - 0.5) * -6;
          const rotateY = (x - 0.5) * 8;
          element.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        };
        const onLeave = () => {
          element.style.transform = '';
        };

        element.addEventListener('mousemove', onMove);
        element.addEventListener('mouseleave', onLeave);
        cleanups.push(() => {
          element.removeEventListener('mousemove', onMove);
          element.removeEventListener('mouseleave', onLeave);
        });
      });
    }

    const fadeElements = document.querySelectorAll('.fade-up');
    if (!reduceMotion && 'IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 },
      );

      fadeElements.forEach((element) => observer.observe(element));
      cleanups.push(() => observer.disconnect());
    } else {
      fadeElements.forEach((element) => element.classList.add('visible'));
    }

    const progressBar = document.querySelector('.scroll-progress span');
    const heroBackground = document.querySelector('.hero-bg-text');
    const heroOrb = document.querySelector('.hero-orb');
    const hero = document.querySelector('#hero');

    const onScroll = () => {
      const documentElement = document.documentElement;
      const scrollableHeight = Math.max(
        1,
        documentElement.scrollHeight - documentElement.clientHeight,
      );
      const progress = documentElement.scrollTop / scrollableHeight;
      if (progressBar) progressBar.style.transform = `scaleX(${progress})`;

      const scrollY = window.scrollY;
      if (scrollY <= (hero?.offsetHeight ?? window.innerHeight)) {
        if (heroBackground) {
          heroBackground.style.transform = `translateY(calc(-50% + ${scrollY * 0.2}px))`;
        }
        if (heroOrb) {
          heroOrb.style.transform = `translate(${scrollY * 0.05}px, ${scrollY * 0.25}px)`;
        }
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    cleanups.push(() => window.removeEventListener('scroll', onScroll));

    if (isFinePointer) {
      const preview = document.getElementById('hoverPreview');
      const previewIcon = preview?.querySelector('.hover-preview-icon');
      const previewTitle = preview?.querySelector('.hover-preview-title');
      const previewCards = document.querySelectorAll('.project-card:not(.project-featured)');

      if (preview && previewCards.length) {
        let targetX = 0;
        let targetY = 0;
        let currentX = 0;
        let currentY = 0;
        let previewFrame = 0;
        let previewActive = false;

        const animatePreview = () => {
          currentX += (targetX - currentX) * 0.2;
          currentY += (targetY - currentY) * 0.2;
          preview.style.transform = `translate(${currentX}px, ${currentY}px)`;

          if (
            previewActive &&
            (Math.abs(targetX - currentX) > 0.5 || Math.abs(targetY - currentY) > 0.5)
          ) {
            previewFrame = requestAnimationFrame(animatePreview);
          } else {
            previewFrame = 0;
          }
        };

        const onMove = (event) => {
          const rect = preview.getBoundingClientRect();
          targetX = Math.max(8, Math.min(event.clientX + 20, window.innerWidth - rect.width - 8));
          targetY = Math.max(8, Math.min(event.clientY + 20, window.innerHeight - rect.height - 8));
          if (reduceMotion) {
            currentX = targetX;
            currentY = targetY;
            preview.style.transform = `translate(${currentX}px, ${currentY}px)`;
          } else if (!previewFrame) {
            previewFrame = requestAnimationFrame(animatePreview);
          }
        };

        previewCards.forEach((card) => {
          const onEnter = (event) => {
            const accent =
              getComputedStyle(card).getPropertyValue('--card-accent').trim() || 'var(--accent)';
            preview.style.setProperty('--preview-accent', accent);
            if (previewIcon) previewIcon.textContent = card.dataset.previewIcon || '✦';
            if (previewTitle) previewTitle.textContent = card.dataset.previewTitle || '';
            preview.classList.add('is-visible');
            previewActive = true;
            onMove(event);
          };
          const onCardMove = (event) => {
            const rect = card.getBoundingClientRect();
            card.style.setProperty('--mx', `${event.clientX - rect.left}px`);
            card.style.setProperty('--my', `${event.clientY - rect.top}px`);
            onMove(event);
          };
          const onLeave = () => {
            preview.classList.remove('is-visible');
            previewActive = false;
            cancelAnimationFrame(previewFrame);
            previewFrame = 0;
          };

          card.addEventListener('mouseenter', onEnter);
          card.addEventListener('mousemove', onCardMove);
          card.addEventListener('mouseleave', onLeave);
          cleanups.push(() => {
            card.removeEventListener('mouseenter', onEnter);
            card.removeEventListener('mousemove', onCardMove);
            card.removeEventListener('mouseleave', onLeave);
          });
        });

        cleanups.push(() => cancelAnimationFrame(previewFrame));
      }
    }

    return () => cleanups.forEach((cleanup) => cleanup());
  }, []);
}
