(() => {
  for (const gallery of document.querySelectorAll('.rl-screens')) {
    // The shared menu script binds to the first dialog on initial page load.
    // Keep this one detached until the visitor actually opens an excerpt.
    const modal = gallery.querySelector('.rl-screen-template')?.content.querySelector('dialog')
    const options = [...gallery.querySelectorAll('.rl-screen-choice')]
    let origin, swiped = false
    gallery.addEventListener('touchstart', e => {
      origin = e.touches.length === 1 && e.target.closest('.rl-screen-open') ? e.touches[0] : null
      swiped = false
    }, {passive:true})
    gallery.addEventListener('touchend', e => {
      if (!origin || e.touches.length || !e.changedTouches[0]) return
      const dx = e.changedTouches[0].clientX - origin.clientX
      const dy = e.changedTouches[0].clientY - origin.clientY
      origin = null
      if (Math.abs(dx) < 40 || Math.abs(dx) < 1.5*Math.abs(dy)) return
      swiped = true
      options[dx < 0 ? 1 : 0].checked = true
      setTimeout(() => { swiped = false }, 400)
    }, {passive:true})
    if (!modal || !modal.showModal) continue
    gallery.querySelectorAll('.rl-screen-open').forEach(link => {
      link.setAttribute('aria-haspopup','dialog')
      link.addEventListener('click', e => {
        if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return
        e.preventDefault()
        if (swiped) return
        if (!modal.isConnected) gallery.append(modal)
        const img = modal.querySelector('img')
        img.src = link.href
        img.alt = link.querySelector('img').alt
        modal.querySelector('strong').textContent = link.dataset.sample
        modal.showModal()
      })
    })
    modal.addEventListener('click', e => { if (e.target === modal) modal.close() })
    modal.addEventListener('close', () => modal.remove())
  }
})()
