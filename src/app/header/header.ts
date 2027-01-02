import { Component, input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { PAGES } from '../profile';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  readonly name = input.required<string>();

  protected readonly items = [
    { label: 'Home', link: '/' },
    ...PAGES.map((page) => ({ label: page.title, link: `/${page.path}` })),
  ];
}
