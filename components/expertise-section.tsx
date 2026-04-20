"use client"

import { useEffect, useRef } from "react"
import Link from "next/link"

declare global {
  interface Window {
    gsap: any;
    ScrollTrigger: any;
  }
}

const expertises = [
  {
    title: "Social strategy",
    subtitle: "Slimme strategie. Sterke start.",
    description: "We duiken diep in jouw merk, doelgroep en doelen. En vertalen data naar een duidelijk plan met formats die écht impact maken. Zo weet je precies waarom het werkt.",
    number: "01",
    theme: "theme-white",
    href: "/expertises/social-strategie",
    linkText: "Meer over social strategie",
    video: "https://gethyped.b-cdn.net/MD/MD%20Loop%20Schaken.mp4"
  },
  {
    title: "Content creation",
    subtitle: "Content die opvalt en raakt.",
    description: "We maken content die opvalt. Blijft hangen. En jouw doelgroep raakt. Creatief, snel en energiek. Altijd met het doel voor ogen.",
    number: "02",
    theme: "theme-pink",
    href: "/expertises/content-creatie",
    linkText: "Meer over content creatie",
    video: "https://gethyped.b-cdn.net/Expertises/Loop%20BTS%20comp.mp4"
  },
  {
    title: "Activation",
    subtitle: "Zichtbaar waar en wanneer het telt.",
    description: "De juiste content verdient het om gezien te worden. We verspreiden de content waar jouw doelgroep is. Zo raakt jouw merk de juiste mensen, precies waar en wanneer het telt.",
    number: "03",
    theme: "theme-green",
    href: "/expertises/activatie",
    linkText: "Meer over activatie",
    video: "https://gethyped.b-cdn.net/Over%20de%20Top/overdetop-loop.mp4"
  },
  {
    title: "Data",
    subtitle: "Inzichten die impact maken.",
    description: "We duiken in de cijfers om te snappen wat écht werkt. En sturen jouw content scherp bij.",
    number: "04",
    theme: "theme-blue",
    href: "/expertises/data",
    linkText: "Meer over data",
    video: "https://gethyped.b-cdn.net/Expertises/Data%20comp.mp4"
  }
]

