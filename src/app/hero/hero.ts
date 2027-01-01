import { Component, input } from '@angular/core';
import { Profile } from '../profile';

@Component({
  selector: 'app-hero',
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class Hero {
  readonly profile = input.required<Profile>();
}
