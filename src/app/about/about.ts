import { Component, input } from '@angular/core';
import { SkillGroup } from '../profile';

@Component({
  selector: 'app-about',
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {
  readonly paragraphs = input.required<string[]>();
  readonly skillGroups = input.required<SkillGroup[]>();
}
