import "./marquee";

const themeToggle = document.querySelector<HTMLButtonElement>('#theme-toggle')
const themeColor = document.querySelector<HTMLMetaElement>(
    'meta[name="theme-color"]'
)

if (themeToggle) {
    const updateThemeButton = () => {
        const currentTheme = document.documentElement.dataset.theme
        const isLight = currentTheme === 'light'

        themeToggle.setAttribute('aria-pressed', String(isLight))
        themeToggle.hidden = false

        themeColor?.setAttribute(
            'content',
            isLight ? '#F4F1E9' : '#0A0B0D'
        )
    }
    updateThemeButton()

    themeToggle.addEventListener('click', () => {
        const nextTheme =
            document.documentElement.dataset.theme === 'light' ? 'dark' : 'light'

        document.documentElement.dataset.theme = nextTheme
        localStorage.setItem('theme', nextTheme)
        themeColor?.setAttribute(
            'content',
            nextTheme === 'light' ? '#F4F1E9' : '#0A0B0D'
        )
        updateThemeButton()
    })
}

const menuToggle = document.querySelector<HTMLButtonElement>('#menu-toggle')
const primaryLinks = document.querySelector<HTMLUListElement>('#primary-links')

if (menuToggle && primaryLinks) {
  const setMenuOpen = (open: boolean) => {
    menuToggle.setAttribute('aria-expanded', String(open))
    menuToggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu')
    primaryLinks.classList.toggle('hidden', !open)
  }

  menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true'
    setMenuOpen(!isOpen)
  })

  primaryLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenuOpen(false))
  })

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setMenuOpen(false)
  })
}

const track = document.querySelector<HTMLElement>("[data-marquee-track]");
const original = track?.firstElementChild;

if (track && original instanceof HTMLElement) {
  const clone = original.cloneNode(true) as HTMLElement;
  clone.classList.add("motion-reduce:hidden");
  track.append(clone);
}

if (document.documentElement.classList.contains('motion-enabled')) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.setAttribute('data-visible', '')
          observer.unobserve(entry.target)
        }
      })
    },
    { 
        threshold: 0.1,
        rootMargin: '0px 0px -180px 0px',
     }
  )

  document.querySelectorAll('[data-reveal]').forEach((element) => {
    revealObserver.observe(element)
  })
}