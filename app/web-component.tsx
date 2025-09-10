'use client';

import r2wc from '@r2wc/react-to-web-component';
import DogImageSlider from './components/DogImageSlider';

// This check ensures that we only define the custom element once.
if (typeof window !== 'undefined' && !customElements.get('dog-image-slider')) {
  const DogImageSliderWC = r2wc(DogImageSlider);
  customElements.define('dog-image-slider', DogImageSliderWC);
}
