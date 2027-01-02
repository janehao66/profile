import { TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { App } from './app';
import { appConfig } from './app.config';
import { PAGES, PROFILE } from './profile';

describe('App', () => {
  beforeEach(() => {
    vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
    TestBed.configureTestingModule({ providers: appConfig.providers });
  });

  async function render(url: string): Promise<HTMLElement> {
    const fixture = TestBed.createComponent(App);
    await TestBed.inject(Router).navigateByUrl(url);
    await fixture.whenStable();
    return fixture.nativeElement;
  }

  it('lists the pages in the header in order', async () => {
    const page = await render('/');
    const labels = [...page.querySelectorAll('nav a')].map((link) => link.textContent?.trim());
    expect(labels).toEqual(['Home', 'Community', 'Articles', 'Travel', 'Vlogs']);
  });

  it.each([
    { url: '/', heading: PROFILE.name, label: 'Home' },
    ...PAGES.map(({ path, title }) => ({ url: `/${path}`, heading: title, label: title })),
  ])('opens $url with a hero and marks it as current', async ({ url, heading, label }) => {
    const page = await render(url);
    expect(page.querySelector('app-hero h1')?.textContent).toBe(heading);
    const current = [...page.querySelectorAll('nav [aria-current="page"]')];
    expect(current.map((link) => link.textContent?.trim())).toEqual([label]);
  });

  it('tells the work and family stories on the home page', async () => {
    const page = await render('/');
    const headings = [...page.querySelectorAll('main h2')].map((heading) => heading.textContent);
    expect(headings).toEqual(['At work', 'Growing up together', 'Off the clock']);
    const years = [...page.querySelectorAll('.year')].map((year) => year.textContent);
    expect(years).toEqual(['2011', '2019', '2022']);
  });

  it('sends unknown addresses to the home page', async () => {
    const page = await render('/nowhere');
    expect(page.querySelector('h1')?.textContent).toBe(PROFILE.name);
  });
});
