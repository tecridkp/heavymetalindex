// "Next step" block at the end of every ingredient and product page: test a
// lot (TECRID), see certified lots (Heavy Metal Tested and Certified, VLE),
// ask IndexPro with the page carried over, and ask to hear when limits change.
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
            <a href="https://tecrid.com" class="hmi-next-step-action">
              <strong>Test a lot</strong>
              <span>Have a verified lab test a production lot and record the result as a TECRID that buyers can check.</span>
            </a>
          </li>
          <li>
            <a href="https://heavymetalcertified.com" class="hmi-next-step-action">
              <strong>See certified lots</strong>
              <span>Lots certified under Heavy Metal Tested and Certified. Buyers can reserve them on VLE.</span>
            </a>
            <a href="https://vle.exchange" class="hmi-next-step-secondary">
              Open VLE
            </a>
          </li>
          <li>
            <a href={askHref(name, url)} class="hmi-next-step-action">
              <strong>Ask IndexPro</strong>
              <span>Sign in and your question about this page is ready to send.</span>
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
