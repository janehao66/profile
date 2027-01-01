import { Component } from '@angular/core';
import { About } from './about/about';
import { Contact } from './contact/contact';
import { Experience } from './experience/experience';
import { Hero } from './hero/hero';
import { PROFILE } from './profile';
import { Projects } from './projects/projects';

@Component({
  selector: 'app-root',
  imports: [Hero, Experience, Projects, About, Contact],
  templateUrl: './app.html',
})
export class App {
  protected readonly profile = PROFILE;
}
