"use client"

import { useState } from "react"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi
} from "@/components/ui/carousel"
import AutoScroll from "embla-carousel-auto-scroll"
import { motion } from "framer-motion"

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
  const [api, setApi] = useState<CarouselApi>()

  return (
    <section id="section_brands" suppressHydrationWarning className="section_brands section-padding-128px relative overflow-hidden" style={{ background: '#FAF4EC', padding: '128px 0' }}>
      <div className="padding-global" suppressHydrationWarning>
        <div className="container-col-12" suppressHydrationWarning>
          <div className="brands_content" suppressHydrationWarning style={{ marginBottom: '5rem' }}>
            <h2 className="heading-l" style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', marginLeft: '5vw', fontWeight: 700, lineHeight: 1.1, maxWidth: '12ch', letterSpacing: '-0.02em' }}>
              These brands got hyped.
            </h2>
          </div>
          
          <div className="brands_carousel_container" suppressHydrationWarning style={{ width: '100vw', marginLeft: 'calc(-50vw + 50%)', position: 'relative' }}>
            <Carousel
              suppressHydrationWarning
              setApi={setApi}
              plugins={[
                AutoScroll({
                  speed: 1,
                  stopOnInteraction: false,
                  stopOnMouseEnter: false,
                })
              ]}
              opts={{
                align: "start",
                loop: true,
                dragFree: true,
              }}
              className="w-full cursor-grab active:cursor-grabbing"
            >
              <CarouselContent className="-ml-6">
                {[...logos, ...logos, ...logos].map((logo, index) => (
                  <CarouselItem key={index} suppressHydrationWarning className="pl-6 basis-auto py-10">
                    <motion.div
                      suppressHydrationWarning
                      whileTap={{ 
                        rotate: index % 2 === 0 ? -8 : 8,
                        scale: 0.92,
                        transition: { type: "spring", stiffness: 300, damping: 15 }
                      }}
                      className="brand-card"
                      style={{
                        flexShrink: 0,
                        width: '280px',
                        height: '240px',
                        background: '#fff',
                        borderRadius: '1.5rem',
                        border: '1px solid rgba(0,0,0,0.08)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        padding: '2.5rem',
                        transition: 'all 0.6s cubic-bezier(0.23, 1, 0.32, 1)',
                        userSelect: 'none',
                        boxShadow: '0 4px 20px rgba(0,0,0,0.02)',
                        transform: 'rotate(0deg)'
                      }}
                      suppressHydrationWarning
                    >
                      <img
                        suppressHydrationWarning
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
                          transition: 'all 0.6s cubic-bezier(0.23, 1, 0.32, 1)',
                          pointerEvents: 'none'
                        }}
                      />
                    </motion.div>
                  </CarouselItem>
                ))}
              </CarouselContent>
            </Carousel>
          </div>
        </div>
      </div>
      <style>{`
        .brand-card:hover {
          border-color: rgba(0,0,0,0.15) !important;
          transform: translateY(-8px) scale(1.02) !important;
          box-shadow: 0 20px 40px rgba(0,0,0,0.06) !important;
          z-index: 10;
        }
        .brand-card:hover .brand-logo {
          filter: grayscale(0);
          opacity: 1;
          transform: scale(1.05);
        }
        /* Hide scrollbar for the carousel content */
        [data-slot="carousel-content"] {
          scrollbar-width: none;
          -ms-overflow-style: none;
        }
        [data-slot="carousel-content"]::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  )
}


