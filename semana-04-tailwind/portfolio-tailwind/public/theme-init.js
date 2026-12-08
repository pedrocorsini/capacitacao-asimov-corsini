const savedTheme = localStorage.getItem('theme')
const systemTheme = window.matchMedia('(prefers-color-scheme: light)').matches
  ? 'light'
  : 'dark'

document.documentElement.dataset.theme =
  savedTheme === 'light' || savedTheme === 'dark' ? savedTheme : systemTheme
