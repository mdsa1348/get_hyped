"use client"

import { useEffect, useRef } from "react"

const logos = [
  { src: "https://cdn.prod.website-files.com/6848603da8e6ac95794b74a9/69241146b4df63c4ca966552_Bullit%20Digital.svg", alt: "Bullit Digital" },
  { src: "https://cdn.prod.website-files.com/6848603da8e6ac95794b74a9/68c194e6d1b186563459b107_morssinkhof.svg", alt: "Morssinkhof" },
  { src: "https://cdn.prod.website-files.com/6848603da8e6ac95794b74a9/6849d88f755388cc2c74ecff_salontopper.svg", alt: "Salontopper" },
  { src: "https://cdn.prod.website-files.com/6848603da8e6ac95794b74a9/6849d880bed5996600cbc586_seesing-flex.svg", alt: "Seesing Flex" },
  { src: "https://cdn.prod.website-files.com/6848603da8e6ac95794b74a9/6849d86cd6ba384af3c14e58_graafschap-college.svg", alt: "Graafschap College" },
  { src: "https://cdn.prod.website-files.com/6848603da8e6ac95794b74a9/6849d85341bf0d7476e56a8c_fides.svg", alt: "Fides" },
  { src: "https://cdn.prod.website-files.com/6848603da8e6ac95794b74a9/6849d83df232bb8e54854f9a_pfeiffer.svg", alt: "Pfeiffer" },
  { src: "https://cdn.prod.website-files.com/6848603da8e6ac95794b74a9/6849d81648d087b32c694709_v8.svg", alt: "V8" },
  { src: "https://cdn.prod.website-files.com/6848603da8e6ac95794b74a9/6849d80330cb701b2f0a17ca_petrol-head.svg", alt: "Petrol Head" },
  { src: "https://cdn.prod.website-files.com/6848603da8e6ac95794b74a9/6849d7edf232bb8e548507da_new-reach.svg", alt: "New Reach" },
]

export function BrandsSection() {
  return (
    <section id="section_brands" className="section_brands section-padding-128px" style={{ background: '#FAF4EC' }}>
      <div className="padding-global">
        <div className="container-col-12">
          <div className="brands_content" style={{ marginBottom: '5rem' }}>
            <h2 className="heading-l" style={{ fontSize: '4.5rem', fontWeight: 700, lineHeight: 1.1, maxWidth: '12ch', letterSpacing: '-0.02em' }}>
              These brands got hyped.
            </h2>
          </div>
          <div className="brands_wrapper">
            <div className="brands_marquee">
              <div className="brands_marquee-inner">
                {[...logos, ...logos].map((logo, index) => (
                  <div 
                    key={index} 
                    className="brand-card"
                    style={{ 
                      flexShrink: 0,
                      width: '280px',
                      height: '240px',
                      background: '#fff',
                      borderRadius: '1.25rem',
                      border: '1px solid rgba(0,0,0,0.1)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: '2.5rem',
                      transition: 'border-color 0.3s ease'
                    }}
                  >
                    <img 
                      src={logo.src} 
                      alt={logo.alt} 
                      className="brand-logo" 
                      style={{ 
                        width: '100%', 
                        height: 'auto', 
                        maxHeight: '4.5rem', 
                        objectFit: 'contain',
                        filter: 'grayscale(1)',
                        opacity: 0.5,
                        transition: 'all 0.4s cubic-bezier(0.23, 1, 0.32, 1)'
                      }} 
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <style>{`
        .brands_marquee {
          overflow: hidden;
          width: 100vw;
          margin-left: calc(-50vw + 50%);
        }
        .brands_marquee-inner {
          display: flex;
          gap: 1.5rem;
          padding-left: 1.5rem;
          animation: marquee 40s linear infinite;
        }
        .brand-card:hover {
          border-color: rgba(0,0,0,0.2) !important;
        }
        .brand-card:hover .brand-logo {
          filter: grayscale(0);
          opacity: 1;
          transform: scale(1.05);
        }
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  )
}
