import {
  type AskCitation, askIndexUrl, attributionHtml, attributionText, buildReport,
  citationsFromSelectionFragment, escapeHTML, renderReport, reportText,
  selectionCopyText,
} from "./ask-report"
import { bridgeHtml, followUps, isBrandIntent } from "./ask-bridge"

type AskReply = { answer: string; citations: AskCitation[]; mode?: string; limits?: string }
type StreamChunk = {
  citations?: AskCitation[]
  choices?: Array<{ delta?: { content?: string }; finish_reason?: string | null }>
  error?: unknown
}

async function requestReport(
  endpoint: string,
  question: string,
  signal: AbortSignal,
  onProgress: (answer: string, citations: AskCitation[]) => void,
): Promise<AskReply> {
  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "text/event-stream, application/json" },
    body: JSON.stringify({ q: question, pageSlug: document.body.dataset.slug || "", format: "report" }),
    signal,
  })
  if (!response.ok) {
    const data = await response.json().catch(() => ({}))
    throw new Error(typeof data.error === "string" ? data.error : `Request failed (${response.status}).`)
  }
  const type = response.headers.get("content-type") || ""
  if (type.includes("application/json")) return response.json()
  if (!response.body || !type.includes("text/event-stream")) {
    throw new Error("The Index returned an unexpected response. Try again.")
  }

  const reader = response.body.getReader()
  const decoder = new TextDecoder()
  let buffer = ""
  let answer = ""
  let citations: AskCitation[] = []
  let complete = false
  let interrupted = false

  const readEvents = () => {
    let boundary: RegExpMatchArray | null
    const previousLength = answer.length
    while ((boundary = buffer.match(/\r?\n\r?\n/))) {
      const lines = buffer.slice(0, boundary.index).split(/\r?\n/)
      buffer = buffer.slice(boundary.index! + boundary[0].length)
      const event = lines.find((line) => line.startsWith("event:"))?.slice(6).trim()
      const data = lines.filter((line) => line.startsWith("data:"))
        .map((line) => line.slice(5).trimStart()).join("\n")
      if (!data) continue
      if (event === "error") throw new Error("The answer service was interrupted. Try again.")
      if (data === "[DONE]") {
        complete = true
        continue
      }

      const chunk = JSON.parse(data) as StreamChunk
      if (chunk.error) throw new Error("The answer service was interrupted. Try again.")
      if (event === "meta" && Array.isArray(chunk.citations)) citations = chunk.citations
      const choice = chunk.choices?.[0]
      if (choice?.delta?.content) {
        answer += choice.delta.content
      }
      if (choice?.finish_reason === "stop") complete = true
      else if (choice?.finish_reason) interrupted = true
    }
    if (answer.length > previousLength) onProgress(answer, citations)
  }

  try {
    while (true) {
      const { done, value } = await reader.read()
      if (done) break
      buffer += decoder.decode(value, { stream: true })
      readEvents()
    }
    buffer += decoder.decode() + "\n\n"
    readEvents()
  } finally {
    await reader.cancel().catch(() => {})
  }
  if (!answer.trim() || !complete || interrupted) {
    throw new Error("The report was incomplete. Try again.")
  }
  return { answer, citations, mode: "model" }
}

function appendMessage(container: HTMLElement, role: "user" | "assistant", text = "") {
  const message = document.createElement("article")
  message.className = `hmi-ask-message hmi-ask-message-${role}`
  const label = document.createElement("div")
  label.className = "hmi-ask-message-role"
  label.textContent = role === "user" ? "You" : "Heavy Metal Index"
  const body = document.createElement("div")
  body.className = "hmi-ask-message-body"
  body.textContent = text
  message.append(label, body)
  container.append(message)
  return body
}

