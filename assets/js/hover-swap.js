/* Tap support for hover-swap thumbnails.
 *
 * Markup (see README.md):
 *   <div class="pub-thumb swap" tabindex="0" ...>
 *     <img ...first image...>
 *     <img class="swap-top" ...image shown on hover...>
 *   </div>
 *
 * With a mouse, CSS swaps the images on hover. Touch screens have no hover,
 * so each tap (or pen tap) toggles the .swapped class: tap to swap, tap again
 * to go back. Mouse clicks are ignored so they don't fight the hover.
 */
document.querySelectorAll('.swap').forEach(function (box) {
  var pointerType = 'mouse';

  box.addEventListener('pointerdown', function (e) {
    pointerType = e.pointerType;
  });

  box.addEventListener('click', function () {
    if (pointerType !== 'mouse') box.classList.toggle('swapped');
  });
});
