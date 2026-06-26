export class SplitText {
  constructor(element, options = {}) {
    this.element = typeof element === 'string' ? document.querySelector(element) : element
    this.words = []
    this._orig = ''
    if (this.element) this._split()
  }
  _split() {
    const el = this.element
    this._orig = el.innerHTML
    const lines = el.innerHTML.split(/<br\s*\/?>/i)
    el.innerHTML = ''
    lines.forEach((line, li) => {
      const tmp = document.createElement('div')
      tmp.innerHTML = line
      const words = (tmp.textContent || '').trim().split(/\s+/).filter(Boolean)
      words.forEach((w, wi) => {
        const outer = document.createElement('span')
        outer.style.cssText = 'display:inline-block;overflow:hidden;vertical-align:bottom;'
        const inner = document.createElement('span')
        inner.style.cssText = 'display:inline-block;'
        inner.textContent = w
        outer.appendChild(inner)
        el.appendChild(outer)
        this.words.push(inner)
        if (wi < words.length - 1) el.appendChild(document.createTextNode('\u00A0'))
      })
      if (li < lines.length - 1) el.appendChild(document.createElement('br'))
    })
  }
  revert() {
    if (this.element) this.element.innerHTML = this._orig
  }
}
