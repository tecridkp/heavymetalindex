import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import style from "./styles/footer.scss"

const instituteLogo = {
  src: "/static/ics-logo-transparent.png",
  width: 2170,
  height: 725,
  loading: "lazy",
} as const

// Official HMI profile pages, verified 2026-12-06. Facebook page id
// 61594239351063 (og:title "Heavy Metal Index", published by ICS).
// LinkedIn company heavy-metal-index (website heavymetalindex.com).
// No official HMI or ICS X account exists yet, so X is omitted.
const officialProfiles = [
  {
    name: "Facebook",
    href: "https://www.facebook.com/people/Heavy-Metal-Index/61594239351063/",
    icon: (
      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M22 12.07C22 6.5 17.52 2 12 2S2 6.5 2 12.07C2 17.1 5.66 21.24 10.44 22v-7.03H7.9v-2.9h2.54V9.84c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.44 2.9h-2.34V22C18.34 21.24 22 17.1 22 12.07z" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/heavy-metal-index",
    icon: (
      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.13 1.45-2.13 2.94v5.67H9.37V9h3.41v1.56h.05c.47-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22 2H2C.9 2 0 2.9 0 4v16c0 1.1.9 2 2 2h20c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z" />
      </svg>
    ),
  },
]

// Columns and labels from "Heavy Metal Index v3.dc.html" footerCols (line 2389).
// Surfaces with no published page are omitted. The change log is internal
// and is not linked. "Structured exports" is the licensing page.
//
// Two corrections to the artifact, both per the settled naming rule: v3's
// "Institute of Contamination Standards" is the wrong form, and its bottom bar
// puts copyright on the Institute where the corporation holds it.
const footerSections = [
  {
    title: "Explore",
    links: [
      ["Products", "/products"],
      ["Ingredients", "/ingredients"],
      ["Metals", "/metals"],
      ["Regulations", "/regulations"],
      ["Sources", "/sources"],
      ["Synthesis findings", "/synthesis"],
      ["Publications", "/publications"],
    ],
  },
  {
    title: "Evidence",
    links: [
      ["Trust center", "/trust"],
      ["Coverage (PRISMA)", "/coverage"],
      ["Audit dashboard", "/audits"],
      ["Data and downloads", "/data"],
      ["Methodology", "/methodology"],
      ["Editorial standards", "/editorial-standards"],
    ],
  },
  {
    title: "Professional",
    links: [
      ["Structured exports", "/licensing"],
      ["Licensing and reuse", "/licensing"],
      ["Contact", "/contact"],
    ],
  },
  {
    title: "Institute",
    links: [
      ["About", "/about"],
      ["Authors", "/authors"],
      ["Editorial standards", "/editorial-standards"],
      ["Errata and revisions", "/errata"],
      ["Heavy Metal Tested", "https://heavymetalcertified.com"],
      ["Privacy notice", "/privacy"],
      ["Terms", "/terms"],
    ],
  },
]

export default (() => {
  const Footer: QuartzComponent = ({ displayClass, fileData }: QuartzComponentProps) => {
    const year = new Date().getFullYear()
    const isHome = fileData.slug === "index"
    return (
      <footer id="site-footer" class={`site-footer ${displayClass ?? ""}`}>
        <div class="site-footer-inner">
          <section class="site-footer-brand" aria-label="Heavy Metal Index">
            <a class="site-footer-logo" href="/">
              Heavy Metal Index
            </a>
            <p>
              Public evidence index for heavy metals in foods, ingredients, regulations, and
              source literature.
            </p>
            <a class="site-footer-ask" href="/ask">
              Ask the Index
            </a>
          </section>
          <nav class="site-footer-nav" aria-label="Footer">
            {footerSections.map((section) => (
              <section class="site-footer-column">
                <h2>{section.title}</h2>
                <ul>
                  {section.links.map(([text, link]) => {
                    const isExternal = /^https?:\/\//.test(link)
                    return (
                      <li>
                        <a
                          href={link}
                          {...(isExternal
                            ? {
                                target: "_blank",
                                rel: "noopener noreferrer",
                                class: "site-footer-external",
                              }
                            : {})}
                        >
                          {text}
                          {isExternal && (
                            <svg
                              class="site-footer-external-icon"
                              aria-hidden="true"
                              width="12"
                              height="12"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              stroke-width="2"
                              stroke-linecap="round"
                              stroke-linejoin="round"
                            >
                              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                              <polyline points="15 3 21 3 21 9"></polyline>
                              <line x1="10" y1="14" x2="21" y2="3"></line>
                            </svg>
                          )}
                          {isExternal && <span class="sr-only"> (opens in a new tab)</span>}
                        </a>
                      </li>
                    )
                  })}
                </ul>
              </section>
            ))}
          </nav>
        </div>
        <div class={isHome ? "site-footer-bottom site-footer-bottom-home" : "site-footer-bottom"}>
          {isHome ? (
            <div class="site-footer-credit">
              <p>Operated by</p>
              <a class="site-footer-institute" href="https://contaminantstandards.com/">
                <img class="site-footer-institute-mark" {...instituteLogo} alt="" />
                <img
                  class="site-footer-institute-wordmark"
                  {...instituteLogo}
                  alt="Institute of Contaminant Standards"
                />
              </a>
              <p>© {year} Paleo Certified, Inc.</p>
            </div>
          ) : (
            <>
              <p class="site-footer-operator">Operated by the Institute of Contaminant Standards.</p>
              <p>© {year} Institute of Contaminant Standards (ICS). Heavy Metal Index is a public reference project.</p>
            </>
          )}
          <nav class="site-footer-social" aria-label="Heavy Metal Index on social media">
            {officialProfiles.map((profile) => (
              <a
                href={profile.href}
                aria-label={`Heavy Metal Index on ${profile.name}`}
                rel="me noopener"
                target="_blank"
              >
                {profile.icon}
                <span class="sr-only"> (opens in a new tab)</span>
              </a>
            ))}
          </nav>
          <p class={isHome ? "site-footer-reference" : undefined}>
            Reference only. Not medical, legal, regulatory, or product-certification advice.
          </p>
        </div>
      </footer>
    )
  }

  Footer.css = style
  return Footer
}) satisfies QuartzComponentConstructor
