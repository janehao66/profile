import { Component, input } from '@angular/core';
import { Link } from '../profile';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  readonly email = input.required<string>();
  readonly links = input.required<Link[]>();
}
