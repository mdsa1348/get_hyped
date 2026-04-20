"use client"

import Link from "next/link"

export function AboutSection() {
  return (
    <section id="about" suppressHydrationWarning className="section_intro section-padding-96px">
      <div className="padding-global" suppressHydrationWarning>
        <div
          id="w-node-faa2305a-1600-624b-3553-a5629475cb11-23544b6d"
          className="margin-bottom margin-96px"
          suppressHydrationWarning
        >
          <h2 className="heading-m" style={{ maxWidth: '70vw', fontSize: 'clamp(3rem, 5vw, 4rem)', marginLeft: '8vw', fontWeight: 600, lineHeight: 0.95, letterSpacing: '-0.03em' }}>
            Wij maken content die opvalt. Die blijft hangen. Die jouw
            doelgroep raakt en jouw merk in beweging brengt. Snel,
            krachtig en energiek.
          </h2>
        </div>
        <div className="container-col-12" suppressHydrationWarning>
          <div className="about_row-layout" suppressHydrationWarning style={{
            display: 'grid',
            gridTemplateColumns: '260px 1fr 100px',
            gap: '6vw',
            alignItems: 'center'
          }}>
            {/* Left: Portrait Image */}
            <div className="about_img-container" suppressHydrationWarning style={{ width: '260px', borderRadius: '1.5rem', overflow: 'hidden', aspectRatio: '3/4' }}>
              <img
                alt="Anniek Bril"
                loading="lazy"
                src="https://cdn.prod.website-files.com/6848603da8e6ac95794b7498/6894757aa6dd3f84f6e463a2_Anniek%20Bril.webp"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>

            {/* Middle: Brand Narrative & CTA */}
            <div className="about_narrative" suppressHydrationWarning style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem', margin: '0 4vw', }}>
              <p style={{
                fontSize: 'clamp(1.5rem, 2.8vw, 2.5rem)',
                fontWeight: 700,
                lineHeight: 1.1,
                color: '#141414',

                maxWidth: '850px'
              }}>
                We stoppen niet bij mooie plaatjes en vette beelden. We maken het meetbaar. Zo weet je precies wat werkt en wat niet. Nooit meer content zonder strategie. Nooit meer content zonder resultaat.
              </p>

              <Link href="/about" className="about_pill-button" style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.75rem',
                padding: '0.4rem 0.4rem 0.4rem 1.75rem',
                background: '#fff',
                border: '1.25px solid #141414',
                borderRadius: '100px',
                width: 'fit-content',
                textDecoration: 'none',
                color: '#141414',
                fontWeight: 700,
                fontSize: '1rem',
                transition: 'transform 0.3s ease, box-shadow 0.3s ease'
              }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 6px 15px rgba(0,0,0,0.06)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <span>Leer ons kennen</span>
                <div suppressHydrationWarning style={{
                  background: '#141414',
                  borderRadius: '50%',
                  width: '40px',
                  height: '40px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <svg width="18" height="18" viewBox="0 0 22 21" fill="none">
                    <path d="M11.2832 20.9176L9.14509 18.8002L15.5491 12.3962L-0.00939941 12.3962L-0.00939941 9.30322L15.5491 9.30322L9.14509 2.9096L11.2832 0.78186L21.3511 10.8497L11.2832 20.9176Z" fill="white" />
                  </svg>
                </div>
              </Link>
            </div>

            {/* Right: Scroll Trigger */}
            <div className="about_anchor" suppressHydrationWarning style={{ display: 'flex', justifyContent: 'flex-start', marginLeft: '-4vw' }}>
              <Link href="#expertises" style={{
                width: '64px',
                height: '64px',
                borderRadius: '1.25rem',
                border: '1.25px solid rgba(20,20,20,0.4)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'border-color 0.3s ease'
              }}>
                <svg width="24" height="25" viewBox="0 0 26 27" fill="none">
                  <path d="M0.876668 14.4267L3.42629 11.852L11.1376 19.5634L11.1376 0.828689L14.8621 0.828689L14.8621 19.5634L22.5609 11.852L25.123 14.4267L12.9999 26.5498L0.876668 14.4267Z" fill="#FD5103" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>
      <style>{`
        .section_intro .grid-col-12 {
          display: grid;
          grid-template-columns: repeat(12, 1fr);
          gap: 32px;
          align-items: center;
        }
        #w-node-faa2305a-1600-624b-3553-a5629475cb11-23544b6d {
          grid-column: span 12;
        }
        #w-node-faa2305a-1600-624b-3553-a5629475cb14-23544b6d {
          grid-column: span 4;
        }
        #w-node-faa2305a-1600-624b-3553-a5629475cb19-23544b6d {
          grid-column: span 6;
        }
        #w-node-faa2305a-1600-624b-3553-a5629475cb1f-23544b6d {
          grid-column: span 2;
          justify-self: end;
        }
        @media screen and (max-width: 991px) {
          .section_intro .grid-col-12 {
            display: flex;
            flex-direction: column;
            gap: 48px;
          }
        }
        .small-image {
          border-radius: 20px;
          overflow: hidden;
        }
        .small-image img, .small-image video {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
      `}</style>
    </section>
  )
}
