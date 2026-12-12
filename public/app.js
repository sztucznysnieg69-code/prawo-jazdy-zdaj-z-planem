const $ = selector => document.querySelector(selector)
const menu = $('#menu')
function toggleMenu(open) {
  $('#links').classList.toggle('open', open)
  menu.setAttribute('aria-expanded', open)
}
document.addEventListener('click', event => {
  toggleMenu(menu.contains(event.target) && !$('#links').classList.contains('open'))
})
function message(title, text) {
  $('#heading').textContent = title
  $('#info p').textContent = text
  $('#info').showModal()
}
document.querySelectorAll('dialog').forEach(dialog => {
  dialog.onclick = event => {
    if (event.target.closest('.close') || event.target === dialog) dialog.close()
  }
})
const reader = $('#reader')
const picture = $('#reader img')
const pages = [...document.querySelectorAll('[data-page]')]
let current
function showPage(index) {
  current = (index + pages.length) % pages.length
  const page = pages[current]
  picture.classList.remove('large')
  picture.src = page.dataset.page + '.webp'
  picture.alt = page.textContent.trim()
  $('#reader b').textContent = 'Strona ' + page.dataset.page + ' z 36'
  reader.scrollTo(0,0)
}
pages.forEach((page,index) => page.onclick = () => {
  showPage(index)
  reader.showModal()
})
picture.onclick = () => picture.classList.toggle('large')
$('#reader button:first-child').onclick = () => showPage(current - 1)
$('#reader button:nth-of-type(2)').onclick = () => showPage(current + 1)
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') toggleMenu(false)
  if (!reader.open) return
  if (e.key === 'ArrowLeft') showPage(current - 1)
  if (e.key === 'ArrowRight') showPage(current + 1)
})
const validLink = value => {
  try { return new URL(value).protocol === 'https:' } catch { return false }
}
const priced = Number.isFinite(oferta.cenaPLN) && oferta.cenaPLN > 0
$('#price').textContent = priced
  ? oferta.cenaPLN.toLocaleString('pl-PL',{style:'currency',currency:'PLN'})
  : 'Cena w zł — do uzupełnienia'
document.querySelectorAll('.delivery').forEach(el => {
  el.textContent = oferta.dostawa || 'Wersja demonstracyjna. Sposób dostarczenia PDF po płatności wymaga uzupełnienia.'
})
$('#buy').onclick = () => {
  if (priced && validLink(oferta.koszyk) && oferta.dostawa) location.assign(oferta.koszyk)
  else message('Wersja demonstracyjna','Sprzedaż jeszcze się nie rozpoczęła. Nie złożono zamówienia ani nie pobrano płatności.')
}
document.querySelectorAll('[data-info]').forEach(button => {
  button.onclick = () => {
    const value = oferta[button.dataset.info]
    if (validLink(value)) location.assign(value)
    else message(button.textContent,value || 'Do uzupełnienia przed rozpoczęciem sprzedaży.')
  }
})
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) if (entry.isIntersecting) {
      entry.target.animate([{opacity:0.25,transform:'translateY(22px)'},{opacity:1,transform:'none'}],{duration:540,easing:'ease-out'})
      observer.unobserve(entry.target)
    }
  })
  document.querySelectorAll('main section:not(.facts)').forEach(section => observer.observe(section))
}
