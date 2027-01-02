import { Component, input } from '@angular/core';
import { Hero } from '../hero/hero';
import { SitePage } from '../profile';

/** A hero followed by entries, as rows or as an image grid. The router supplies `page`. */
@Component({
  selector: 'app-collection',
  imports: [Hero],
  templateUrl: './collection.html',
  styleUrl: './collection.css',
})
export class Collection {
  readonly page = input.required<SitePage>();
}
