"use client"

import { useEffect, useRef } from "react"
import Link from "next/link"

const selectedProjects = [
  {
    title: "Van nul naar vol, binnen 3 weken",
    client: "Bullit",
    href: "/work/bullit",
    video: "https://gethyped.b-cdn.net/Bullit/Bullit%20%7C%20Loop.mp4",
    image: "https://cdn.prod.website-files.com/6848603da8e6ac95794b74a9/69c3d06cc7a0b07e150a671d_Bullit%20branded%20placeholder_2.1.1.avif",
    theme: "#C72421",
    labelBg: "rgba(255,255,255,0.3)",
    rotation: "-3deg",
    clip: "polygon(0 40%, 100% 15%, 100% 100%, 0% 100%)"
  },
  {
    title: "Zacht in smaak, sterk in beeld",
    client: "Roasta",
    href: "/work/roasta",
    video: "https://gethyped.b-cdn.net/Roasta/roasta-loop.mp4",
    image: "https://cdn.prod.website-files.com/6848603da8e6ac95794b74a9/68716a54a3bf63bf25c2ae92_roasta-placeholder.avif",
    theme: "#2524DE",
    labelBg: "rgba(255,255,255,0.3)",
    rotation: "2deg",
    clip: "polygon(0 45%, 100% 20%, 100% 100%, 0% 100%)"
  },
  {
    title: "Content die écht smaakt (en raakt)",
    client: "Loco",
    href: "/work/loco-loco",
    video: "https://gethyped.b-cdn.net/Loco/loco-bites-loop.mp4",
    image: "https://cdn.prod.website-files.com/6848603da8e6ac95794b74a9/68716b4e8982337b1d3d1bd7_loco-loco-placeholder.avif",
    theme: "#39B54A",
    labelBg: "rgba(255,255,255,0.3)",
    rotation: "-2deg",
    clip: "polygon(0 15%, 100% 40%, 100% 100%, 0% 100%)"
  }
]

