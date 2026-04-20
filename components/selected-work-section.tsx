"use client"

import { useRef } from "react"
import Link from "next/link"

const selectedProjects = [
  {
    title: "Van nul naar vol, binnen 3 weken",
    client: "Bullit",
    href: "/work/bullit",
    video: "https://gethyped.b-cdn.net/Bullit/Bullit%20%7C%20Loop.mp4",
    image: "https://cdn.prod.website-files.com/6848603da8e6ac95794a9/69c3d06cc7a0b07e150a671d_Bullit%20branded%20placeholder_2.1.1.avif",
    theme: "#FF5301",
    labelBg: "rgba(255,255,255,0.4)",
    rotation: "-3deg",
    slope: "up", // Right side higher
    initialY: "12rem"
  },
  {
    title: "Zacht in smaak, sterk in beeld",
    client: "Roasta",
    href: "/work/roasta",
    video: "https://gethyped.b-cdn.net/Roasta/roasta-loop.mp4",
    image: "https://cdn.prod.website-files.com/6848603da8e6ac95794a9/68716a54a3bf63bf25c2ae92_roasta-placeholder.avif",
    theme: "#0081FF",
    labelBg: "rgba(255,255,255,0.4)",
    rotation: "2deg",
    slope: "up", // Right side higher
    initialY: "0rem"
  },
  {
    title: "Content die écht smaakt (en raakt)",
    client: "Loco",
    href: "/work/loco-loco",
    video: "https://gethyped.b-cdn.net/Loco/loco-bites-loop.mp4",
    image: "https://cdn.prod.website-files.com/6848603da8e6ac95794a9/68716b4e8982337b1d3d1bd7_loco-loco-placeholder.avif",
    theme: "#32C889",
    labelBg: "rgba(255,255,255,0.4)",
    rotation: "-2deg",
    slope: "up", // Matching Turn 29
    initialY: "-12rem"
  }
]

