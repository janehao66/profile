/**
 * All personal content on the site lives in this file.
 * Everything below is placeholder text: replace it with your own.
 * The page title and description are in src/index.html.
 */

export interface Role {
  title: string;
  organisation: string;
  /** First year in the role. */
  start: number;
  /** Last year in the role, or null if it is your current one. */
  end: number | null;
  summary: string;
}

export interface Project {
  name: string;
  description: string;
  tools: string[];
  /** Leave out if there is nothing public to link to. */
  url?: string;
}

export interface SkillGroup {
  name: string;
  skills: string[];
}

export interface Link {
  label: string;
  url: string;
}

export interface Profile {
  name: string;
  jobTitle: string;
  intro: string;
  location: string;
  email: string;
  /** Path to an image in the public/ folder, ideally 4:5 portrait. */
  photo: string;
  about: string[];
  roles: Role[];
  projects: Project[];
  skillGroups: SkillGroup[];
  links: Link[];
}

export const PROFILE: Profile = {
  name: 'Your Name',
  jobTitle: 'Your Job Title',
  intro:
    'One or two sentences on what you do, who you do it for, and the kind of work you want to be known for.',
  location: 'Your City',
  email: 'you@example.com',
  photo: 'photo-placeholder.svg',
  about: [
    'Use this paragraph for the short version of your story: how you got into your field and what you focus on now.',
    'Use this one for how you work with other people, and anything outside work you are happy to share.',
  ],
  roles: [
    {
      title: 'Current Role',
      organisation: 'Company One',
      start: 2023,
      end: null,
      summary: 'What you are responsible for, and one result you are proud of.',
    },
    {
      title: 'Previous Role',
      organisation: 'Company Two',
      start: 2019,
      end: 2023,
      summary: 'The main thing you delivered here, and who it helped.',
    },
    {
      title: 'First Role',
      organisation: 'Company Three',
      start: 2016,
      end: 2019,
      summary: 'What you learned, and how it led to the next step.',
    },
  ],
  projects: [
    {
      name: 'Project One',
      description: 'The problem, what you did about it, and what changed as a result.',
      tools: ['Tool A', 'Tool B', 'Tool C'],
      url: 'https://example.com',
    },
    {
      name: 'Project Two',
      description: 'A second piece of work that shows a different side of what you can do.',
      tools: ['Tool B', 'Tool D'],
      url: 'https://example.com',
    },
    {
      name: 'Project Three',
      description: 'A smaller or more personal project. This one has no link, so none is shown.',
      tools: ['Tool A', 'Tool E'],
    },
  ],
  skillGroups: [
    { name: 'Core skills', skills: ['Skill one', 'Skill two', 'Skill three'] },
    { name: 'Tools', skills: ['Tool A', 'Tool B', 'Tool C', 'Tool D'] },
    { name: 'Languages', skills: ['Language one', 'Language two'] },
  ],
  links: [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/' },
    { label: 'GitHub', url: 'https://github.com/' },
  ],
};
