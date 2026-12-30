import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import assert from 'node:assert/strict'

const { parseHTML } = createRequire(import.meta.url)('linkedom')
export const read = path => readFileSync(path, 'utf8')

export function page(file) {
  const { document, Event } = parseHTML(read(file))
  const all = selector => Array.from(document.querySelectorAll(selector))
  function get(selector) {
    const node = document.querySelector(selector)
    assert.ok(node, file + ' ' + selector)
    return node
  }
  for (const dialog of all('dialog')) {
    dialog.showModal = () => dialog.setAttribute('open', '')
    dialog.close = () => {
      dialog.removeAttribute('open')
      dialog.dispatchEvent(new Event('close'))
    }
    Object.defineProperty(dialog, 'open', {get: () => dialog.hasAttribute('open')})
  }
  function click(selector) {
    const node = get(selector)
    assert.ok(!node.disabled && !node.closest('[hidden]'), selector)
    node.click()
  }
  return {document, Event, get, all, click, text: selector => get(selector).textContent.trim()}
}
