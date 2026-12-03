import { QuartzComponent, QuartzComponentConstructor } from "./types"

const AskIndex: QuartzComponent = () => (
  <div class="ask-index" hidden>
    <button type="button" class="ask-index-button" aria-controls="ask-index-panel" aria-expanded="false">
      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">
        <path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z" />
        <path d="M8 9h8M8 13h5" />
      </svg>
      <span>Ask the Index</span>
    </button>
    <section id="ask-index-panel" class="ask-index-panel hmi-ask-surface" aria-labelledby="ask-index-title" hidden>
      <div class="ask-index-header">
        <h2 id="ask-index-title">Ask the Index</h2>
        <button type="button" class="ask-index-close" aria-label="Close Ask the Index">
          <span aria-hidden="true">×</span>
        </button>
      </div>
      <div class="ask-index-feed">
        <div class="hmi-ask-conversation"></div>
        <div class="ask-index-intro">
          <p>Get a cited report on heavy metals in foods, products, or regulations.</p>
          <button type="button" data-hmi-ask-example="What does the literature say about cadmium in cocoa?">
            What does the literature say about cadmium in cocoa?
          </button>
          <a class="ask-index-full-page" href="/ask">Open full page</a>
        </div>
      </div>
      <form class="hmi-ask-form ask-index-form" autocomplete="off">
        <textarea name="q" rows={2} maxlength={800} required enterkeyhint="send"
          placeholder="Ask a question…" aria-label="Your question about heavy metals" />
        <button class="hmi-ask-submit" type="submit">Ask</button>
      </form>
    </section>
  </div>
)

export default (() => AskIndex) satisfies QuartzComponentConstructor
