async function start() {
  try {
    // ONE Store embeds the game or supplies a native WebView bridge.
    if (!navigator.onLine) return
    if (window.parent === window && !window.webGameBridge && !window.webkit?.messageHandlers?.webGameBridge) return
    // A rejected import can log a network error even when its promise is caught.
    const probe = new Worker(import.meta.url, { type: 'module' })
    const reachable = await new Promise(resolve => {
      probe.onmessage = event => resolve(event.data)
      probe.onerror = () => resolve(false)
    })
    probe.terminate()
    if (!reachable) return
    const { createSDK } = await import('https://h5sdk.onestore.net/lib/v1.2.0/onestore-h5-sdk.min.js')
    const sdk = createSDK()
    if (!sdk.isSupported()) return
    const info = await sdk.initializeAsync()
    if (info?.err) return
    for (const edge of ['top', 'right', 'bottom', 'left']) {
      const size = info?.safeArea?.[edge]
      if (Number.isFinite(size) && size >= 0)
        document.documentElement.style.setProperty('--sdk-' + edge, size + 'px')
    }
    sdk.setLoadingProgress(0)
    if (!document.querySelector('canvas, #panel button, #nav button, #error:not(:empty)')) {
      await new Promise(resolve => {
        const timer = setTimeout(() => { observer.disconnect(); resolve() }, 2500)
        const observer = new MutationObserver(() => {
          if (document.querySelector('canvas, #panel button, #nav button, #error:not(:empty)')) {
            clearTimeout(timer)
            observer.disconnect()
            resolve()
          }
        })
        observer.observe(document.body, { childList: true, subtree: true })
      })
    }
    sdk.setLoadingProgress(100)
    await sdk.startGameAsync()
  } catch {
    // Runs standalone outside ONE Store host.
  }
}

async function checkCDN() {
  const response = await fetch('https://h5sdk.onestore.net/lib/v1.2.0/onestore-h5-sdk.min.js', {
    method: 'HEAD', credentials: 'omit', redirect: 'error', referrerPolicy: 'no-referrer',
  })
  // Finish the empty HEAD response before terminating the worker.
  await response.text()
  return response.ok
}

if (typeof window === 'undefined') checkCDN().then(ok => postMessage(ok), () => postMessage(false))
else void start()
