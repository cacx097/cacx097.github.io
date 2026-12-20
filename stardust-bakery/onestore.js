// Keep game startup independent of CDN latency and host availability.
async function start() {
  try {
    const { createSDK } = await import('https://h5sdk.onestore.net/lib/v1.2.0/onestore-h5-sdk.min.js')
    const sdk = createSDK()
    const info = await sdk.initializeAsync()
    if (info?.err) return
    for (const edge of ['top', 'right', 'bottom', 'left']) {
      const size = info?.safeArea?.[edge]
      if (Number.isFinite(size) && size >= 0)
        document.documentElement.style.setProperty('--sdk-' + edge, size + 'px')
    }
    sdk.setLoadingProgress(0)
    if (!document.querySelector('.board button, #panel button, #error:not(:empty)')) {
      await new Promise(resolve => {
        const observer = new MutationObserver(() => {
          if (document.querySelector('.board button, #panel button, #error:not(:empty)')) {
            observer.disconnect()
            resolve()
          }
        })
        observer.observe(document.body, {childList: true, subtree: true})
      })
    }
    sdk.setLoadingProgress(100)
    await sdk.startGameAsync()
  } catch {
    // The web version runs independently of the native host.
  }
}
void start()