export function ExpertiseSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    let ctx: any;

    const initAnimations = () => {
      if (typeof window === "undefined" || !window.gsap || !window.ScrollTrigger) return false;

      const { gsap, ScrollTrigger } = window
      gsap.registerPlugin(ScrollTrigger)

      ctx = gsap.context(() => {
        const slides = sectionRef.current?.querySelectorAll(".expertise-slide")
        if (!slides) return

        slides.forEach((slide, index) => {
          const isLatest = index === slides.length - 1
          const content = slide.querySelector(".expertise-content") as HTMLElement

          if (!content) return

          // Pin each slide at the top
          // Each slide stays pinned until the ENTIRE EXPERTISE SECTION bottom hits the viewport bottom
          ScrollTrigger.create({
            trigger: slide,
            start: "top top",
            endTrigger: sectionRef.current,
            end: "bottom bottom",
            pin: true,
            pinSpacing: false,
            pinType: "fixed",
            // Removed anticipatePin: 1 as it can cause flickering/flipping on some browsers
          })

          // Animation for the card as the NEXT card scrolls over it
          if (!isLatest) {
            const nextSlide = slides[index + 1]
            gsap.to(content, {
              scale: 0.85,
              yPercent: 0,
              opacity: 0,
              ease: "power2.out",
              scrollTrigger: {
                trigger: nextSlide,
                start: "top bottom",
                end: "top top",
                scrub: true,
                invalidateOnRefresh: true
              }
            })
          }
        })
      }, sectionRef)

      return true
    }

    // Polling mechanism to wait for GSAP
    let interval: NodeJS.Timeout;
    if (!initAnimations()) {
      interval = setInterval(() => {
        if (initAnimations()) clearInterval(interval)
      }, 100)
    }

    return () => {
      if (interval) clearInterval(interval)
      if (ctx) ctx.revert()
    }
  }, [])

  return (
    <section 
      ref={sectionRef} 
      id="expertises" 
      suppressHydrationWarning 
      className="section_expertises mwg_effect031" 
      style={{ 
        position: 'relative',
        paddingBottom: '120vh' // Extra scroll space so the last card stays pinned for a while
      }}
    >
      {expertises.map((item, index) => (
        <div key={index} className="expertise-slide" suppressHydrationWarning style={{ zIndex: index + 10, position: 'relative' }}>
          <div className="padding-global" suppressHydrationWarning style={{ width: '100%' }}>
            <div className="container-col-12" suppressHydrationWarning style={{ position: 'relative' }}>
              <div className="expertise-wrap" suppressHydrationWarning>
                <div 
                  className={`expertise-content theme-${item.theme.split('-')[1]}`} 
                  suppressHydrationWarning
                  style={{ transformStyle: 'preserve-3d', transition: 'filter 0.3s ease' }}
                >
                  <div className="expertise-content_label" suppressHydrationWarning>Expertise</div>
                  <div className="expertise-content_top" suppressHydrationWarning>
                    <h2 className="expertise-content_heading">{item.title}</h2>
                  </div>
                  <div className="expertise-content_number" suppressHydrationWarning>{item.number}</div>
                  <div className="expertise-content_img" suppressHydrationWarning>
                    <div className="medium-image" suppressHydrationWarning>
                      <video
                        muted
                        loop
                        playsInline
                        crossOrigin="anonymous"
                        src={item.video}
                        autoPlay
                        className="video"
                      ></video>
                    </div>
                  </div>
                  <div className="expertise-content_bottom" suppressHydrationWarning>
                    <h3 className="heading-xs">{item.subtitle}</h3>
                    <p className="paragraph-m">{item.description}</p>
                    <div className="button-wrap" suppressHydrationWarning>
                      <Link href={item.href} className="button-default w-inline-block">
                        <div className="button-default__inner" suppressHydrationWarning>
                          <span className="button-default__background"></span>
                          <span className="button-default__text">{item.linkText}</span>
                          <div className="button-default__icon is-default" suppressHydrationWarning>
                            <svg xmlns="http://www.w3.org/2000/svg" height="100%" viewBox="0 0 22 21" fill="none" className="icon-14px">
                              <path d="M11.2832 20.9176L9.14509 18.8002L15.5491 12.3962L-0.00939941 12.3962L-0.00939941 9.30322L15.5491 9.30322L9.14509 2.9096L11.2832 0.78186L21.3511 10.8497L11.2832 20.9176Z" fill="currentColor"></path>
                            </svg>
                          </div>
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
      <style>{`
        .section_expertises {
          background: #FAF4EC;
          position: relative;
          z-index: 10;
          overflow: hidden;
        }
        .expertise-slide {
          position: relative;
          height: 160vh;
          display: flex;
          align-items: flex-start;
          justify-content: center;
          padding-top: 5vh;
          will-change: transform;
        }
        .expertise-wrap {
          display: flex;
          justify-content: center;
          align-items: flex-start;
          width: 100%;
          height: auto;
          perspective: 1200px;
        }
        .expertise-content {
          width: 94vw;
          margin: 0 auto;
          min-height: 80vh;
          border-radius: 40px;
          padding: 80px;
          display: grid;
          grid-template-columns: 1.2fr 1fr;
          gap: 60px;
          align-items: center;
          position: relative;
          box-shadow: 0 20px 80px rgba(0,0,0,0.08);
          overflow: hidden;
          will-change: transform, opacity;
          /* Removed CSS transition to prevent conflict with GSAP animations */
        }
        .expertise-content.theme-white { background: #FFFFFF; color: #141414; }
        .expertise-content.theme-pink { background: #FCB8FA; color: #141414; }
        .expertise-content.theme-green { background: #39B54A; color: #FFFFFF; }
        .expertise-content.theme-blue { background: #2524DE; color: #FFFFFF; }
        
        .expertise-content_top {
          grid-column: 1 / 2;
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }
        .expertise-content_label {
          background: rgba(0,0,0,0.05);
          color: #141414;
          padding: 0.6rem 1.2rem;
          border-radius: 100px;
          width: fit-content;
          font-size: 0.875rem;
          font-weight: 600;
          letter-spacing: 0.02em;
        }
        .theme-pink .expertise-content_label,
        .theme-green .expertise-content_label,
        .theme-blue .expertise-content_label {
          background: #FFFFFF;
          color: #141414;
        }

        .expertise-content_heading {
          font-size: 8rem;
          line-height: 0.9;
          font-weight: 700;
          letter-spacing: -0.04em;
        }
        .expertise-content_number {
          position: absolute;
          top: 3rem;
          right: 5rem;
          font-size: 10rem;
          font-weight: 700;
          opacity: 0.08;
          line-height: 1;
        }
        .theme-white .expertise-content_number { color: #000; }
        .theme-pink .expertise-content_number { color: #FFF; opacity: 0.15; }
        .theme-blue .expertise-content_number { color: #FFF; opacity: 0.1; }

        .expertise-content_img {
          grid-column: 2 / 3;
          display: flex;
          justify-content: center;
          align-items: center;
        }
        .medium-image {
          width: 320px;
          aspect-ratio: 9 / 12;
          border-radius: 2rem;
          border: 6px solid #FFFFFF;
          overflow: hidden;
          position: relative;
          transform: rotate(4deg);
          box-shadow: 0 30px 60px rgba(0,0,0,0.15);
        }
        .medium-image video {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .expertise-content_bottom {
          grid-column: 1 / 2;
          display: flex;
          flex-direction: column;
          gap: 2rem;
          max-width: 45ch;
          margin-top: 2rem;
        }
        .expertise-content_bottom h3 {
          font-size: 2.5rem;
          line-height: 1.1;
          font-weight: 700;
        }
        .expertise-content_bottom p {
          font-size: 1.25rem;
          line-height: 1.4;
          opacity: 0.8;
        }
        
        /* Button Theme Overrides */
        .theme-white .button-default { background: #FF4D1A; color: #FFFFFF; border-radius: 100px; padding: 0.5rem; overflow: hidden; }
        .theme-white .button-default__inner { padding: 0.8rem 1.8rem; display: flex; align-items: center; gap: 1rem; }
        .theme-white .button-default__icon { background: #FFFFFF; color: #FF4D1A; border-radius: 50%; width: 32px; height: 32px; display: flex; align-items: center; justify-content: center; }
        
        .theme-blue .button-default { background: #FFFFFF; color: #141414; border-radius: 100px; padding: 0.5rem; overflow: hidden; }
        .theme-blue .button-default__inner { padding: 0.8rem 1.8rem; display: flex; align-items: center; gap: 1rem; }
        .theme-blue .button-default__icon { background: #141414; color: #FFFFFF; border-radius: 50%; width: 32px; height: 32px; display: flex; align-items: center; justify-content: center; }

        @media screen and (max-width: 991px) {
          .expertise-content {
            grid-template-columns: 1fr;
            padding: 3rem 2rem;
            min-height: auto;
          }
          .expertise-content_img {
            grid-column: 1 / 2;
            order: 2;
            margin: 3rem 0;
          }
          .medium-image {
             width: 80%;
          }
          .expertise-content_heading {
            font-size: 5rem;
          }
          .expertise-content_number {
            font-size: 6rem;
            top: 2rem;
            right: 2rem;
          }
        }
      `}</style>
    </section>
  )
}
