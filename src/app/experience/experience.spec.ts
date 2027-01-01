import { TestBed } from '@angular/core/testing';
import { Role } from '../profile';
import { Experience } from './experience';

describe('Experience', () => {
  async function render(roles: Role[]): Promise<HTMLElement> {
    const fixture = TestBed.createComponent(Experience);
    fixture.componentRef.setInput('roles', roles);
    await fixture.whenStable();
    return fixture.nativeElement;
  }

  const role = { title: 'Role', organisation: 'Company', summary: '' };

  it('draws bars to scale', async () => {
    const page = await render([
      { ...role, start: 2014, end: 2020 },
      { ...role, start: 2010, end: 2014 },
    ]);
    const bars = [...page.querySelectorAll<HTMLElement>('.bar')];
    expect(bars.map((bar) => [bar.style.marginLeft, bar.style.width])).toEqual([
      ['40%', '60%'],
      ['0%', '40%'],
    ]);
  });

  it('handles a single role started this year', async () => {
    const page = await render([{ ...role, start: new Date().getFullYear(), end: null }]);
    expect(page.querySelector<HTMLElement>('.bar')?.style.width).toBe('0%');
    expect(page.querySelector('.when p')?.textContent).toContain('to now');
  });
});
