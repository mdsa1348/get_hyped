"use client"

import Link from "next/link"

export function Footer() {
  return (
    <div className="footer" style={{ background: '#FAF4EC', padding: '8rem 0 4rem' }}>
      <section className="section_footer">
        <div className="padding-global">
          <div className="container-col-12">
            <div className="cs-footer" style={{ textAlign: 'center' }}>
              <div className="cs-footer-cta">
                <h2 className="heading-xxl" style={{ fontSize: '10rem', fontWeight: 700, margin: 0, letterSpacing: '-0.04em' }}>
                  Let’s Get Hyped!
                </h2>
                <div className="button-group" style={{ 
                  display: 'flex', 
                  justifyContent: 'center', 
                  gap: '1.5rem', 
                  marginTop: '3rem' 
                }}>
                  <a href="mailto:info@gethyped.nl" className="button-default is-outline w-inline-block">
                    <div className="button-default_inner" style={{ 
                      padding: '1rem 2rem', 
                      border: '2px solid #000', 
                      borderRadius: '100px', 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: '0.75rem',
                      fontWeight: 600
                    }}>
                      <span>Mail ons direct</span>
                      <svg width="22" height="17" viewBox="0 0 22 17" fill="none">
                        <path d="M2.78843 16.5955C2.21806 16.5955 1.72996 16.3926 1.32413 15.9868C0.918306 15.581 0.715047 15.0925 0.714355 14.5214V2.077C0.714355 1.50663 0.917615 1.01853 1.32413 0.612707C1.73065 0.20688 2.21875 0.00362105 2.78843 0.00292969H19.381C19.9514 0.00292969 20.4398 0.206189 20.8464 0.612707C21.2529 1.01923 21.4558 1.50732 21.4551 2.077V14.5214C21.4551 15.0918 21.2522 15.5803 20.8464 15.9868C20.4405 16.3933 19.9521 16.5962 19.381 16.5955H2.78843Z" fill="currentColor"/>
                      </svg>
                    </div>
                  </a>
                  <a href="#" className="button-default w-inline-block">
                    <div className="button-default_inner" style={{ 
                      padding: '1rem 2.5rem', 
                      background: '#FF4D1A', 
                      color: '#fff',
                      borderRadius: '100px', 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: '0.75rem',
                      fontWeight: 700
                    }}>
                      <span>Get Results</span>
                      <svg width="20" height="24" viewBox="0 0 20 24" fill="none">
                        <path d="M17.4906 11.0361C17.1898 10.6437 16.8237 10.3037 16.4837 9.96371C15.6075 9.17906 14.6136 8.61673 13.7766 7.79284C11.8281 5.88352 11.3965 2.73184 12.6389 0.3125C11.3965 0.613283 10.3111 1.29331 9.38256 2.03873C5.99549 4.75886 4.66158 9.55831 6.25704 13.6777C6.30935 13.8085 6.36166 13.9393 6.36166 14.1093C6.36166 14.397 6.16549 14.6585 5.90394 14.7632C5.60316 14.8939 5.2893 14.8155 5.04083 14.6062C4.96661 14.5441 4.90453 14.4687 4.85774 14.3839C3.37998 12.5138 3.14459 9.83294 4.13848 7.68822C1.95453 9.46676 0.764478 12.4746 0.934486 15.3124C1.01295 15.9663 1.09142 16.6202 1.31373 17.274C1.49682 18.0587 1.84991 18.8433 2.24224 19.5365C3.65461 21.7989 6.10011 23.4205 8.72869 23.7474C11.5273 24.1005 14.522 23.5905 16.6667 21.655C19.0599 19.4841 19.8969 16.0055 18.6676 13.0238L18.4976 12.6838C18.223 12.0823 17.4906 11.0361 17.4906 11.0361ZM13.3581 19.2749C12.992 19.5888 12.3904 19.9288 11.9196 20.0596C10.4549 20.5827 8.99024 19.8503 8.12712 18.9872C9.68335 18.621 10.6118 17.4702 10.8865 16.3063C11.1088 15.2601 10.6903 14.397 10.5203 13.39C10.3634 12.4223 10.3895 11.5984 10.7426 10.6961C10.9911 11.193 11.2526 11.6899 11.5665 12.0823C12.5735 13.39 14.1559 13.9654 14.4959 15.744C14.5482 15.9271 14.5743 16.1101 14.5743 16.3063C14.6136 17.3787 14.1428 18.5556 13.3581 19.2749Z" fill="currentColor"/>
                      </svg>
                    </div>
                  </a>
                </div>
              </div>

              <div className="footer-bottom" style={{ 
                marginTop: '12rem', 
                position: 'relative',
                display: 'grid',
                gridTemplateColumns: 'repeat(12, 1fr)',
                alignItems: 'flex-end'
              }}>
                <div style={{ gridColumn: '1 / 6', textAlign: 'left' }}>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    height="120"
                    viewBox="0 0 208 84"
                    fill="none"
                    style={{ display: 'block' }}
                  >
                    <path
                      d="M207.793 18.4091V68.8219C207.793 77.2049 200.998 84 192.615 84H7.46524C3.34207 84 0 80.6579 0 76.5348V37.5951C0 33.8732 2.69331 30.6933 6.36831 30.0829L186.384 0.251801C197.596 -1.60491 207.793 7.04266 207.793 18.4049"
                      fill="#FAF4EC"
                    ></path>
                    <path
                      d="M188.876 80.0646H55.9061V25.8317L186.618 5.34814C195.454 3.96521 203.444 10.7945 203.444 19.7408V65.4969C203.444 73.5427 196.922 80.0646 188.876 80.0646Z"
                      fill="black"
                    ></path>
                    <path
                      d="M71.2635 26.8177V47.2585L67.5415 47.5957V27.3683L59.9312 28.4866V76.7781L67.5415 76.7055V56.478L71.2635 56.2305V76.6714L79.3818 76.5945V25.6226L71.2635 26.8177Z"
                      fill="white"
                    ></path>
                    <path
                      d="M94.7092 23.3646L92.5452 42.7512L92.4427 44.4116L92.2378 44.4329L92.1354 42.7939L90.0055 24.0561L81.2256 25.3494L87.9482 58.2622V76.5134L96.8391 76.4323V57.75L104.142 21.9731L94.7092 23.3646Z"
                      fill="white"
                    ></path>
                    <path
                      d="M159.835 25.0207V13.7695L135.377 17.3719V76.0695L159.835 75.839V64.5921L147.179 65.0274V51.2238L159.101 50.4384V39.2854L147.179 40.3695V26.5701L159.835 25.0207Z"
                      fill="white"
                    ></path>
                    <path
                      d="M120.844 48.8506L116.226 49.2006V29.3018L120.844 28.7256V48.8506ZM105.943 21.7085V76.347L116.149 76.2488V58.5396L120.882 58.2878C127.071 57.9591 131.92 52.8457 131.92 46.6482V31.3805C131.92 24.2695 125.603 18.8146 118.565 19.8518L105.943 21.7128V21.7085Z"
                      fill="white"
                    ></path>
                    <path
                      d="M182.598 64.7713L176.494 64.9677V21.7768L182.598 21.0128V64.7713ZM162.993 13.3042V75.8091L185.769 75.5957C192.163 75.536 197.315 70.3372 197.315 63.9433V21.7469C197.315 14.636 190.998 9.18108 183.959 10.2183L162.989 13.3085L162.993 13.3042Z"
                      fill="white"
                    ></path>
                    <path
                      d="M21.5464 80.0646H34.7482V70.4738L27.1336 70.6957V59.8585L34.2873 59.4018V49.8835L27.1336 50.5494V39.7079L34.7482 38.739V29.1481L21.5464 31.214V80.0646Z"
                      fill="black"
                    ></path>
                    <path
                      d="M36.7714 28.828V38.4829L42.03 37.8128V80.0646H48.3812V37.0061L54.0239 36.289V26.1262L36.7714 28.828Z"
                      fill="black"
                    ></path>
                    <path
                      d="M14.2348 51.7488V41.2829L8.49394 42.0128V71.5152L14.2348 71.3488V62.6969L10.7092 62.8976V54.5146L19.5616 53.7634V80.0604H14.2391V77.3159L13.3128 78.225C12.1134 79.4031 10.5 80.0604 8.8226 80.0604H7.90491C5.48905 80.0604 3.53418 78.1012 3.53418 75.6896V39.0207C3.53418 36.1524 5.62563 33.7067 8.45978 33.2628L14.5165 32.3152C17.1671 31.9012 19.5659 33.95 19.5659 36.6305V51.2494L14.2433 51.7445L14.2348 51.7488Z"
                      fill="black"
                    ></path>
                  </svg>
                </div>

                <div className="footer-info" style={{ gridColumn: '7 / 13', display: 'flex', justifyContent: 'flex-end', gap: '4rem', textAlign: 'left' }}>
                  <div className="footer-links" style={{ display: 'flex', gap: '1rem', background: '#fff', padding: '0.5rem', borderRadius: '100px' }}>
                    {["Expertises", "Work", "About", "Contact"].map((item) => (
                      <Link 
                        key={item} 
                        href={item === "Contact" ? "/contact" : `#${item.toLowerCase()}`}
                        style={{ textDecoration: 'none', color: '#000', padding: '0.75rem 1.5rem', fontWeight: 600, fontSize: '1rem' }}
                      >
                        {item}
                      </Link>
                    ))}
                  </div>
                  
                  <div className="contact-info">
                    <div style={{ fontWeight: 700, marginBottom: '0.5rem' }}>Contact</div>
                    <div style={{ opacity: 0.6 }}>info@gethyped.nl<br/>+31 6 1533 7496</div>
                  </div>

                  <div className="address-info">
                    <div style={{ fontWeight: 700, marginBottom: '0.5rem' }}>Adres</div>
                    <div style={{ opacity: 0.6 }}>Beltrumsestraat 6,<br/>7141 AL Groenlo</div>
                  </div>
                </div>

                <div className="footer-sticker" style={{ 
                  position: 'absolute', 
                  top: '-150px', 
                  right: '0',
                  width: '180px'
                }}>
                   <img src="https://cdn.prod.website-files.com/6848603da8e6ac95794b7498/684c33f9233f03ab6c113702_gh-sticker.svg" style={{ animation: 'rotate 10s linear infinite' }} alt="GH Sticker" />
                </div>
              </div>

              <div style={{ marginTop: '4rem', display: 'flex', justifyContent: 'space-between', opacity: 0.4, fontSize: '0.875rem' }}>
                <div>© 2025 Get Hyped</div>
                <div style={{ display: 'flex', gap: '2rem' }}>
                   <span>Design by Dylan</span>
                   <span>Privacyvoorwaarden</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mwg_effect020">
        <div className="medias">
          <img src="https://cdn.prod.website-files.com/6848603da8e6ac95794b7498/684c3404e57460370b97757c_7719b29e960423bac19acd325c901392_gh-logo-blue.svg" loading="lazy" alt="Get Hyped logo blauw" draggable="false" />
          <img src="https://cdn.prod.website-files.com/6848603da8e6ac95794b7498/684c3415233f03ab6c1143fa_gh-logo-pink.svg" loading="lazy" alt="Get Hyped logo roze" draggable="false" />
          <img src="https://cdn.prod.website-files.com/6848603da8e6ac95794b7498/684c3415e192971624995445_gh-logo-green.svg" loading="lazy" alt="Get Hyped logo groen" draggable="false" />
          <img src="https://cdn.prod.website-files.com/6848603da8e6ac95794b7498/684c3415b3eecf81e4b1d9a7_gh-logo-red.svg" loading="lazy" alt="Get Hyped logo rood" draggable="false" />
        </div>
        <style>{`
          .mwg_effect020 {
          }
          .mwg_effect020 img {
            width: 15vw;
            position: absolute;
            object-fit: cover;
            z-index: 5;
            pointer-events: none;
          }
          .mwg_effect020 .medias {
            display: none;
          }
          @keyframes rotate {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
        `}</style>
      </section>
    </div>
  )
}
