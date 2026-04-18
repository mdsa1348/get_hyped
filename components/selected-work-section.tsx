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
    clip: "polygon(0 35%, 100% 15%, 100% 100%, 0% 100%)",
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
    clip: "polygon(0 35%, 100% 15%, 100% 100%, 0% 100%)",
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
    clip: "polygon(0 35%, 100% 15%, 100% 100%, 0% 100%)",
    initialY: "-12rem"
  }
]

export function SelectedWorkSection() {
  const sectionRef = useRef<HTMLElement>(null)

  return (
    <section id="work" ref={sectionRef} className="section_selected-work section-padding-128px" style={{ position: 'relative', overflow: 'hidden' }}>
      <div className="padding-global">
        <div className="container-col-12">
          <div className="sw_wrapper">
            <div className="container-col-10">
              <div className="max-width-col-06" style={{ marginBottom: '6rem' }}>
                <div className="content-wrap" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                  <h2 className="heading-xl" style={{ fontSize: 'clamp(4rem, 8vw, 7rem)', fontWeight: 800, lineHeight: 0.9, letterSpacing: '-0.04em', margin: 0 }}>
                    Content <br />dat scoort.
                  </h2>
                  <p className="paragraph-l" style={{ fontSize: '1.25rem', opacity: 1, lineHeight: 1.4, maxWidth: '35ch', fontWeight: 600, margin: 0 }}>
                    Wij vertellen jouw verhaal. Op een manier die écht
                    past bij jouw doelgroep. Met creatieve content die
                    werkt en het verschil maakt.
                  </p>
                  <div className="button-wrap">
                    <Link
                      href="/work"
                      className="button-default w-inline-block"
                      style={{ background: '#ECE0D1', border: '1px solid #141414', color: '#141414', padding: '0.4rem 0.4rem 0.4rem 1.75rem', borderRadius: '100px', display: 'inline-flex', alignItems: 'center', width: 'fit-content', textDecoration: 'none', transition: 'all 0.3s' }}
                    >
                      <span style={{ fontWeight: 700, fontSize: '1rem', marginRight: '1rem' }}>Bekijk al ons werk</span>
                      <div style={{ background: '#141414', color: '#fff', borderRadius: '50%', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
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
                <div className="sw-list" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '3rem', padding: '2rem 0', margin: '0 5vw' }}>
                  {selectedProjects.map((project, index) => (
                    <div
                      key={index}
                      className="sw-item"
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
                        <div className="sw-card_video" style={{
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

                          <div className="sw-card_shape" style={{
                            position: 'absolute',
                            marginTop: '25.25rem',
                            marginBottom: '-8vh',
                            borderBottomLeftRadius: '1.75rem',

                            bottom: '1.25rem',
                            left: '1.25rem',
                            right: '1.25rem',
                            background: project.theme,
                            padding: '0 1.75rem 1.75rem',
                            borderRadius: '1.75rem',
                            zIndex: 2,
                            minHeight: '160px',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'flex-end',
                            // Slanted top edge while keeping the rest rectangular
                            clipPath: project.clip // We will adjust the clip data to match the pod look
                          }}>
                            <div style={{ position: 'relative', marginTop: '10vh', width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                              <h3 className="project-title" style={{
                                color: '#fff',
                                fontSize: '1.4rem',
                                margin: 0,
                                fontWeight: 700,
                                lineHeight: 1.1,
                                letterSpacing: '-0.02em',
                                maxWidth: '80%'
                              }}>
                                {project.title}
                              </h3>
                              <div className="sw-arrow-circle" style={{
                                background: '#fff',
                                borderRadius: '50%',
                                width: '2.25rem',
                                height: '2.25rem',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: '#141414',
                                flexShrink: 0,
                                marginTop: '-1.5rem'
                              }}>
                                <svg viewBox="0 0 24 24" fill="none" style={{ width: '14px' }}>
                                  <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                              </div>
                            </div>
                            <div className="project-client-tag" style={{
                              background: 'rgba(255,255,255,0.25)',
                              color: '#fff',
                              padding: '0.4rem 0.8rem',
                              borderRadius: '0.5rem',
                              width: 'fit-content',
                              marginTop: '1.25rem',
                              fontSize: '0.75rem',
                              fontWeight: 700,
                              backdropFilter: 'blur(4px)'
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
