"use client"

import Link from "next/link"

export function AboutSection() {
  return (
    <section id="about" className="section_intro section-padding-96px">
      <div className="padding-global">
        <div className="container-col-12">
            <div className="grid-col-12">
              <div 
                id="w-node-faa2305a-1600-624b-3553-a5629475cb11-23544b6d" 
                className="margin-bottom margin-96px"
              >
                <h2 className="heading-m" style={{ maxWidth: '1100px', fontSize: 'clamp(3.5rem, 7.5vw, 6.5rem)', fontWeight: 800, lineHeight: 0.95, letterSpacing: '-0.03em' }}>
                  Wij maken content die opvalt. Die blijft hangen. Die jouw
                  doelgroep raakt en jouw merk in beweging brengt. Snel,
                  krachtig en energiek.
                </h2>
              </div>
              <div
                data-video="playpause"
                id="w-node-faa2305a-1600-624b-3553-a5629475cb14-23544b6d"
                className="small-image"
              >
                <div className="show-mobile">
                  <video
                    muted
                    loop
                    webkit-playsinline=""
                    playsInline
                    src="https://gethyped.b-cdn.net/New%20Reach/new-reach-loop.mp4"
                    autoPlay
                    className="video"
                  ></video>
                </div>
                <div className="hide-mobile">
                  <img
                    alt="Anniek Bril"
                    loading="lazy"
                    src="https://cdn.prod.website-files.com/6848603da8e6ac95794b7498/6894757aa6dd3f84f6e463a2_Anniek%20Bril.webp"
                    className="image"
                    draggable="false"
                  />
                </div>
              </div>
              <div className="show-mobile">
                <div className="padding-bottom padding-96px"></div>
              </div>
              <div
                id="w-node-faa2305a-1600-624b-3553-a5629475cb19-23544b6d"
                className="content-wrap"
              >
                <p className="paragraph-l">
                  We stoppen niet bij mooie plaatjes en vette beelden. We
                  maken het meetbaar. Zo weet je precies wat werkt en wat
                  niet. Nooit meer content zonder strategie. Nooit meer
                  content zonder resultaat.
                </p>
                <div className="button-wrap">
                  <Link
                    href="/about"
                    className="button-default is-outline w-inline-block"
                  >
                    <div className="button-default__inner">
                      <span className="button-default__background is-outline"></span>
                      <span className="button-default__text">Leer ons kennen</span>
                      <div className="button-default__icon is-black">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          height="100%"
                          viewBox="0 0 22 21"
                          fill="none"
                          className="icon-14px"
                        >
                          <path
                            d="M11.2832 20.9176L9.14509 18.8002L15.5491 12.3962L-0.00939941 12.3962L-0.00939941 9.30322L15.5491 9.30322L9.14509 2.9096L11.2832 0.78186L21.3511 10.8497L11.2832 20.9176Z"
                            fill="currentColor"
                          ></path>
                        </svg>
                      </div>
                    </div>
                  </Link>
                </div>
              </div>
              <div
                id="w-node-faa2305a-1600-624b-3553-a5629475cb1f-23544b6d"
                className="hide-mobile"
              >
                <Link
                  href="#expertises"
                  className="button-default is-icon w-inline-block"
                >
                  <div className="button-default__inner is-icon">
                    <span className="button-default__background is-button-icon is-arrow"></span>
                    <div className="button-default__icons">
                      <div className="button-default__icon-wrap">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="100%"
                          viewBox="0 0 26 27"
                          fill="none"
                          className="button-default__icon is-button-icon"
                        >
                          <path
                            d="M0.876668 14.4267L3.42629 11.852L11.1376 19.5634L11.1376 0.828689L14.8621 0.828689L14.8621 19.5634L22.5609 11.852L25.123 14.4267L12.9999 26.5498L0.876668 14.4267Z"
                            fill="currentColor"
                          ></path>
                        </svg>
                      </div>
                    </div>
                  </div>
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
