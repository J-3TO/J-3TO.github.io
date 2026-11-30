/* Before/after comparison slider for thumbnails.
 *
 * Markup (see README.md):
 *   <div class="pub-thumb compare">
 *     <img ...bottom image...>
 *     <img class="compare-top" ...top image, shown left of the line...>
 *     <span class="compare-handle">...</span>
 *     <input class="compare-range" type="range" min="0" max="100" value="50">
 *   </div>
 *
 * Mouse/touch/pen: drag anywhere on the image (pointer events, so it also
 * works on iOS, where an invisible range input only reacts to its knob).
 * Keyboard/screen readers: the range input (Tab to it, then arrow keys).
 *
 * Vertical variant: <div class="pub-thumb compare vertical">. The divider is
 * horizontal and moves up and down; the top image shows above it. Give the
 * range input aria-orientation="vertical".
 */
document.querySelectorAll('.compare').forEach(function (box) {
  var range = box.querySelector('.compare-range');
  var vertical = box.classList.contains('vertical');
  var dragging = false;

  // --pos is measured from the left (or top) edge. Vertical sliders store
  // 100 - pos in the range input, so the Up arrow key moves the divider up.
  function set(percent) {
    var p = Math.min(100, Math.max(0, percent));
    box.style.setProperty('--pos', p + '%');
    range.value = vertical ? 100 - p : p;
  }

  function fromRange() {
    var v = Number(range.value);
    set(vertical ? 100 - v : v);
  }

  function fromPointer(e) {
    var rect = box.getBoundingClientRect();
    set(vertical
      ? ((e.clientY - rect.top) / rect.height) * 100
      : ((e.clientX - rect.left) / rect.width) * 100);
  }

  box.addEventListener('pointerdown', function (e) {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    dragging = true;
    box.classList.add('dragging');
    try { box.setPointerCapture(e.pointerId); } catch (err) {}
    fromPointer(e);
  });

  box.addEventListener('pointermove', function (e) {
    if (dragging) fromPointer(e);
  });

  function stop() {
    dragging = false;
    box.classList.remove('dragging');
  }
  box.addEventListener('pointerup', stop);
  box.addEventListener('pointercancel', stop);

  range.addEventListener('input', fromRange);

  fromRange();
});
