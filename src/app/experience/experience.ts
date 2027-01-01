import { Component, computed, input } from '@angular/core';
import { Role } from '../profile';

/** Lists roles beside bars drawn to scale on a shared year axis. */
@Component({
  selector: 'app-experience',
  templateUrl: './experience.html',
  styleUrl: './experience.css',
})
export class Experience {
  readonly roles = input.required<Role[]>();

  private readonly currentYear = new Date().getFullYear();

  protected readonly timeline = computed(() => {
    const roles = this.roles();
    const first = Math.min(...roles.map((role) => role.start));
    const last = Math.max(...roles.map((role) => role.end ?? this.currentYear), first + 1);
    const percent = (years: number) => (years / (last - first)) * 100;

    return roles.map((role) => {
      const end = role.end ?? this.currentYear;
      return {
        ...role,
        period: `${role.start} to ${role.end ?? 'now'}`,
        offset: percent(role.start - first),
        width: percent(end - role.start),
      };
    });
  });
}
