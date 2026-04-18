"use client"

import { useEffect } from "react"

export function ScriptLoader() {
  useEffect(() => {
    // Initialize Lenis
    const initLenis = () => {
      if (typeof window === 'undefined') return;
      // @ts-ignore
      if (typeof Lenis === 'undefined') {
        setTimeout(initLenis, 250);
        return;
      }

      // @ts-ignore
      const lenis = new Lenis({
        lerp: 0.1,
        wheelMultiplier: 0.7,
        gestureOrientation: "vertical",
        normalizeWheel: false,
        smoothTouch: false,
      });

      function raf(time: number) {
        lenis.raf(time);
        requestAnimationFrame(raf);
      }
      requestAnimationFrame(raf);

      // @ts-ignore
      if (window.gsap && window.ScrollTrigger) {
        // @ts-ignore
        lenis.on("scroll", ScrollTrigger.update);
        // @ts-ignore
        gsap.ticker.add((time) => {
          lenis.raf(time * 1000);
        });
        // @ts-ignore
        gsap.ticker.lagSmoothing(0);
      }
      // @ts-ignore
      window.lenis = lenis;
    };

    initLenis();

    // Intersection Observer for video play/pause
    const videoObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
         const video = entry.target as HTMLVideoElement;
         if (entry.isIntersecting) {
            video.play().catch(() => {});
         } else {
            video.pause();
         }
      });
    }, { threshold: 0.2 });

    // 3. Video Hover Play
    const initPlayVideoHover = () => {
      const wrappers = document.querySelectorAll("[data-video-on-hover]");
      wrappers.forEach((wrapper) => {
        const video = wrapper.querySelector("video");
        const src = (wrapper as HTMLElement).getAttribute("data-video-src") || "";
        if (!video || !src) return;

        wrapper.addEventListener("mouseenter", () => {
          if (!video.getAttribute("src")) {
            video.setAttribute("src", src);
          }
          (wrapper as HTMLElement).dataset.videoOnHover = "active";
          video.play().catch(() => {});
        });

        wrapper.addEventListener("mouseleave", () => {
          (wrapper as HTMLElement).dataset.videoOnHover = "not-active";
          setTimeout(() => {
            video.pause();
            video.currentTime = 0;
          }, 200);
        });
      });
    };

    // 4. Sliding mouse trail (mwg_effect020)
    const initMouseTrail = () => {
      const root = document.querySelector(".mwg_effect020");
      if (!root || !window.gsap) return;
      const images: string[] = [];
      root.querySelectorAll(".medias img").forEach((image) => {
        const src = image.getAttribute("src");
        if (src) images.push(src);
      });

      if (images.length === 0) return;

      let incr = 0, oldIncrX = 0, oldIncrY = 0, resetDist = window.innerWidth / 3, indexImg = 0;

      const handleMouseMove = (e: MouseEvent) => {
        const valX = e.clientX;
        const valY = e.clientY;
        incr += Math.abs(valX - oldIncrX) + Math.abs(valY - oldIncrY);

        if (incr > resetDist) {
          incr = 0;
          createMedia(valX, valY - root.getBoundingClientRect().top, valX - oldIncrX, valY - oldIncrY);
        }
        oldIncrX = valX;
        oldIncrY = valY;
      };

      root.addEventListener("mousemove", handleMouseMove as any);

      function createMedia(x: number, y: number, deltaX: number, deltaY: number) {
        const image = document.createElement("img");
        image.setAttribute("src", images[indexImg]);
        image.style.position = 'absolute';
        image.style.width = '15vw';
        image.style.pointerEvents = 'none';
        image.style.zIndex = '5';
        root!.appendChild(image);

        // @ts-ignore
        const tl = gsap.timeline({
          onComplete: () => {
            if (root!.contains(image)) root!.removeChild(image);
            tl.kill();
          },
        });

        tl.fromTo(image, {
          xPercent: -50 + (Math.random() - 0.5) * 80,
          yPercent: -50 + (Math.random() - 0.5) * 10,
          scaleX: 1.3, scaleY: 1.3,
          x, y, opacity: 0
        }, {
          scaleX: 1, scaleY: 1, opacity: 1, ease: "elastic.out(2, 0.6)", duration: 0.6,
        });

        tl.to(image, {
          x: "+=" + deltaX * 4, y: "+=" + deltaY * 4, rotation: (Math.random() - 0.5) * 20, ease: "power4.out", duration: 1.5,
        }, 0);

        tl.to(image, { duration: 0.3, scale: 0.5, opacity: 0, delay: 0.1, ease: "back.in(1.5)" });
        indexImg = (indexImg + 1) % images.length;
      }
    };

    initPlayVideoHover();
    initMouseTrail();

    // Disable dragging
    document.querySelectorAll("img").forEach((img) => {
      img.setAttribute("draggable", "false");
    });

    return () => {
      videoObserver.disconnect();
    };
  }, [])

  return null
}
