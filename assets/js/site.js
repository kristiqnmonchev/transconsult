// Мобилно меню
const toggle = document.querySelector('.nav-toggle')
const nav = document.querySelector('.nav')
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open')
    toggle.setAttribute('aria-expanded', String(open))
  })
}

// Форма за запитване — засега без сървър, само потвърждение на екрана
const form = document.querySelector('[data-inquiry-form]')
if (form) {
  form.addEventListener('submit', (event) => {
    event.preventDefault()
    form.closest('.form').classList.add('is-sent')
    form.reset()
  })
}

// Текуща година във футъра
document.querySelectorAll('[data-year]').forEach((el) => {
  el.textContent = String(new Date().getFullYear())
})
