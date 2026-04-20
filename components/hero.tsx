"use client"

import { useEffect, useRef } from "react"

declare global {
  interface Window {
    gsap: any;
  }
}

const heroCards = [
  {
    type: 'data',
    title: '10M+',
    subtitle: 'Organische views',
    description: 'Groei door slimme content',
    theme: '#0085FF',
    textColor: '#FFFFFF',
    rotation: '-4deg',
    translateY: '0'
  },
  {
    type: 'video',
    video: 'https://gethyped.b-cdn.net/Bullit/Bullit%20%7C%20Loop.mp4',
    poster: 'https://cdn.prod.website-files.com/6848603da8e6ac95794b74a9/69c3d06cc7a0b07e150a671d_Bullit%20branded%20placeholder_2.1.1.avif',
    rotation: '-8deg',
    translateY: '0'
  },
  {
    type: 'data',
    title: '30+',
    subtitle: 'Merken geholpen',
    description: 'Van start-up tot multinational',
    theme: '#39B54A',
    textColor: '#FFFFFF',
    rotation: '-12deg',
    translateY: '0'
  },
  {
    type: 'video',
    video: 'https://gethyped.b-cdn.net/Petrol%20Head/petrolhead-loop.mp4',
    poster: 'https://cdn.prod.website-files.com/6848603da8e6ac95794b7498/69c402fa5b2a05b98200d317_video-thumb-02.avif',
    rotation: '14deg',
    translateY: '0'
  }
]

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const cardsRef = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const initGsap = () => {
      if (typeof window === "undefined" || !window.gsap) return false;
      const { gsap } = window;

      const container = containerRef.current
      if (!container) return false

      cardsRef.current.forEach((card, index) => {
        if (!card) return
        const initialRotation = parseFloat(heroCards[index].rotation)
        const initialY = parseFloat(heroCards[index].translateY || '0')

        gsap.set(card, {
          rotation: initialRotation,
          yPercent: initialY,
          x: 0
        })
        // @ts-ignore
        card._initial = { rotation: initialRotation, yPercent: initialY }
      })

      const updateCards = (activeIndex: number | null) => {
        if (!window.gsap) return;
        cardsRef.current.forEach((card, index) => {
          if (!card) return
          // @ts-ignore
          const initial = card._initial || { rotation: 0, yPercent: 0 }

          if (activeIndex === null) {
            window.gsap.to(card, {
              rotation: initial.rotation,
              x: 0,
              yPercent: initial.yPercent,
              scale: 1,
              zIndex: index + 10,
              duration: 0.6,
              ease: "power2.out"
            })
          } else if (index === activeIndex) {
            window.gsap.to(card, {
              rotation: 0,
              x: 0,
              yPercent: 0,
              scale: 1.05,
              zIndex: 100,
              duration: 0.6,
              ease: "power2.out"
            })
          } else {
            const pushX = index < activeIndex ? -60 : 60
            window.gsap.to(card, {
              x: pushX,
              scale: 0.98,
              duration: 0.6,
              ease: "power2.out"
            })
          }
        })
      }

      // @ts-ignore
      container._updateCards = updateCards
      return true
    }

    // Try immediately
    if (!initGsap()) {
      // If not ready, poll until GSAP is available
      const interval = setInterval(() => {
        if (initGsap()) clearInterval(interval)
      }, 100)
      return () => clearInterval(interval)
    }
  }, [])

  const handleMouseEnter = (index: number) => {
    // @ts-ignore
    if (containerRef.current && containerRef.current._updateCards) {
      // @ts-ignore
      containerRef.current._updateCards(index)
    }
  }

  const handleMouseLeave = () => {
    // @ts-ignore
    if (containerRef.current && containerRef.current._updateCards) {
      // @ts-ignore
      containerRef.current._updateCards(null)
    }
  }


  return (
    <header id="section_hero" suppressHydrationWarning className="section_hero mwg_effect025" style={{ background: '#FAF4EC', padding: '160px 0', overflow: 'hidden', position: 'relative' }}>
      <div className="padding-global" suppressHydrationWarning>
        <div className="container-col-12" suppressHydrationWarning style={{ maxWidth: '100%', padding: '0', margin: '0' }}>
          <div className="hero_content" suppressHydrationWarning style={{ marginBottom: '60px', textAlign: 'left' }}>
            <h1 className="heading-xxl" style={{
              fontSize: 'clamp(5rem,8vw, 8rem)',
              fontWeight: 600,
              lineHeight: 0.85,
              letterSpacing: '-0.04em',
              marginBottom: '2rem',
              color: '#141414',
              textTransform: 'none'
            }}>
              Get Hyped. Get<br />Noticed. Get Results.
            </h1>
            <div className="max-width-60ch" suppressHydrationWarning>
              <p className="paragraph-l" style={{
                fontSize: '1.75rem',
                fontWeight: 500,
                lineHeight: 1.15,
                color: '#141414',
                opacity: 0.9
              }}>
                Klaar met gokken op content <br />
                die niets oplevert?
              </p>
            </div>
          </div>

          <div className="hero_cards-wrapper" suppressHydrationWarning style={{ width: '100%', padding: '0', display: 'flex', justifyContent: 'center' }}>
            <div
              ref={containerRef}
              onMouseLeave={handleMouseLeave}
              className="hero_cards-container"
              suppressHydrationWarning
              style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                position: 'relative',
                height: '600px',
                width: '100%'
              }}
            >
              {heroCards.map((card, index) => (
                <div
                  key={index}
                  ref={(el) => { cardsRef.current[index] = el }}
                  onMouseEnter={() => handleMouseEnter(index)}
                  className="results-card"
                  suppressHydrationWarning
                  style={{
                    flexShrink: 0,
                    width: '450px',
                    minHeight: '540px',
                    borderRadius: '3.5rem',
                    overflow: 'hidden',
                    position: 'relative',
                    background: card.theme || '#fff',
                    color: card.textColor || '#000',
                    zIndex: index + 10,
                    marginLeft: index === 0 ? '0' : '-60px',
                    boxShadow: '0 50px 100px rgba(0,0,0,0.08)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    padding: '3.5rem 2.5rem',
                    transformOrigin: 'center center',
                    transform: `rotate(${card.rotation})`
                  }}
                >
                  {card.type === 'data' ? (
                    <div className="results-card_content" suppressHydrationWarning style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                      <div className="results-card_title" suppressHydrationWarning style={{ fontSize: '7.5rem', fontWeight: 800, lineHeight: 1 }}>
                        {card.title}
                      </div>
                      <div className="results-card_body" suppressHydrationWarning>
                        <div suppressHydrationWarning style={{ height: '1.5px', background: 'currentColor', opacity: 1, margin: '0 0 1rem', width: '100%' }}></div>
                        <h2 className="results-card_subtitle" style={{ fontSize: '1.85rem', fontWeight: 700, margin: '0 0 0.5rem' }}>
                          {card.subtitle}
                        </h2>
                        <p style={{ fontSize: '1rem', fontWeight: 600, opacity: 0.9, margin: 0 }}>
                          {card.description}
                        </p>
                      </div>
                    </div>
                  ) : (
                    <>
                      <img src={card.poster} style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover' }} alt="" />
                      <video
                        src={card.video}
                        autoPlay muted loop playsInline
                        style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                      {index === 3 && (
                        <div suppressHydrationWarning style={{
                          position: 'absolute',
                          top: '65%',
                          left: '10%',
                          transform: 'rotate(-4deg)',
                          background: 'transparent',
                          color: '#fff',
                          fontWeight: 900,
                          fontSize: '2rem',
                          whiteSpace: 'nowrap',
                          zIndex: 10,
                          textShadow: '2px 2px 4px rgba(0,0,0,0.5)',
                          textTransform: 'uppercase'
                        }}>
                          DIE KLINKT TOCH
                        </div>
                      )}
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <style>{`
        @media screen and (max-width: 1440px) {
            .results-card {
                width: 360px !important;
                min-height: 450px !important;
                margin-left: -120px !important;
                padding: 2.5rem !important;
            }
            .results-card_title { font-size: 5rem !important; }
        }
        @media screen and (max-width: 991px) {
            .results-card {
                width: 300px !important;
                min-height: 400px !important;
                margin-left: -140px !important;
            }
        }
      `}</style>
    </header>
  )
}
