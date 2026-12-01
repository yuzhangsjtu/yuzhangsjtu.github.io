// Site search dialog (components/layout/SearchDialog.astro) on top of the
// Pagefind JS API. The index lives at /pagefind/ and only exists after
// `pnpm build` — in `astro dev` the dialog explains that instead of failing.

interface PagefindSubResult {
  title: string
  url: string
  excerpt: string
}

interface PagefindResultData {
  url: string
  excerpt: string
  meta: { title?: string; date?: string }
  filters: Record<string, string[]>
  sub_results: PagefindSubResult[]
}

interface PagefindSearch {
  results: { id: string; data: () => Promise<PagefindResultData> }[]
}

interface Pagefind {
  options: (opts: Record<string, unknown>) => Promise<void>
  init: () => Promise<void>
  filters: () => Promise<Record<string, Record<string, number>>>
  debouncedSearch: (
    term: string,
    options?: { filters?: Record<string, string> },
    debounceMs?: number,
  ) => Promise<PagefindSearch | null>
}

interface SearchMessages {
  all: string
  empty: string
  idle: string
  loading: string
  unavailable: string
  count: string
}

const MAX_RESULTS = 20

const escapeHtml = (s: string) =>
  s.replace(
    /[&<>"']/g,
    (c) =>
      ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[
        c
      ]!,
  )

export const setupSearch = () => {
  const dialog = document.getElementById('search-dialog') as HTMLDialogElement | null
  const input = document.getElementById('search-input') as HTMLInputElement | null
  const list = document.getElementById('search-results')
  const status = document.getElementById('search-status')
  const filtersEl = document.getElementById('search-filters')
  const countEl = document.getElementById('search-count')
  const messagesEl = document.getElementById('search-messages')
  if (!dialog || !input || !list || !status || !filtersEl || !messagesEl) return

  const msg: SearchMessages = JSON.parse(messagesEl.textContent || '{}')

  let pagefind: Pagefind | null = null
  let loadFailed = false
  let category = ''
  let activeIndex = -1
  let lastQuery = ''
  // Guards against out-of-order responses when typing fast.
  let requestId = 0

  const setStatus = (text: string | null) => {
    if (text === null) {
      status.classList.add('hidden')
    } else {
      status.textContent = text
      status.classList.remove('hidden')
    }
  }

  const loadPagefind = async () => {
    if (pagefind || loadFailed) return pagefind
    try {
      const url = `${import.meta.env.BASE_URL.replace(/\/$/, '')}/pagefind/pagefind.js`
      pagefind = (await import(/* @vite-ignore */ url)) as Pagefind
      await pagefind.options({ excerptLength: 28 })
      await pagefind.init()
      await renderFilters()
    } catch {
      loadFailed = true
      pagefind = null
      setStatus(msg.unavailable)
    }
    return pagefind
  }

  /* ---------------- filters ---------------- */
  const chipClass = (active: boolean) =>
    [
      'rounded-md px-2 py-0.5 text-label-12 transition-colors duration-200',
      active
        ? 'bg-neutral-2 text-accent ring-1 ring-border dark:bg-neutral-3'
        : 'text-neutral-7 hover:bg-neutral-2 hover:text-neutral-9 dark:hover:bg-neutral-3',
    ].join(' ')

  const renderFilters = async () => {
    if (!pagefind) return
    const all = await pagefind.filters()
    const counts = all.category ?? {}
    const names = Object.keys(counts).sort((a, b) => counts[b]! - counts[a]!)
    if (names.length < 2) return

    const chips = [['', msg.all] as const, ...names.map((n) => [n, n] as const)]
    filtersEl.innerHTML = chips
      .map(
        ([value, label]) =>
          `<button type="button" role="radio" aria-checked="${value === category}" data-value="${escapeHtml(value)}" class="${chipClass(value === category)}">${escapeHtml(label)}</button>`,
      )
      .join('')
    filtersEl.classList.remove('hidden')
    filtersEl.classList.add('flex')
  }

  filtersEl.addEventListener('click', (e) => {
    const btn = (e.target as HTMLElement).closest<HTMLButtonElement>(
      'button[data-value]',
    )
    if (!btn) return
    category = btn.dataset.value ?? ''
    for (const b of filtersEl.querySelectorAll<HTMLButtonElement>('button')) {
      const on = b.dataset.value === category
      b.className = chipClass(on)
      b.setAttribute('aria-checked', String(on))
    }
    void runSearch(input.value, true)
    input.focus()
  })

  /* ---------------- results ---------------- */
  const items = () =>
    Array.from(list.querySelectorAll<HTMLAnchorElement>('a[role="option"]'))

  const setActive = (index: number) => {
    const all = items()
    if (!all.length) return
    activeIndex = (index + all.length) % all.length
    all.forEach((el, i) => {
      const on = i === activeIndex
      el.setAttribute('aria-selected', String(on))
      el.classList.toggle('bg-neutral-2', on)
      el.classList.toggle('dark:bg-neutral-3', on)
    })
    all[activeIndex]!.scrollIntoView({ block: 'nearest' })
  }

  const renderResults = (results: PagefindResultData[]) => {
    list.innerHTML = results
      .map((r, i) => {
        const title = r.meta.title ?? r.url
        // Prefer the best-matching section so the link lands on its heading.
        const sub = r.sub_results.find((s) => s.url.includes('#'))
        const url = sub?.url ?? r.url
        const excerpt = sub?.excerpt ?? r.excerpt
        const meta = [r.filters.category?.[0], r.meta.date]
          .filter(Boolean)
          .map((s) => escapeHtml(s!))
          .join(' · ')
        const section =
          sub && sub.title !== title
            ? `<span class="min-w-0 truncate text-neutral-6">§ ${escapeHtml(sub.title)}</span>`
            : ''
        return `<li>
  <a role="option" id="search-opt-${i}" aria-selected="false" href="${escapeHtml(url)}"
     class="block rounded-lg px-3 py-2.5 transition-colors duration-150">
    <div class="flex items-baseline gap-3">
      <span class="min-w-0 flex-1 truncate text-copy-14 font-medium text-neutral-9">${escapeHtml(title)}</span>
      <span class="shrink-0 text-label-12 text-neutral-6">${meta}</span>
    </div>
    ${section ? `<div class="mt-0.5 flex text-label-12">${section}</div>` : ''}
    <p class="mt-1 line-clamp-2 break-normal text-copy-13 text-neutral-7">${excerpt}</p>
  </a>
</li>`
      })
      .join('')
    list.classList.toggle('hidden', results.length === 0)
    activeIndex = -1
    if (results.length) setActive(0)
  }

  const clearResults = () => {
    list.innerHTML = ''
    list.classList.add('hidden')
    activeIndex = -1
    if (countEl) countEl.textContent = ''
  }

  const runSearch = async (raw: string, immediate = false) => {
    const query = raw.trim()
    if (query === lastQuery && !immediate) return
    lastQuery = query
    const id = ++requestId

    if (!query) {
      clearResults()
      setStatus(loadFailed ? msg.unavailable : msg.idle)
      return
    }

    const pf = await loadPagefind()
    if (!pf || id !== requestId) return

    const search = await pf.debouncedSearch(
      query,
      category ? { filters: { category } } : {},
      immediate ? 0 : 150,
    )
    // null = superseded by a newer keystroke inside the debounce window.
    if (search === null || id !== requestId) return

    const total = search.results.length
    const data = await Promise.all(
      search.results.slice(0, MAX_RESULTS).map((r) => r.data()),
    )
    if (id !== requestId) return

    renderResults(data)
    setStatus(total ? null : msg.empty)
    if (countEl) {
      countEl.textContent = total ? msg.count.replace('{count}', String(total)) : ''
    }
  }

  input.addEventListener('input', () => void runSearch(input.value))

  input.addEventListener('keydown', (e) => {
    if (e.isComposing) return // IME candidate selection (Chinese input)
    if (e.key === 'Escape') {
      // type=search would otherwise swallow the first Esc to clear itself.
      e.preventDefault()
      close()
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActive(activeIndex + 1)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActive(activeIndex - 1)
    } else if (e.key === 'Enter') {
      const target = items()[activeIndex]
      if (target) {
        e.preventDefault()
        if (e.metaKey || e.ctrlKey) window.open(target.href, '_blank')
        else window.location.href = target.href
      }
    }
  })

  /* ---------------- open / close ---------------- */
  const open = () => {
    if (dialog.open) return
    dialog.showModal()
    document.documentElement.style.overflow = 'hidden'
    input.select()
    void loadPagefind().then(() => {
      if (loadFailed) setStatus(msg.unavailable)
    })
  }

  const close = () => {
    if (dialog.open) dialog.close()
  }

  dialog.addEventListener('close', () => {
    document.documentElement.style.overflow = ''
  })

  // Click on the blurred area (outside the panel) closes.
  dialog.addEventListener('click', (e) => {
    const target = e.target as HTMLElement
    if (target === dialog || target.hasAttribute('data-search-scrim')) close()
  })
  dialog
    .querySelector('[data-search-close]')
    ?.addEventListener('click', close)

  for (const trigger of document.querySelectorAll('[data-search-trigger]')) {
    trigger.addEventListener('click', (e) => {
      e.preventDefault()
      // Mobile menu may be open — let it close first.
      document.dispatchEvent(new CustomEvent('search:open'))
      open()
    })
  }

  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault()
      dialog.open ? close() : open()
      return
    }
    if (e.key === '/' && !dialog.open) {
      const el = document.activeElement as HTMLElement | null
      const typing =
        el &&
        (el.isContentEditable ||
          ['INPUT', 'TEXTAREA', 'SELECT'].includes(el.tagName))
      if (!typing) {
        e.preventDefault()
        open()
      }
    }
  })
}
