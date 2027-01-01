import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { PROFILE } from './profile';

describe('App', () => {
  async function render(): Promise<HTMLElement> {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    return fixture.nativeElement;
  }

  it('shows the name as the page heading', async () => {
    const page = await render();
    expect(page.querySelector('h1')?.textContent).toBe(PROFILE.name);
  });

  it('points every navigation link at a section that exists', async () => {
    const page = await render();
    const links = [...page.querySelectorAll('nav a')];
    expect(links.length).toBeGreaterThan(0);
    for (const link of links) {
      expect(page.querySelector(link.getAttribute('href')!)).not.toBeNull();
    }
  });
});
