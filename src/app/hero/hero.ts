import { Component, input } from '@angular/core';

/** Opens every page. Anything placed inside the element appears under the intro. */
@Component({
  selector: 'app-hero',
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class Hero {
  readonly title = input.required<string>();
  readonly subtitle = input<string>();
  readonly intro = input.required<string>();
  readonly image = input.required<string>();
  /** Leave empty when the image is decorative. */
  readonly imageAlt = input('');
}