export function SelectedWorkSection() {
  const sectionRef = useRef<HTMLElement>(null)

  return (
    <section id="work" ref={sectionRef} suppressHydrationWarning className="section_selected-work section-padding-128px" style={{ position: 'relative', overflow: 'hidden' }}>
      <div className="padding-global" suppressHydrationWarning>
        <div className="container-col-12" suppressHydrationWarning>
          <div className="sw_wrapper" suppressHydrationWarning>
            <div className="container-col-10" suppressHydrationWarning>
              <div className="max-width-col-06" suppressHydrationWarning style={{ marginBottom: '6rem' }}>
                <div className="content-wrap" suppressHydrationWarning style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                  <h2 className="heading-xl" style={{ fontSize: 'clamp(4rem, 8vw, 7rem)', fontWeight: 800, lineHeight: 0.9, letterSpacing: '-0.04em', margin: 0 }}>
                    Content <br />dat scoort.
                  </h2>
                  <p className="paragraph-l" style={{ fontSize: '1.25rem', opacity: 1, lineHeight: 1.4, maxWidth: '35ch', fontWeight: 600, margin: 0 }}>
                    Wij vertellen jouw verhaal. Op een manier die écht
                    past bij jouw doelgroep. Met creatieve content die
                    werkt en het verschil maakt.
                  </p>
                  <div className="button-wrap" suppressHydrationWarning>
                    <Link
                      href="/work"
                      className="button-default w-inline-block"
                      style={{ background: '#ECE0D1', border: '1px solid #141414', color: '#141414', padding: '0.4rem 0.4rem 0.4rem 1.75rem', borderRadius: '100px', display: 'inline-flex', alignItems: 'center', width: 'fit-content', textDecoration: 'none', transition: 'all 0.3s' }}
                    >
                      <span style={{ fontWeight: 700, fontSize: '1rem', marginRight: '1rem' }}>Bekijk al ons werk</span>
                      <div suppressHydrationWarning style={{ background: '#141414', color: '#fff', borderRadius: '50%', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <svg viewBox="0 0 22 21" fill="none" style={{ width: '14px' }}>
                          <path d="M11.2832 20.9176L9.14509 18.8002L15.5491 12.3962L-0.00939941 12.3962L-0.00939941 9.30322L15.5491 9.30322L9.14509 2.9096L11.2832 0.78186L21.3511 10.8497L11.2832 20.9176Z" fill="currentColor"></path>
                        </svg>
                      </div>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
            <div className="container-col-12" suppressHydrationWarning>
              <div className="sw-collection" suppressHydrationWarning>
                <div className="sw-list" suppressHydrationWarning style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '3rem', padding: '2rem 0', margin: '0 5vw' }}>
                  {selectedProjects.map((project, index) => (
                    <div
                      key={index}
                      className="sw-item"
                      suppressHydrationWarning
                      style={{
                        marginTop: '-10.25rem',
                        transform: `translateY(${project.initialY}) rotate(${project.rotation})`,
                      }}
                    >
                      <Link
                        href={project.href}
                        className="sw-card w-inline-block"
                        style={{ textDecoration: 'none', position: 'relative', display: 'block' }}
                      >
                        <div className="sw-card_video" suppressHydrationWarning style={{
                          borderRadius: '2.5rem',
                          overflow: 'hidden',
                          border: `8px solid ${project.theme}`,
                          position: 'relative',
                          aspectRatio: '0.85',
                          boxShadow: '0 40px 100px rgba(0,0,0,0.15)'
                        }}>
                          <img
                            alt=""
                            src={project.image}
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                          />
                          <video
                            muted loop playsInline crossOrigin="anonymous"
                            src={project.video}
                            autoPlay
                            style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover' }}
                          ></video>

                          <div className="sw-project-pod" suppressHydrationWarning style={{
                            position: 'absolute',
                            bottom: '1rem',
                            left: '1rem',
                            right: '1rem',
                            zIndex: 10,
                            minHeight: '180px',
                            display: 'flex',
                            flexDirection: 'column',
                            filter: 'drop-shadow(0 15px 40px rgba(0,0,0,0.18))'
                          }}>
                            {/* High-Precision Vector Slant Path */}
                            <svg
                              viewBox="0 0 400 200"
                              preserveAspectRatio="none"
                              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', zIndex: -1 }}
                            >
                              <path
                                d="M0,40 Q0,20 20,21 L380,0 Q400,-1 400,20 L400,180 Q400,200 380,200 L20,200 Q0,200 0,180 Z"
                                fill={project.theme}
                              />
                            </svg>

                            <div className="sw-pod_content" suppressHydrationWarning style={{
                              position: 'relative',
                              padding: '2rem 0.5rem 0.1rem',
                              paddingTop: '2rem',
                              zIndex: 5,
                              flex: 1,
                              display: 'flex',
                              flexDirection: 'column',
                              justifyContent: 'center'
                            }}>
                              <div suppressHydrationWarning style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                <h3 className="project-title" style={{
                                  color: '#fff',
                                  fontSize: '1.45rem',
                                  margin: 0,
                                  fontWeight: 700,
                                  lineHeight: 1.1,
                                  letterSpacing: '-0.02em',
                                  maxWidth: '80%'
                                }}>
                                  {project.title}
                                </h3>
                                <div className="sw-arrow-circle" suppressHydrationWarning style={{
                                  background: '#fff',
                                  borderRadius: '50%',
                                  width: '2.5rem',
                                  height: '2.5rem',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  color: '#141414',
                                  flexShrink: 0,
                                  marginTop: '-1.5rem'
                                }}>
                                  <svg viewBox="0 0 24 24" fill="none" style={{ width: '14px' }}>
                                    <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                                  </svg>
                                </div>
                              </div>
                              <div className="project-client-tag" suppressHydrationWarning style={{
                                background: 'rgba(255,255,255,0.2)',
                                color: '#fff',
                                padding: '0.45rem 1rem',
                                borderRadius: '0.6rem',
                                width: 'fit-content',
                                marginTop: '1.5rem',
                                fontSize: '0.85rem',
                                fontWeight: 700
                              }}>
                                {project.client}
                              </div>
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
        .section_selected-work {
          position: relative;
          z-index: 20;
          background: #FAF4EC;
        }
        .sw-item {
          transition: transform 0.4s ease;
        }
        @media screen and (max-width: 991px) {
            .sw-list {
                grid-template-columns: 1fr !important;
                gap: 5rem !important;
            }
            .sw-item {
                transform: rotate(0deg) !important;
                margin-top: 0 !important;
                translate: 0 0 !important;
            }
        }
      `}</style>
    </section>
  )
}
