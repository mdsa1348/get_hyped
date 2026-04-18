import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import Script from 'next/script'
import { ScriptLoader } from "@/components/script-loader"
import './globals.css'
import { Metadata } from 'next'

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-sans'
});

export const metadata: Metadata = {
  title: "Get Hyped | Social-First Content Bureau",
  description: "Get Hyped is een social-first content bureau dat merken helpt op te vallen en resultaat te boeken met creatieve content en slimme strategieën.",
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="bg-background w-mod-js w-mod-ix wf-inter-n3-inactive wf-inter-n4-inactive wf-inter-n5-inactive wf-inter-n6-inactive wf-inter-n7-inactive wf-inactive w-mod-ix3 lenis">
      <head>
        <meta name="referrer" content="no-referrer" />
        <link
          href="https://cdn.prod.website-files.com/6848603da8e6ac95794b7498/css/gethyped-preview.webflow.shared.93fb7f9ca.min.css"
          rel="stylesheet"
          type="text/css"
          integrity="sha384-k/t/nKIQUVGe2P/KLRVgslmBg3huwJUGlhXFTXX5Yn9UBtKeob8kH9AXjXn4kTuN"
          crossOrigin="anonymous"
        />
        <style>{`
          html.lenis, html.lenis body {
            height: auto;
          }
          .lenis.lenis-smooth {
            scroll-behavior: auto !important;
          }
          .lenis.lenis-smooth [data-lenis-prevent] {
            overscroll-behavior: contain;
          }
          .lenis.lenis-stopped {
            overflow: hidden;
          }
          #rc-anchor-alert, .rc-anchor-alert, .rc-anchor, .grecaptcha-badge {
            display: none !important;
            opacity: 0 !important;
          }
        `}</style>
      </head>
      <body suppressHydrationWarning className={`${inter.variable} font-sans antialiased bg-background text-foreground`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
        
        {/* Foundation Scripts */}
        <Script
          src="https://d3e54v103j8qbb.cloudfront.net/js/jquery-3.5.1.min.dc5e7f18c8.js?site=6848603da8e6ac95794b7498"
          strategy="beforeInteractive"
        />
        <Script
          src="https://cdn.prod.website-files.com/gsap/3.14.2/gsap.min.js"
          strategy="afterInteractive"
        />
        <Script
          src="https://cdn.prod.website-files.com/gsap/3.14.2/ScrollTrigger.min.js"
          strategy="afterInteractive"
        />
        <Script
          src="https://cdn.prod.website-files.com/gsap/3.14.2/Observer.min.js"
          strategy="afterInteractive"
        />
        <Script
          src="https://unpkg.com/lenis@1.1.5/dist/lenis.min.js"
          strategy="afterInteractive"
        />
        
        {/* Webflow Scripts */}
        <Script
          src="https://cdn.prod.website-files.com/6848603da8e6ac95794b7498/js/webflow.schunk.36b8fb49256177c8.js"
          strategy="lazyOnload"
        />
        <Script
          src="https://cdn.prod.website-files.com/6848603da8e6ac95794b7498/js/webflow.schunk.df667b878c88c631.js"
          strategy="lazyOnload"
        />
        <Script
          src="https://cdn.prod.website-files.com/6848603da8e6ac95794b7498/js/webflow.f76d3b4c.fd5de2769007b345.js"
          strategy="lazyOnload"
        />

        <ScriptLoader />
      </body>
    </html>
  )
}