async function copyReport(html: string, plain: string) {
  try {
    await navigator.clipboard.write([new ClipboardItem({
      "text/html": new Blob([html], { type: "text/html" }),
      "text/plain": new Blob([plain], { type: "text/plain" }),
    })])
    return "Report copied with credit link."
  } catch {
    // Older browsers may support formatted clipboard data via the copy event.
    let copied = false
    const copy = (event: ClipboardEvent) => {
      if (!event.clipboardData) return
      event.clipboardData.setData("text/html", html)
      event.clipboardData.setData("text/plain", plain)
      event.preventDefault()
      copied = true
    }
    document.addEventListener("copy", copy)
    try {
      document.execCommand("copy")
    } catch {
      // The plain-text path below also keeps the attribution URL.
    } finally {
      document.removeEventListener("copy", copy)
    }
    if (copied) return "Report copied with credit link."
    await navigator.clipboard.writeText(plain)
    return "Report copied as plain text with the credit URL."
  }
}

function downloadReport(title: string, html: string) {
  const documentHtml = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${escapeHTML(title)}</title></head><body><main><article>${html}</article></main></body></html>`
  const url = URL.createObjectURL(new Blob([documentHtml], { type: "text/html" }))
  const link = document.createElement("a")
  link.href = url
  link.download = `${title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 80) || "hmi-report"}.html`
  link.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

function addReportActions(
  body: HTMLElement,
  report: ReturnType<typeof buildReport>,
  prefix: string,
  signal: AbortSignal,
) {
  const html = renderReport(report)
  const plain = reportText(report)
  const toolbar = document.createElement("div")
  toolbar.className = "hmi-ask-report-actions"
  toolbar.innerHTML = '<button type="button">Copy report</button><button type="button">Download HTML</button><span role="status"></span>'
  const [copy, download] = toolbar.querySelectorAll("button")
  const feedback = toolbar.querySelector("span")!
  copy.addEventListener("click", async () => {
    try {
      feedback.textContent = await copyReport(html, plain)
    } catch {
      feedback.textContent = "Clipboard unavailable. Download the HTML report instead."
    }
  })
  download.addEventListener("click", () => downloadReport(report.title, html))
  body.after(toolbar)

  // Keep the credit and absolute citation links when readers select report prose directly.
  document.addEventListener("copy", (event) => {
    const selection = document.getSelection()
    if (!event.clipboardData || !selection?.rangeCount || selection.isCollapsed) return
    const range = selection.getRangeAt(0)
    if (!body.contains(range.startContainer) || !body.contains(range.endContainer)) return
    const fragment = document.createElement("div")
    fragment.append(range.cloneContents())
    fragment.querySelector(".hmi-ask-report-credit")?.remove()
    fragment.querySelectorAll<HTMLAnchorElement>(".hmi-ask-cite").forEach((link) => {
      const number = Number(link.getAttribute("href")?.slice(prefix.length + 2))
      const reference = report.references[number - 1]
      if (reference) link.href = reference.url
    })
    const text = selectionCopyText(
      selection.toString(),
      citationsFromSelectionFragment(fragment, report, prefix),
    )
    event.clipboardData.setData("text/html", fragment.innerHTML + attributionHtml)
    event.clipboardData.setData("text/plain", text)
    event.preventDefault()
  }, { signal })
}

let reportSequence = 0

function setupAskSurface(root: HTMLElement, signal: AbortSignal) {
  const form = root.querySelector<HTMLFormElement>(".hmi-ask-form")!
  const input = form.querySelector("textarea")!
  const submit = form.querySelector<HTMLButtonElement>(".hmi-ask-submit")!
  const conversation = root.querySelector<HTMLElement>(".hmi-ask-conversation")!
  const feed = root.querySelector<HTMLElement>(".ask-index-feed")
  let inFlight = false
  const asked: string[] = []

  // After each answer: the IndexPro bridge (a card only for brand questions) and 2 or 3 follow-up chips.
  function addBridge(body: HTMLElement, question: string, result: AskReply, report: ReturnType<typeof buildReport>) {
    const brand = isBrandIntent(question)
    const after = document.createElement("div")
    after.className = "hmi-ask-after"
    after.innerHTML = bridgeHtml(question, brand, escapeHTML)
    const chips = result.mode === "no_evidence_loaded" ? [] : followUps({
      question, asked, brand,
      citations: (result.citations || []).filter((c) => report.references.some((r) => r.title === c.title)),
    })
    if (chips.length) {
      const row = document.createElement("div")
      row.className = "hmi-ask-chips"
      row.setAttribute("role", "group")
      row.setAttribute("aria-label", "Follow-up questions")
      for (const text of chips) {
        const chip = document.createElement("button")
        chip.type = "button"
        chip.textContent = text
        chip.addEventListener("click", () => {
          if (inFlight) return
          input.value = text
          form.requestSubmit()
        }, { signal })
        row.append(chip)
      }
      after.append(row)
    }
    body.after(after)
  }

  for (const example of root.querySelectorAll<HTMLButtonElement>("[data-hmi-ask-example]")) {
    example.addEventListener("click", () => {
      input.value = example.dataset.hmiAskExample || ""
      input.focus()
    }, { signal })
  }
  input.addEventListener("keydown", (event) => {
    // Enter sends the question; Shift+Enter keeps a newline. Ignore Enter
    // while an IME is composing so it still confirms the candidate text.
    if (event.key === "Enter" && !event.shiftKey && !event.isComposing) {
      event.preventDefault()
      if (!inFlight && input.value.trim()) form.requestSubmit()
    }
  }, { signal })

  async function answerQuestion(question: string, body: HTMLElement) {
    if (inFlight) return
    inFlight = true
    submit.disabled = true
    body.replaceChildren()
    const progress = document.createElement("p")
    progress.setAttribute("role", "status")
    progress.textContent = "Searching the Index…"
    body.append(progress)

    const preview = document.createElement("div")
    preview.setAttribute("aria-hidden", "true")
    body.append(preview)
    let frame = 0
    const controller = new AbortController()
    const abort = () => controller.abort()
    signal.addEventListener("abort", abort, { once: true })
    const timer = setTimeout(abort, 60_000)
    try {
      const result = await requestReport(root.dataset.askEndpoint || "/api/ask", question, controller.signal, (answer, citations) => {
        if (progress.textContent !== "Writing your report…") progress.textContent = "Writing your report…"
        cancelAnimationFrame(frame)
        frame = requestAnimationFrame(() => { preview.innerHTML = renderReport(buildReport(answer, citations), { draft: true }) })
      })
      if (signal.aborted) return
      if (!result.answer?.trim()) throw new Error("The Index returned an empty answer. Try again.")
      const fallbackTitle = result.mode === "no_evidence_loaded" ? "No matching evidence"
        : result.mode === "retrieval_only" ? "Relevant Index pages" : "Evidence report"
      const report = buildReport(result.answer, result.citations || [], fallbackTitle)
      const prefix = `hmi-ask-reference-${++reportSequence}`
      body.innerHTML = renderReport(report, { referencePrefix: prefix, limits: result.limits })
      addBridge(body, question, result, report)
      if (result.mode === "model" && report.references.length && !report.hasUnknownCitation) {
        addReportActions(body, report, prefix, signal)
      }
      progress.className = "hmi-ask-sr-only"
      body.append(progress)
      progress.textContent = result.mode === "model" ? "Report ready." : fallbackTitle
    } catch (error) {
      if (signal.aborted) return
      preview.remove()
      progress.textContent = controller.signal.aborted ? "The request timed out. Try again."
        : error instanceof Error ? error.message : "The Index could not connect. Try again."
      const retry = document.createElement("button")
      retry.type = "button"
      retry.className = "hmi-ask-retry"
      retry.textContent = "Retry"
      retry.addEventListener("click", () => {
        if (inFlight) return
        void answerQuestion(question, body)
        input.focus({ preventScroll: true })
      })
      body.append(retry)
    } finally {
      cancelAnimationFrame(frame)
      clearTimeout(timer)
      signal.removeEventListener("abort", abort)
      inFlight = false
      if (!signal.aborted) submit.disabled = false
    }
  }

  conversation.addEventListener("click", (event) => {
    const link = (event.target as Element).closest<HTMLAnchorElement>(".hmi-ask-cite")
    const fragment = link?.getAttribute("href")
    if (!fragment?.startsWith("#")) return
    const reference = document.getElementById(fragment.slice(1))
    if (reference) {
      event.preventDefault()
      event.stopPropagation()
      reference.focus({ preventScroll: true })
      reference.scrollIntoView({ block: "nearest" })
    }
  }, { signal })
  form.addEventListener("submit", (event) => {
    event.preventDefault()
    const question = input.value.trim()
    if (!question || inFlight) return
    input.value = ""
    asked.push(question)
    conversation.querySelectorAll(".hmi-ask-chips").forEach((row) => row.remove())
    appendMessage(conversation, "user", question)
    const body = appendMessage(conversation, "assistant")
    void answerQuestion(question, body)
    if (feed) feed.scrollTop = feed.scrollHeight
    else body.scrollIntoView({ block: "nearest" })
  }, { signal })

  // Keep /ask?q=… and the existing explicit auto-submit deep link.
  if (!feed) {
    const params = new URLSearchParams(location.search)
    const question = params.get("q")
    if (question) {
      input.value = question.slice(0, input.maxLength)
      if (params.get("auto") === "1") {
        queueMicrotask(() => { if (!signal.aborted) form.requestSubmit() })
      }
    }
  }
}

function setupLauncher(launcher: HTMLElement, signal: AbortSignal) {
  const button = launcher.querySelector<HTMLButtonElement>(".ask-index-button")!
  const panel = launcher.querySelector<HTMLElement>(".ask-index-panel")!
  const close = launcher.querySelector<HTMLButtonElement>(".ask-index-close")!
  const input = panel.querySelector("textarea")!
  const example = document.querySelector<HTMLButtonElement>("[data-ask-index-question]")
  const viewport = window.visualViewport
  let returnFocus = button
  const adjustToKeyboard = () => {
    if (!viewport || viewport.scale !== 1) return
    const offset = Math.max(0, window.innerHeight - viewport.height - viewport.offsetTop)
    launcher.style.setProperty("--ask-index-keyboard", `${offset}px`)
  }
  const toggle = (open: boolean) => {
    panel.hidden = !open
    button.setAttribute("aria-expanded", String(open))
    adjustToKeyboard()
    const target = open ? (matchMedia("(pointer: coarse)").matches ? close : input) : returnFocus
    target.focus({ preventScroll: true })
  }

  viewport?.addEventListener("resize", adjustToKeyboard, { signal })
  viewport?.addEventListener("scroll", adjustToKeyboard, { signal })
  button.addEventListener("click", () => {
    returnFocus = button
    toggle(panel.hidden)
  }, { signal })
  example?.addEventListener("click", () => {
    const question = example.dataset.askIndexQuestion
    if (question && !input.value.trim()) input.value = question.slice(0, input.maxLength)
    returnFocus = example
    toggle(true)
  }, { signal })
  close.addEventListener("click", () => toggle(false), { signal })
  launcher.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !panel.hidden) {
      event.stopPropagation()
      toggle(false)
    }
  }, { signal })
  launcher.hidden = false
}

let page: AbortController | undefined
function setupAskIndex() {
  if (page) return
  page = new AbortController()
  const { signal } = page
  const launcher = document.querySelector<HTMLElement>(".ask-index")
  for (const root of document.querySelectorAll<HTMLElement>(".hmi-ask-surface")) setupAskSurface(root, signal)
  if (launcher) setupLauncher(launcher, signal)
}

document.addEventListener("prenav", () => {
  page?.abort()
  page = undefined
})
document.addEventListener("nav", setupAskIndex)
queueMicrotask(setupAskIndex)