export function SelectedWorkSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (typeof window === "undefined" || !window.gsap || !window.ScrollTrigger) return
    const { gsap, ScrollTrigger } = window

    const ctx = gsap.context(() => {
      if (window.innerWidth > 478) {
        const items = sectionRef.current?.querySelectorAll(".sw-item")
        if (!items) return

        items.forEach((item, index) => {
          let targetY = 0
          if (index === 0) targetY = 0
          if (index === 1) targetY = -12 * 16 // -12em
          if (index === 2) targetY = -24 * 16 // -24em

          gsap.fromTo(
            item,
            { y: "6em" },
            {
              y: targetY,
              ease: "none",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          )
        })
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="work" ref={sectionRef} className="section_selected-work section-padding-128px" style={{ position: 'relative', overflow: 'hidden' }}>
      <div className="padding-global">
        <div className="container-col-12">
            <div className="sw_wrapper">
              <div className="container-col-10">
                <div className="max-width-col-06" style={{ marginBottom: '8rem' }}>
                  <div className="content-wrap">
                    <h2 className="heading-xl" style={{ fontSize: 'clamp(4rem, 8vw, 8rem)', fontWeight: 800, lineHeight: 0.9, letterSpacing: '-0.04em' }}>
                      Content <br/>dat scoort.
                    </h2>
                    <div className="max-width-60ch" style={{ marginTop: '2rem' }}>
                      <p className="paragraph-l" style={{ fontSize: '1.5rem', opacity: 0.8, lineHeight: 1.3, maxWidth: '35ch' }}>
                        Wij vertellen jouw verhaal. Op een manier die écht
                        past bij jouw doelgroep. Met creatieve content die
                        werkt en het verschil maakt.
                      </p>
                    </div>
                    <div className="button-wrap" style={{ marginTop: '3rem' }}>
                      <Link
                        href="/work"
                        className="button-default w-inline-block"
                        style={{ background: '#141414', color: '#fff', padding: '0.5rem 0.5rem 0.5rem 2rem', borderRadius: '100px', display: 'inline-flex', alignItems: 'center', width: 'fit-content', textDecoration: 'none', transition: 'transform 0.3s ease' }}
                        onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                        onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                      >
                        <span style={{ fontWeight: 600, fontSize: '1.125rem', marginRight: '1.5rem' }}>Bekijk al ons werk</span>
                        <div style={{ background: '#fff', color: '#141414', borderRadius: '50%', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <svg viewBox="0 0 22 21" fill="none" style={{ width: '14px' }}>
                            <path d="M11.2832 20.9176L9.14509 18.8002L15.5491 12.3962L-0.00939941 12.3962L-0.00939941 9.30322L15.5491 9.30322L9.14509 2.9096L11.2832 0.78186L21.3511 10.8497L11.2832 20.9176Z" fill="currentColor"></path>
                          </svg>
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
              <div className="container-col-12">
                <div className="sw-collection">
                  <div className="sw-list" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '3rem', padding: '2rem 0' }}>
                    {selectedProjects.map((project, index) => (
                      <div
                        key={index}
                        className="sw-item"
                        style={{ 
                          transform: `rotate(${project.rotation})`,
                        }}
                      >
                        <Link
                          href={project.href}
                          className="sw-card w-inline-block"
                          style={{ textDecoration: 'none', position: 'relative', display: 'block' }}
                        >
                          <div className="sw-card_video" style={{ 
                            borderRadius: '3.5rem', 
                            overflow: 'hidden', 
                            border: `12px solid ${project.theme}`,
                            position: 'relative',
                            aspectRatio: '0.85',
                            boxShadow: '0 40px 100px rgba(0,0,0,0.2)'
                          }}>
                            <img
                              alt=""
                              src={project.image}
                              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            />
                            <video
                              muted loop playsInline referrerPolicy="no-referrer" crossOrigin="anonymous"
                              src={project.video}
                              autoPlay
                              style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover' }}
                            ></video>
                            
                            <div className="sw-card_shape" style={{ 
                              position: 'absolute', 
                              bottom: '-2px', 
                              left: '-2px', 
                              right: '-2px',
                              background: project.theme,
                              padding: '5rem 2.5rem 2.5rem',
                              clipPath: project.clip,
                              display: 'flex',
                              flexDirection: 'column',
                              justifyContent: 'flex-end',
                              zIndex: 2,
                              minHeight: '260px'
                            }}>
                              <div style={{ position: 'relative', width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                                <h3 className="heading-xs" style={{ 
                                    color: '#fff', 
                                    fontSize: '2.5rem', 
                                    margin: 0, 
                                    fontWeight: 800, 
                                    lineHeight: 1.05, 
                                    letterSpacing: '-0.03em',
                                    maxWidth: '80%'
                                }}>
                                    {project.title}
                                </h3>
                                <div style={{
                                    background: '#fff',
                                    borderRadius: '50%',
                                    width: '3.5rem',
                                    height: '3.5rem',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    color: project.theme,
                                    flexShrink: 0,
                                    marginBottom: '0.5rem',
                                    boxShadow: '0 8px 25px rgba(0,0,0,0.2)'
                                }}>
                                    <svg viewBox="0 0 28 27" fill="none" style={{ width: '16px', transform: 'rotate(-45deg)' }}>
                                    <path d="M14.9554 26.0653L12.2003 23.337L20.4522 15.0851L0.404297 15.0851L0.404297 11.0996L20.4522 11.0996L12.2003 2.86109L14.9554 0.119385L27.9284 13.0923L14.9554 26.0653Z" fill="currentColor"></path>
                                    </svg>
                                </div>
                              </div>
                              <div style={{ 
                                background: project.labelBg, 
                                color: '#fff', 
                                padding: '0.6rem 1.2rem', 
                                borderRadius: '12px', 
                                width: 'fit-content',
                                marginTop: '1.5rem',
                                fontSize: '1.125rem',
                                fontWeight: 600,
                                backdropFilter: 'blur(10px)'
                              }}>
                                {project.client}
                              </div>
                            </div>
                          </div>
                        </Link>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
        </div>
      </div>
      <style>{`
        .sw-item {
          transition: transform 0.6s cubic-bezier(0.23, 1, 0.32, 1);
        }
        .sw-item:hover {
          transform: scale(1.05) rotate(0deg) !important;
          z-index: 10;
        }
        @media screen and (max-width: 991px) {
            .sw-list {
                grid-template-columns: 1fr !important;
                gap: 5rem !important;
            }
            .sw-item {
                transform: rotate(0deg) !important;
                margin-top: 0 !important;
            }
        }
      `}</style>
    </section>
  )
}
