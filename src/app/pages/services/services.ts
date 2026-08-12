import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-services',
  imports: [RouterLink],
  templateUrl: './services.html',
  styleUrl: './services.scss',
})
export class Services {
  services = [
    {
      icon: '🏠',
      title: 'Full Room Design',
      description:
        'A complete redesign from concept to installation. We handle layout, materials, furniture sourcing, and coordination with contractors.',
      includes: ['Concept & mood boards', 'Full material and finish selection', 'Furniture sourcing', 'Contractor coordination'],
      priceRange: 'From $3,500 per room',
    },
    {
      icon: '💬',
      title: 'Consultation Only',
      description:
        'A focused session where we walk your space, discuss your goals, and leave you with an actionable plan you can execute yourself.',
      includes: ['On-site or virtual walkthrough', 'Written recommendations', 'Shopping list with links', 'One follow-up call'],
      priceRange: 'From $350',
    },
    {
      icon: '🎨',
      title: 'Color & Material Selection',
      description:
        'For clients who have the layout figured out but need help choosing finishes that work together.',
      includes: ['Paint palette', 'Flooring and tile selection', 'Fabric and textile pairing', 'Physical sample board'],
      priceRange: 'From $850',
    },
    {
      icon: '📐',
      title: 'Space Planning',
      description:
        'Layout-focused work for awkward rooms, open-plan spaces, or renovations where walls are moving.',
      includes: ['Measured floor plan', 'Two to three layout options', 'Furniture scale drawings', 'Traffic flow analysis'],
      priceRange: 'From $1,200',
    },
  ];

  faqs = [
    {
      question: 'How long does a typical project take?',
      answer:
        'A single room usually runs six to ten weeks from kickoff to install, depending on lead times on furniture and materials. Consultations are turned around within one week.',
    },
    {
      question: 'Do you work outside my area?',
      answer:
        'Yes. Consultations and color work can be done entirely remotely. Full room design is available locally, or remotely if you have a contractor on site.',
    },
    {
      question: 'What is not included in the price?',
      answer:
        'Design fees cover our time and expertise. Furniture, materials, and contractor labor are billed separately at cost, and we will always share pricing before anything is ordered.',
    },
    {
      question: 'Can I use my existing furniture?',
      answer:
        'Absolutely, and we encourage it. Part of our job is identifying which pieces are worth keeping and building the design around them.',
    },
  ];

  // Tracks which FAQ is expanded — null means all collapsed
  openFaq = signal<number | null>(null);

  toggleFaq(index: number) {
    this.openFaq.update((current) => (current === index ? null : index));
  }
}
