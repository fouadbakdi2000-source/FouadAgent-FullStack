const maxCaptureHeight = 12000
// 文字行越过画布左右边缘超过该容差即判为被裁（亚像素/字形侧边距不算）。
const clippedTextTolerance = 6

// 只读取页面几何信息；消息、iframe 和截图生命周期由 worker 负责。
export function measureSlideDocument(frameDocument, frameWindow, payload, deck) {
  const root = frameDocument.querySelector('.slide-container') || frameDocument.body
  const rootRect = root.getBoundingClientRect()
  let bottom = Math.max(rootRect.height, root.scrollHeight || 0)
  // 底部溢出只看元素底边；左右被裁要看文字逐行的实际宽度（长单词会伸出自己的块元素），
  // 只回报给 agent，不进按高度的自动修复。与 mcp/screenshot.ts 本地 CDP 路径同逻辑。
  const clippedText = []
  const range = frameDocument.createRange()
  for (const element of root.querySelectorAll('*')) {
    const style = frameWindow.getComputedStyle(element)
    if (style.display === 'none' || style.visibility === 'hidden') continue
    const rect = element.getBoundingClientRect()
    bottom = Math.max(bottom, rect.bottom - rootRect.top)
    for (const node of element.childNodes) {
      if (clippedText.length >= 3) break
      const text = node.nodeType === 3 ? node.textContent.replace(/\s+/g, ' ').trim() : ''
      if (!text) continue
      range.selectNodeContents(node)
      for (const line of range.getClientRects()) {
        const left = line.left - rootRect.left
        if (line.width < 2 || (left >= -clippedTextTolerance && left + line.width <= payload.width + clippedTextTolerance)) continue
        clippedText.push(text.slice(0, 40))
        break
      }
    }
  }
  let layoutIssues
  try {
    layoutIssues = collectSlideLayoutIssues(frameDocument, frameWindow, root, range)
  } catch {
    layoutIssues = ['Local layout not verified. Review text regions and adjacent objects.']
  }
  const documentHeight = Math.max(deck?.designHeight || payload.height, Math.ceil(bottom))
  const documentWidth = Math.max(
    deck?.designWidth || payload.width,
    Math.ceil(frameDocument.documentElement.scrollWidth || payload.width),
  )
  const captureHeight = payload.fullPage ? Math.min(documentHeight, maxCaptureHeight) : payload.height
  return {
    viewport: { width: payload.width, height: payload.height },
    document: { width: documentWidth, height: documentHeight },
    capture: { width: documentWidth, height: captureHeight },
    truncated: Boolean(payload.fullPage && documentHeight > maxCaptureHeight),
    deck,
    height: Math.max(0, Math.ceil(bottom)),
    overflow: Math.max(0, Math.ceil(bottom) - payload.height),
    clippedText,
    ...(layoutIssues?.length ? { layoutIssues } : {}),
  }
}

