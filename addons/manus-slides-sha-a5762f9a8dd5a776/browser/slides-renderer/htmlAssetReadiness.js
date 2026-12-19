// Keep this function self-contained: the CDP fallback executes the same code in-page.
// Never fetch or assign a remote URL to a probe: signed/proxied assets may be one-use.
// capture is the final clip in document CSS pixels, not necessarily the viewport.
export async function waitForHtmlAssetReadiness(doc, view, timeoutMs = 5000, capture) {
  const budget = Math.max(1, Math.min(5000, Number(timeoutMs) || 5000))
  const deadline = Date.now() + budget
  const elements = []
  const visit = (root) => {
    for (const element of root.querySelectorAll('*')) {
      elements.push(element)
      if (element.shadowRoot) visit(element.shadowRoot)
    }
  }
  visit(doc)
  const visible = (element) => {
    const rect = element.getBoundingClientRect()
    if (rect.width <= 0 || rect.height <= 0) return false
    if (capture) {
      const left = rect.left + (view.scrollX || 0)
      const top = rect.top + (view.scrollY || 0)
      const x = capture.x || 0
      const y = capture.y || 0
      if (left >= x + capture.width || left + rect.width <= x ||
          top >= y + capture.height || top + rect.height <= y) return false
    }
    for (let current = element; current; current = current.parentElement || current.getRootNode?.().host) {
      const style = view.getComputedStyle(current)
      if (style.display === 'none' || style.visibility === 'hidden' || style.visibility === 'collapse' || style.opacity === '0') return false
    }
    return true
  }
  const images = elements.filter((element) => element.tagName === 'IMG')
  const tasks = new Map()
  const failures = []
  const fail = (reason, retryable) => failures.push({ reason, retryable })
  const statusOf = (url) => {
    const entries = view.performance?.getEntriesByName(url) || []
    return Number(entries[entries.length - 1]?.responseStatus) || 0
  }
  const imageTask = (image) => {
    if (tasks.has(image)) return tasks.get(image)
    const task = new Promise((resolve) => {
      let settled = false
      let timer
      const finish = (reason, retryable = true) => {
        if (settled) return
        settled = true
        clearTimeout(timer)
        image.removeEventListener('load', loaded)
        image.removeEventListener('error', broken)
        if (reason) fail(reason, retryable)
        resolve()
      }
      const source = image.currentSrc || image.src
      const broken = () => {
        if ((image.currentSrc || image.src) !== source) return finish('image_source_changed')
        const status = statusOf(source)
        // Missing/invalid inline bytes and explicit 404/410 are permanent for this
        // document. Auth, network, unknown errors and source changes can be retried.
        finish('image_load_failed', !(source?.startsWith('data:') || status === 404 || status === 410))
      }
      const loaded = async () => {
        if (settled) return
        if (!image.naturalWidth || !image.naturalHeight) return broken()
        try {
          if (typeof image.decode !== 'function') return finish('image_decode_unavailable')
          await image.decode()
          if ((image.currentSrc || image.src) !== source) return finish('image_source_changed')
          if (!image.naturalWidth || !image.naturalHeight) return broken()
          finish()
        } catch (error) {
          finish('image_decode_failed', error?.name !== 'EncodingError' || (image.currentSrc || image.src) !== source)
        }
      }
      timer = setTimeout(() => finish('image_timeout'), Math.max(0, deadline - Date.now()))
      if (!source) return finish('image_source_missing', false)
      image.addEventListener('load', loaded, { once: true })
      image.addEventListener('error', broken, { once: true })
      if (image.complete) void loaded()
    })
    tasks.set(image, task)
    return task
  }
  for (const image of images) if (visible(image)) imageTask(image)
  const backgrounds = new Set()
  for (const element of elements) {
    if (!visible(element)) continue
    for (const pseudo of [null, '::before', '::after']) {
      const style = view.getComputedStyle(element, pseudo)
      if (pseudo && (!style.content || style.content === 'none' || style.content === 'normal')) continue
      if (style.display === 'none' || style.visibility === 'hidden' || style.opacity === '0') continue
      const value = style.backgroundImage || 'none'
      // Selection is browser-dependent: a failed, unused image-set candidate is not a failed slide.
      if (/(?:image-set|cross-fade|paint)\(/.test(value)) continue
      // Computed CSS serializes URLs as quoted url(...). Gradients need no asset.
      for (const match of value.matchAll(/url\(\s*(?:"((?:\\.|[^"\\])*)"|'((?:\\.|[^'\\])*)'|([^)]*))\s*\)/g)) {
        backgrounds.add((match[1] ?? match[2] ?? match[3]).trim())
      }
    }
  }
  for (const url of backgrounds) {
    const existing = images.find((image) => (image.currentSrc || image.src) === url)
    if (existing) {
      imageTask(existing)
    } else if (url.startsWith('data:')) {
      // Inline bytes are safe to decode locally; this does not download a URL.
      const image = new view.Image()
      image.src = url
      imageTask(image)
    } else {
      const status = statusOf(url)
      // Native DOM exposes neither decode nor naturalWidth for CSS. Only reject a known
      // failure. Unknown timing is not proof of success or a reason to retry forever.
      if (status >= 400) fail('background_load_failed', status !== 404 && status !== 410)
    }
  }
  await Promise.all(tasks.values())
  if (failures.length) {
    const permanent = failures.some((failure) => !failure.retryable)
    const reasons = [...new Set(failures.map((failure) => failure.reason))].sort().join(',')
    // No asset URL, DOM content, browser exception or signature crosses this boundary.
    throw new Error(`slides_html_assets_${permanent ? 'permanent' : 'temporary'}:${reasons};count=${failures.length}`)
  }
}
