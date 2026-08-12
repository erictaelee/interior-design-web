import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-landing',
  imports: [RouterLink],
  templateUrl: './landing.html',
  styleUrl: './landing.scss',
})
export class Landing {

  // Data for the services section — each card shows an icon, title, and description
  services = [
    {
      icon: '🏠',
      title: 'Full Room Design',
      description: 'Complete design from concept to completion for any room in your home'
    },
    {
      icon: '💬',
      title: 'Consultation',
      description: 'One-on-one expert advice to guide your design decisions'
    },
    {
      icon: '🎨',
      title: 'Color & Materials',
      description: 'Curated color palettes and material selections tailored to your style'
    },
    {
      icon: '📐',
      title: 'Space Planning',
      description: 'Optimize your layout for functionality and flow'
    }
  ];

  // Data for the "How It Works" steps
  steps = [
    {
      number: 1,
      title: 'Book a Consultation',
      description: 'Tell us about your space and vision. We\'ll schedule a time to chat.'
    },
    {
      number: 2,
      title: 'We Design a Plan',
      description: 'Our team creates a custom design plan with materials, colors, and layout.'
    },
    {
      number: 3,
      title: 'We Bring It to Life',
      description: 'We manage the process from sourcing to installation.'
    }
  ];

  // Placeholder testimonials — replace with real ones later
  testimonials = [
    {
      quote: 'They completely transformed our living room. It feels like a different home.',
      name: 'Sarah M.',
      project: 'Living Room Redesign'
    },
    {
      quote: 'Professional, creative, and easy to work with. Highly recommend.',
      name: 'James K.',
      project: 'Full Home Design'
    },
    {
      quote: 'The consultation alone was worth it. So many ideas I never would have thought of.',
      name: 'Lisa R.',
      project: 'Kitchen Renovation'
    }
  ];
}