// 自包含，CDP 可直接序列化执行；只给局部建议，不参与整页 overflow 判定。
export function collectSlideLayoutIssues(doc, win, suppliedRoot, suppliedRange) {
  const root = suppliedRoot || doc.querySelector('.slide-container') || doc.body
  const range = suppliedRange || doc.createRange()
  const issues = []
  const lines = []
  const elements = Array.from(root.querySelectorAll('*')).slice(0, 400)
  const label = element => {
    const tag = String(element.tagName || 'element').toLowerCase()
    // 不采集 id、URL 或完整文本；DOM 顺序可帮助定位对象。
    return `${tag}[${elements.indexOf(element) + 1}]`
  }
  const add = message => {
    if (issues.length < 6 && !issues.includes(message)) issues.push(message)
  }
  const contains = (a, b) => a === b || Boolean(a.contains?.(b))
  const opaque = style => {
    const color = style.backgroundColor || ''
    if (!color || color === 'transparent') return false
    const alpha = color.match(/rgba\([^,]+,[^,]+,[^,]+,\s*([\d.]+)\)/)
    return (!alpha || Number(alpha[1]) >= 0.85) && Number(style.opacity || 1) >= 0.85
  }
  const region = element => {
    for (let parent = element; parent && parent !== root; parent = parent.parentElement) {
      if (/absolute|fixed/.test(win.getComputedStyle(parent).position || '')) return parent
    }
    return element
  }
  const visible = element => {
    for (let parent = element; parent; parent = parent.parentElement) {
      const style = win.getComputedStyle(parent)
      if (style.display === 'none' || style.visibility === 'hidden' || Number(style.opacity || 1) === 0) return false
      if (parent === root) break
    }
    return true
  }
  const foreground = elements.filter(el => {
    const style = win.getComputedStyle(el)
    return visible(el) && (String(el.tagName).toLowerCase() === 'img' || opaque(style))
  }).slice(0, 80)
  for (const element of elements) {
    if (lines.length >= 240) break
    if (!visible(element)) continue
    if (element.closest?.('[aria-hidden="true"]')) continue
    const style = win.getComputedStyle(element)
    const inline = style.display === 'inline' && (!style.position || style.position === 'static')
    for (const node of element.childNodes) {
      if (node.nodeType !== 3 || !node.textContent?.slice(0, 80).trim()) continue
      range.selectNodeContents(node)
      for (const rect of range.getClientRects()) {
        if (lines.length >= 240) break
        if (!(rect.width > 12 && rect.height > 6)) continue
        lines.push({ element, rect, inline })
        let parent = element
        for (let depth = 0; parent && parent !== root && depth < 4; depth++, parent = parent.parentElement) {
          const box = parent.getBoundingClientRect()
          const ps = win.getComputedStyle(parent)
          // 单纯相交/字形侧边距不足以证明容量不够。
          const constrained = parent.scrollHeight > parent.clientHeight + 6 || parent.scrollWidth > parent.clientWidth + 6 || /hidden|clip/.test(`${ps.overflowX} ${ps.overflowY}`)
          // Range rectangles can include font ascenders/descenders far beyond
          // the CSS line box (notably CJK display faces). On visible overflow
          // require intrusion beyond that leading, not just extra scrollHeight.
          const leading = Number.parseFloat(win.getComputedStyle(element).lineHeight)
          const tolerance = /hidden|clip/.test(ps.overflowY) ? 6 : Math.max(6, (rect.height - (leading || rect.height)) / 2 + 6)
          if (constrained && box.width > 12 && box.height > 6 && (rect.top < box.top - tolerance || rect.bottom > box.bottom + tolerance || rect.left < box.left - 6 || rect.right > box.right + 6)) {
            add(`Local overflow: a line in ${label(element)} extends beyond ${label(parent)}. Check wrapping and redistribute space.`)
            break
          }
        }
      }
    }
  }
  for (let i = 0; i < lines.length && issues.length < 6; i++) {
    const a = lines[i]
    for (let j = i + 1; j < lines.length && issues.length < 6; j++) {
      const b = lines[j]
      if (contains(a.element, b.element) || contains(b.element, a.element)) continue
      // 同父不等于同一行内排版：独立定位或块级的标题、副标题也会相互侵入。
      if (a.inline && b.inline && a.element.parentElement === b.element.parentElement) continue
      const x = Math.min(a.rect.right, b.rect.right) - Math.max(a.rect.left, b.rect.left)
      const y = Math.min(a.rect.bottom, b.rect.bottom) - Math.max(a.rect.top, b.rect.top)
      const h = Math.min(a.rect.height, b.rect.height)
      // 同基线的行内样式、轻微行框相交不报；需来自错开的独立区域。
      if (x <= 12 || y <= Math.max(6, h * 0.35)) continue
      const ar = a.element.getBoundingClientRect()
      const br = b.element.getBoundingClientRect()
      if (Math.abs(ar.top - br.top) > h * 0.7) {
        add(`Line overlap: ${label(a.element)} and ${label(b.element)}. Check the actual last line before positioning the next group.`)
      }
    }
    if (typeof doc.elementsFromPoint !== 'function') continue
    const hits = [0.2, 0.5, 0.8].map(fraction => doc.elementsFromPoint(a.rect.left + a.rect.width * fraction, a.rect.top + a.rect.height / 2))
    // 小面积的行首/行尾遮挡可能避开均匀采样；在候选相交区域内再采两点。
    let sampled = 0
    for (const el of foreground) {
      if (sampled >= 4 || contains(el, a.element) || contains(a.element, el)) continue
      const box = el.getBoundingClientRect()
      const left = Math.max(box.left, a.rect.left)
      const right = Math.min(box.right, a.rect.right)
      const top = Math.max(box.top, a.rect.top)
      const bottom = Math.min(box.bottom, a.rect.bottom)
      if (right - left <= 12 || bottom - top <= Math.max(6, a.rect.height * 0.35)) continue
      sampled++
      for (const fraction of [0.25, 0.75]) hits.push(doc.elementsFromPoint(left + (right - left) * fraction, (top + bottom) / 2))
    }
    const blockers = hits.map(stack => {
      const textIndex = stack.findIndex(el => contains(a.element, el))
      if (textIndex < 0) return undefined
      return stack.slice(0, textIndex).find(el => !contains(el, a.element) && !contains(a.element, el) && (String(el.tagName).toLowerCase() === 'img' || opaque(win.getComputedStyle(el))))
    })
    // 至少两个行内采样点被同一前景对象命中，不把背景图片/正常文字 overlay 判错。
    const blocker = blockers.find(el => el && blockers.filter(other => other === el).length >= 2)
    if (!blocker) {
      // 正常字压图不提示；仅在已有不透明保护面板漏包后续行时建议复核。
      const stack = hits[1]
      const textIndex = stack.findIndex(el => contains(a.element, el))
      const image = textIndex >= 0 && stack.slice(textIndex + 1).find(el => String(el.tagName).toLowerCase() === 'img')
      // A wrapped heading can push the following subtitle across an inset photo.
      // Require both a real boundary crossing and an earlier multi-line sibling.
      const lower = doc.elementsFromPoint(a.rect.left + a.rect.width / 2, a.rect.bottom - 4)
      const lineIndex = lower.findIndex(el => contains(a.element, el))
      const inset = lineIndex >= 0 && lower.slice(lineIndex + 1).find(el => String(el.tagName).toLowerCase() === 'img')
      if (inset) {
        const edge = inset.getBoundingClientRect().top
        const prior = a.element.previousElementSibling
        if (edge > a.rect.top + 6 && edge < a.rect.bottom - 6 && prior &&
            lines.filter(item => item.element === prior && item.rect.bottom < edge).length > 1) {
          add(`Image edge: ${label(a.element)} crosses ${label(inset)} after a wrapped block. Check the last line and image clearance.`)
        }
      }
      if (image) {
        const panel = elements.find(el => {
          if (contains(el, a.element) || contains(a.element, el) || !opaque(win.getComputedStyle(el))) return false
          const box = el.getBoundingClientRect()
          if (!(a.rect.bottom > box.bottom + 6 && a.rect.left >= box.left && a.rect.right <= box.right)) return false
          // 同一文字对象的前行确实受到该面板保护，排除无关底色。
          return lines.some(prior => region(prior.element) === region(a.element) && prior.rect.left >= box.left && prior.rect.right <= box.right && prior.rect.top >= box.top && prior.rect.bottom <= box.bottom && doc.elementsFromPoint(prior.rect.left + prior.rect.width / 2, prior.rect.top + prior.rect.height / 2).includes(el))
        })
        // A line straddling an inset image boundary differs from a normal
        // overlay entirely within a photo. Don't infer image contrast here.
        const edge = image.getBoundingClientRect().top
        if (!panel && edge > a.rect.top + 6 && edge < a.rect.bottom - 6 && lines.some(prior => prior.element === a.element && prior.rect.bottom < edge)) {
          add(`Image edge: ${label(a.element)} crosses the top of ${label(image)} after a line break. Check the final wrap and image clearance.`)
        }
        if (panel) add(`Panel clearance: ${label(a.element)} extends past ${label(panel)} over ${label(image)}. Check the last line; extend the panel or reflow.`)
      }
    }
    if (blocker) {
      add(`Possible occlusion: ${label(blocker)} paints above a line of ${label(a.element)} at multiple points. Check spacing and stacking order.`)
    }
  }
  return issues
}
