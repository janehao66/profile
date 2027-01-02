import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Contact } from './contact/contact';
import { Header } from './header/header';
import { PROFILE } from './profile';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, Contact],
  templateUrl: './app.html',
})
export class App {
  protected readonly profile = PROFILE;
}
