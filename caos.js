/* ####################
 * @license Ahyoung
 * A very special "Conveyor Animate on Scroll" library made for Ahyoung.
 * Copyright (c) Ahyoung and its affiliates.
 * ####################
 */

window.addEventListener('scroll', () => {
  const scaleValue = 1 - window.scrollY * 0.0007;
  const itemsOnABelt = document.getElementById('product_move');
  const moveXValue = window.scrollY * 1.3;
  const image = document.getElementById('banner_logo');

  if (scaleValue > 0.6) {
    image.style.transform = `scale(${scaleValue})`;
  } else {
    image.style.transform = 'scale(0.604182)';
  }
  itemsOnABelt.style.transform = `translateX(${550 - moveXValue}px)`;
});
