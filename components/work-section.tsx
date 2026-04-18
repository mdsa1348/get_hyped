"use client"

import Link from "next/link"

const projects = [
  {
    title: "Content die écht smaakt (en raakt)",
    client: "Loco",
    href: "/work/loco-loco",
    video: "https://gethyped.b-cdn.net/Loco/loco-bites-loop.mp4",
    image: "https://cdn.prod.website-files.com/6848603da8e6ac95794b74a9/68716b4e8982337b1d3d1bd7_loco-loco-placeholder.avif"
  },
  {
    title: "Innovatie in beeld gebracht",
    client: "New Reach",
    href: "/work/new-reach",
    video: "https://gethyped.b-cdn.net/New%20Reach/new-reach-loop.mp4",
    image: "https://cdn.prod.website-files.com/6848603da8e6ac95794a9/68716a54a3bf63bf25c2ae92_roasta-placeholder.avif"
  }
]

export function WorkSection() {
  return (
    <section id="section_projects" className="section_projects">
      <div className="section-padding-96px">
        <div className="padding-global">
          <div className="container-col-12">
            <div className="sw-collection w-dyn-list">
              <div role="list" className="sw-list w-dyn-items">
                {projects.map((project, index) => (
                  <div
                    key={index}
                    role="listitem"
                    className="sw-item w-dyn-item"
                    style={{ transform: "translate(0px, 6em)" }}
                  >
                    <Link
                      aria-label="Case link"
                      data-video-on-hover="not-active"
                      data-video-src={project.video}
                      role="Link"
                      data-w-id="c5e96dbb-9377-4fe5-9b27-c5229deaa304"
                      href={project.href}
                      className="sw-card w-inline-block"
                    >
                      <div className="sw-card_video">
                        <img
                          alt=""
                          loading="lazy"
                          src={project.image}
                          className="video-card_placeholder hide-mobile"
                          draggable="false"
                        />
                        <video
                          muted
                          loop
                          webkit-playsinline=""
                          playsInline
                          referrerPolicy="no-referrer"
                          crossOrigin="anonymous"
                          src={project.video}
                          className="video-card_video hide-mobile"
                        ></video>
                        <div className="sw-card_mobile-video">
                          <video
                            muted
                            loop
                            webkit-playsinline=""
                            playsInline
                            referrerPolicy="no-referrer"
                            crossOrigin="anonymous"
                            src={project.video}
                            autoPlay
                            className="video"
                          ></video>
                        </div>
                      </div>
                      <div className="sw-card_wrap">
                        <div className="sw-card_content">
                          <h3 className="heading-xs">{project.title}</h3>
                          <div className="label is-sw">
                            <div className="paragraph-regular">{project.client}</div>
                          </div>
                        </div>
                        <div className="sw-card_shape">
                          <div className="work-card_icon is-sw">
                            <div 
                              data-w-id="d413593b-0062-4c62-a4a3-161daf25edf9"
                              className="work-card_icon-wrap"
                            >
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                height="100%"
                                viewBox="0 0 28 27"
                                fill="none"
                                className="work-card_icon-svg"
                              >
                                <path
                                  d="M14.9554 26.0653L12.2003 23.337L20.4522 15.0851L0.404297 15.0851L0.404297 11.0996L20.4522 11.0996L12.2003 2.86109L14.9554 0.119385L27.9284 13.0923L14.9554 26.0653Z"
                                  fill="currentColor"
                                ></path>
                              </svg>
                            </div>
                            <div 
                              data-w-id="f2158b2f-a4a4-a4df-895f-bc99de39c46a"
                              className="work-card_icon-wrap"
                            >
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                height="100%"
                                viewBox="0 0 28 27"
                                fill="none"
                                className="work-card_icon-svg"
                              >
                                <path
                                  d="M14.9554 26.0653L12.2003 23.337L20.4522 15.0851L0.404297 15.0851L0.404297 11.0996L20.4522 11.0996L12.2003 2.86109L14.9554 0.119385L27.9284 13.0923L14.9554 26.0653Z"
                                  fill="currentColor"
                                ></path>
                              </svg>
                            </div>
                          </div>
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="100%"
                            viewBox="0 0 429 174"
                            fill="none"
                          >
                            <path
                              d="M428.625 35.0943V136.589C428.625 152.326 428.625 167.249 428.625 173.088L1.03513e-06 173.082C-1.56688e-05 170.148 0.000175319 166.808 0.000175319 159.068V77.9695C0.000175319 70.9826 5.03458 65.0132 11.904 63.8674L388.605 1.00885C409.565 -2.47661 428.625 13.7568 428.625 35.0862"
                              fill="currentColor"
                                ></path>
                          </svg>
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
      <style>{`
        .section_projects .sw-item:nth-child(1) .sw-card,
        .section_projects .sw-item:nth-child(1) .sw-card_content {
          background: #39b54a;
        }
        .section_projects .sw-item:nth-child(1) .sw-card_shape {
          color: #39b54a;
        }
        .section_projects .sw-item:nth-child(1) .label {
          background: #3DBA6F;
        }
        @media screen and (max-width: 479px) {
          .section_projects .sw-item:nth-child(1) .sw-card {
            transform: rotate(-1deg);
          }
        }
      `}</style>
    </section>
  )
}
