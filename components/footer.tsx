"use client"

import Link from "next/link"
import { Mail, Zap, Linkedin, Instagram, Youtube } from 'lucide-react'

export function Footer() {
  return (
    <footer id="contact" suppressHydrationWarning style={{
      background: '#F9F5F0',
      height: '100vh',
      width: '100%',
      position: 'relative',
      overflow: 'hidden',
      display: 'flex',
      flexDirection: 'column'
    }}>
      {/* Top CTA Section */}
      <section suppressHydrationWarning style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        padding: '0 5%',
        zIndex: 2,
      }}>
        <h2 style={{
          fontSize: 'max(4.5rem, 6vw)',
          fontWeight: 800,
          margin: '0 0 2.5rem',
          letterSpacing: '-0.04em',
          color: '#141414',
          lineHeight: 1
        }}>
          Let's Get Hyped!
        </h2>

        <div suppressHydrationWarning style={{ display: 'flex', justifyContent: 'center', gap: '0.8rem', flexWrap: 'wrap', alignItems: 'center' }}>
          <a href="mailto:info@gethyped.nl" style={{ textDecoration: 'none' }}>
            <div suppressHydrationWarning style={{
              display: 'flex',
              alignItems: 'center',
              background: '#fff',
              border: '1.5px solid #141414',
              borderRadius: '12px',
              padding: '0.3rem 0.3rem 0.3rem 1.4rem',
              color: '#141414',
              fontWeight: 700,
              fontSize: '1rem',
              gap: '1.2rem',
            }}>
              <span>Mail ons direct</span>
              <div suppressHydrationWarning style={{
                width: '2.4rem',
                height: '2.1rem',
                background: '#141414',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#fff'
              }}>
                <Mail size={16} strokeWidth={2.5} />
              </div>
            </div>
          </a>

          <a href="#work" style={{ textDecoration: 'none' }}>
            <div suppressHydrationWarning style={{
              display: 'flex',
              alignItems: 'center',
              background: '#FF4D1A',
              borderRadius: '12px',
              padding: '0.3rem 0.3rem 0.3rem 1.4rem',
              color: '#fff',
              fontWeight: 700,
              fontSize: '1rem',
              gap: '1.2rem',
            }}>
              <span>Get Results</span>
              <div suppressHydrationWarning style={{
                width: '2.4rem',
                height: '2.1rem',
                background: '#fff',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#FF4D1A'
              }}>
                <Zap size={16} fill="currentColor" stroke="none" />
              </div>
            </div>
          </a>
        </div>
      </section>

      {/* Main Slanted Section */}
      <div suppressHydrationWarning style={{
        position: 'relative',
        height: '34vh',
        width: '100%',
        marginTop: 'auto',
        flexShrink: 0
      }}>
        {/* Slanted Background */}
        <div suppressHydrationWarning style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          marginLeft: '2vw',
          marginRight: '2vw',
          paddingBottom: '2vh',
          background: '#E8E2D5',
          clipPath: 'polygon(0 62%, 100% 0%, 100% 100%, 0 100%)',
          borderRadius: '60px 60px 0 0',
          zIndex: 1
        }} />

        {/* GH Sticker */}
        <div suppressHydrationWarning style={{
          position: 'absolute',
          top: '-3.5rem',
          right: '7vw',
          width: '110px',
          height: '110px',
          zIndex: 10,
          animation: 'spin 20s linear infinite'
        }}>
          <svg viewBox="0 0 110 110" width="110" height="110" xmlns="http://www.w3.org/2000/svg">
            <circle cx="55" cy="55" r="54" fill="#D4C5F0" />
            <defs>
              <path id="textCircle" d="M55,55 m-40,0 a40,40 0 1,1 80,0 a40,40 0 1,1 -80,0" />
            </defs>
            <text fontSize="7.2" fontWeight="700" fill="#141414" letterSpacing="2.2" fontFamily="-apple-system,BlinkMacSystemFont,sans-serif">
              <textPath href="#textCircle">• GET HYPED • GET RESULTS • GET NOTICED </textPath>
            </text>
            <text
              x="55" y="62"
              textAnchor="middle"
              fontSize="18"
              fontWeight="900"
              fill="#141414"
              fontFamily="-apple-system,BlinkMacSystemFont,sans-serif"
              letterSpacing="-0.5"
            >
              GH
            </text>
          </svg>
        </div>

        {/* Content Wrapper */}
        <div suppressHydrationWarning style={{
          position: 'relative',
          zIndex: 5,
          height: '100%',
          padding: '8vh 3vw 0 3vw',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
          gap: '1.5vh'
        }}>

          {/* THREE COLUMN ROW */}
          <div suppressHydrationWarning style={{
            display: 'flex',
            alignItems: 'flex-end',
            width: '100%',
            gap: '0'
          }}>

            {/* COL 1 — 6/12: GETHYPED logo (half-cut bottom-left) */}
            <div suppressHydrationWarning style={{
              flex: '0 0 50%',
              display: 'flex',
              alignItems: 'flex-end',
            }}>
              <div suppressHydrationWarning style={{
                transform: 'rotate(-4deg)',
                marginLeft: '-1rem',
                marginBottom: '3vh',
              }}>
                <span style={{
                  fontSize: 'clamp(2.8rem, 7vw, 6.5rem)',
                  fontWeight: 900,
                  color: '#fff',
                  WebkitTextStroke: '2.5px #141414',
                  textShadow: '8px 8px 0px #141414',
                  letterSpacing: '-0.02em',
                  lineHeight: 1,
                  fontFamily: 'system-ui, -apple-system, sans-serif',
                  display: 'block',
                  userSelect: 'none'
                }}>
                  GETHYPED
                </span>
              </div>
            </div>

            {/* COL 2 — 3.5/12: Nav + Social + Copyright — CENTERED */}
            <div suppressHydrationWarning style={{
              flex: '0 0 29.16%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '0.9rem',
              paddingBottom: '0.5rem'
            }}>
              {/* Nav pills — one row */}
              <div suppressHydrationWarning style={{ display: 'flex', flexDirection: 'row', gap: '0.5rem', flexWrap: 'wrap', justifyContent: 'center' }}>
                {["Expertises", "Work", "About", "Contact"].map((label) => (
                  <Link
                    key={label}
                    href={`#${label.toLowerCase()}`}
                    style={{
                      background: '#fff',
                      padding: '0.4rem 1rem',
                      borderRadius: '10px',
                      fontSize: '0.8rem',
                      fontWeight: 700,
                      color: '#141414',
                      textDecoration: 'none',
                      boxShadow: '0 2px 6px rgba(0,0,0,0.06)',
                    }}
                  >
                    {label}
                  </Link>
                ))}
              </div>

              {/* Social */}
              <div suppressHydrationWarning style={{ display: 'flex', alignItems: 'center', gap: '0.7rem' }}>
                <span style={{ fontWeight: 800, fontSize: '0.88rem', color: '#141414' }}>Follow us</span>
                <div suppressHydrationWarning style={{ display: 'flex', gap: '0.45rem' }}>
                  {[
                    { name: 'linkedin', icon: <Linkedin size={13} fill="currentColor" stroke="none" /> },
                    {
                      name: 'tiktok',
                      icon: (
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.17-2.86-.6-4.12-1.31a8.618 8.618 0 0 1-1.87-1.42v10.15c0 1.25-.26 2.51-.78 3.65-.54 1.17-1.3 2.22-2.3 3.03l-.11.09c-1.33 1.01-3 1.65-4.73 1.79-1.32.1-2.65-.05-3.9-.47a9.38 9.38 0 0 1-5.07-4.13c-.47-.79-.8-1.65-.98-2.55a9.3 9.3 0 0 1-.09-3.9c.37-1.7.75-3.38 1.83-4.74 1.08-1.36 2.55-2.39 4.22-2.91 1.25-.39 2.57-.48 3.87-.27v4.18c-.89-.25-1.84-.28-2.75-.08a5.2 5.2 0 0 0-2.38 1.14c-.67.6-1.16 1.39-1.42 2.26a5.18 5.18 0 0 0 .1 3.29c.17.58.45 1.13.82 1.61.37.47.82.88 1.32 1.21.5.33 1.05.58 1.63.74.58.16 1.19.23 1.79.2.62-.03 1.24-.16 1.82-.41.58-.25 1.11-.6 1.56-1.05.45-.45.81-.98 1.06-1.56.25-.58.37-1.21.36-1.84V0l.01.02z" />
                        </svg>
                      )
                    },
                    { name: 'instagram', icon: <Instagram size={13} strokeWidth={1.8} /> },
                    { name: 'youtube', icon: <Youtube size={13} fill="currentColor" strokeWidth={0} /> }
                  ].map((s) => (
                    <div key={s.name} suppressHydrationWarning style={{
                      width: '1.9rem',
                      height: '1.9rem',
                      background: '#fff',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#141414',
                      cursor: 'pointer',
                      boxShadow: '0 2px 4px rgba(0,0,0,0.06)'
                    }}>
                      {s.icon}
                    </div>
                  ))}
                </div>
              </div>

              {/* Copyright + Privacy */}
               <div suppressHydrationWarning style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.25rem' }}>
                <div suppressHydrationWarning style={{ display: 'flex', gap: '1.2rem', fontSize: '0.73rem', fontWeight: 600, color: '#141414', opacity: 0.65 }}>
                  <span>© 2025 Get Hyped</span>
                  <span>Design by Dylan</span>
                </div>
                <Link href="/privacy" style={{
                  color: '#141414',
                  textDecoration: 'none',
                  fontSize: '0.73rem',
                  fontWeight: 600,
                  opacity: 0.65
                }}>
                  Privacyvoorwaarden
                </Link>
              </div>
            </div>

            {/* COL 3 — remaining (~20.84%): Contact + Adres stacked */}
            <div suppressHydrationWarning style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              gap: '1.1rem',
              textAlign: 'left',
              alignItems: 'flex-start',
              paddingBottom: '0.5rem'
            }}>
              <div suppressHydrationWarning>
                <div suppressHydrationWarning style={{ fontWeight: 800, color: '#141414', marginBottom: '0.35rem', fontSize: '0.92rem' }}>Contact</div>
                <div suppressHydrationWarning style={{ color: '#141414', lineHeight: 1.55, fontWeight: 500, fontSize: '0.83rem' }}>
                  info@gethyped.nl<br />
                  +31 6 1533 7496
                </div>
              </div>
              <div suppressHydrationWarning>
                <div suppressHydrationWarning style={{ fontWeight: 800, color: '#141414', marginBottom: '0.35rem', fontSize: '0.92rem' }}>Adres</div>
                <div suppressHydrationWarning style={{ color: '#141414', lineHeight: 1.55, fontWeight: 500, fontSize: '0.83rem' }}>
                  Beltrumsestraat 6,<br />
                  7141 AL Groenlo
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </footer>
  )
}