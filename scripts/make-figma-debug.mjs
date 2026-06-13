// Generates dist-figma/ui-debug.html from dist-figma/ui.html with an on-screen
// event monitor, so input/focus problems inside the Figma plugin iframe can be
// diagnosed without DevTools. Run after `npm run build:figma`.
import { readFileSync, writeFileSync } from 'node:fs'

const SRC = 'dist-figma/ui.html'
const OUT = 'dist-figma/ui-debug.html'

const overlay = `
<script>
(function () {
  var box = document.createElement('div')
  box.style.cssText = 'position:fixed;bottom:0;left:0;right:0;z-index:99999;' +
    'background:#111;color:#4ade80;font:11px/1.5 monospace;padding:6px 8px;' +
    'pointer-events:none;white-space:pre-wrap'
  var state = { pointer: '(none yet)', key: '(none yet)', input: '(none yet)', win: '(none yet)', bridge: '(none yet)' }
  var bridgeLog = []
  function render() {
    var ae = document.activeElement
    box.textContent =
      'hasFocus: ' + document.hasFocus() +
      '   activeElement: ' + (ae ? ae.tagName + (ae.placeholder ? '[' + ae.placeholder + ']' : '') : 'none') +
      '\\npointer: ' + state.pointer +
      '\\nkey:     ' + state.key +
      '\\ninput:   ' + state.input +
      '\\nwindow:  ' + state.win +
      '\\nbridge:  ' + state.bridge
  }
  window.addEventListener('message', function (e) {
    var pm = e.data && e.data.pluginMessage
    if (!pm) return
    bridgeLog.push(JSON.stringify(pm).slice(0, 90))
    if (bridgeLog.length > 4) bridgeLog.shift()
    state.bridge = bridgeLog.join('\\n         ')
    render()
  }, true)
  ;['pointerdown', 'click'].forEach(function (t) {
    window.addEventListener(t, function (e) {
      state.pointer = t + ' @' + e.clientX + ',' + e.clientY + ' on <' + e.target.tagName + '>'
      render()
    }, true)
  })
  ;['keydown', 'keyup'].forEach(function (t) {
    window.addEventListener(t, function (e) {
      state.key = t + ' "' + e.key + '"'
      render()
    }, true)
  })
  window.addEventListener('input', function (e) {
    state.input = 'value now: "' + String(e.target.value || '').slice(-30) + '"'
    render()
  }, true)
  window.addEventListener('focus', function () { state.win = 'window FOCUSED'; render() })
  window.addEventListener('blur', function () { state.win = 'window BLURRED'; render() })
  setInterval(render, 500)
  document.body.appendChild(box)
  render()
})()
</script>
`

const html = readFileSync(SRC, 'utf8')
writeFileSync(OUT, html.replace('</body>', overlay + '</body>'))
console.log('wrote', OUT)
