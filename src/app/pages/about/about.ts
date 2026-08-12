import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-about',
  imports: [RouterLink],
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class About {
  // TODO: replace all placeholder copy below with real bio and credentials
  principles = [
    {
      title: 'Function first',
      description:
        'A beautiful room you avoid using is a failed room. We start with how you actually live in a space, then make it look good.',
    },
    {
      title: 'Work with what you have',
      description:
        'Not every project needs to start from zero. Often the best result comes from keeping two or three pieces and building around them.',
    },
    {
      title: 'Honest about budget',
      description:
        'We tell you what things cost before you commit, and where spending more actually shows versus where it does not.',
    },
  ];
}
