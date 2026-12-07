// "Next step" block at the end of every ingredient and product page: ask
// IndexPro with the page carried over, cite the page, and ask to hear when
// limits change.
//
// Editorial firewall (Karen, 7 Dec 2026): public heavymetalindex.com pages never
// link to or name HMTc, VLE or TECRID, and never read as a certification or
// commercial funnel. Those calls to action live only inside IndexPro, the
// signed-in app. Do not add them back here.
//
// The limit-change signup uses a prefilled email for now: no list service is
// wired up, and nothing is stored or sent automatically. Sending alerts by
// email later needs a mail service (Resend is the planned one).
import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import style from "./styles/nextStep.scss"
import { askHref, isNextStepPage, notifyHref, pageUrl, plainTitle } from "./nextStepLinks"

export default (() => {
  const NextStep: QuartzComponent = ({ fileData }: QuartzComponentProps) => {
    const slug = String(fileData.slug ?? "")
    const fm = fileData.frontmatter as Record<string, unknown> | undefined
    if (!isNextStepPage(slug, fm)) return null
    const name = plainTitle(String(fm?.title ?? slug.split("/").pop() ?? ""))
    const url = pageUrl(slug)
    const kind = slug.startsWith("products/") ? "category" : "food"
    return (
      <section class="hmi-next-step" aria-labelledby="hmi-next-step-label" data-hmi-next-step>
        <h2 class="hmi-next-step-label" id="hmi-next-step-label">
          Next step
        </h2>
        <ul class="hmi-next-step-list">
          <li>
            <a href={askHref(name, url)} class="hmi-next-step-action">
              <strong>Ask IndexPro</strong>
              <span>Sign in and your question about this page is ready to send.</span>
            </a>
          </li>
          <li>
            <a href="#cite-this-page" class="hmi-next-step-action">
              <strong>Cite this page</strong>
              <span>Copy the citation for this page, with its canonical address and the evidence packet.</span>
            </a>
          </li>
          <li>
            <a href={notifyHref(name, url)} class="hmi-next-step-action">
              <strong>Notify me when limits change for this {kind}</strong>
              <span>Opens a short email to us asking to be told when a limit that applies here changes.</span>
            </a>
          </li>
        </ul>
      </section>
    )
  }
  NextStep.css = style
  return NextStep
}) satisfies QuartzComponentConstructor
