/**
 * Highlights a home card briefly. On desktop every card is already on screen,
 * so scrolling alone gives no feedback when a navbar link is clicked.
 */
export function flashCard(el: HTMLElement) {
  el.classList.remove('card-flash')
  void el.offsetWidth // restart the animation if clicked twice in a row
  el.classList.add('card-flash')
  window.setTimeout(() => el.classList.remove('card-flash'), 1500)
}
