// Lima tangga perjalanan karier, dari docs/CONTENT.md §4.
export const journeyIntro = {
  title: 'From the warehouse to IT operations',
  text: 'Five steps, one at a time. Green is warehouse work, blue is IT. Pick a step to see what I did there.',
} as const;

export interface JourneyStep {
  years: string;
  role: string;
  company: string;
  when: string;
  text: string;
  bg: string;
  fg: string;
  icon: string;
}

export const journey: JourneyStep[] = [
  {
    years: '2021',
    role: 'Warehouse staff',
    company: 'CV Maju Jaya',
    when: 'CV Maju Jaya, July 2021 to August 2022',
    text: 'My first job after vocational school. I checked incoming goods, helped with loading and unloading, and packed orders for online shops.',
    bg: 'var(--mint)',
    fg: 'var(--ink)',
    icon: 'M12 3l8 4.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9',
  },
  {
    years: '2022',
    role: 'Warehouse staff',
    company: 'Honda Sawah Besar Jaya',
    when: 'PT Honda Sawah Besar Jaya, August 2022 to January 2024',
    text: 'I looked after stock and online shop orders, and handled delivery complaints. In 2023 I also started studying informatics while working.',
    bg: 'var(--mint-2)',
    fg: 'var(--ink)',
    icon: 'M3 21V8l9-5 9 5v13M7 21v-9h10v9M7 16.5h10',
  },
  {
    years: '2024',
    role: 'Warehouse admin',
    company: 'PT Mazta Farma',
    when: 'PT Mazta Farma, 2024 to January 2025',
    text: 'I moved from the floor to the data: delivery notes, stock records, monthly stock checks, and expiry dates.',
    bg: 'var(--mint-3)',
    fg: 'var(--ink)',
    icon: 'M9 4h6v3H9zM9 5.5H6V21h12V5.5h-3M9 12h6M9 16h4',
  },
  {
    years: '2025',
    role: 'IT support',
    company: 'PT Mazta Farma',
    when: 'PT Mazta Farma, January to November 2025',
    text: 'The same company moved me to the IT team. I fixed computers and networks, and did my first simple deployment: a Django app in a Docker container on a virtual machine.',
    bg: 'var(--blue-2)',
    fg: 'var(--white)',
    icon: 'M14.5 6.5a4 4 0 0 1 5-1l-2.7 2.7 1.5 1.5L21 7a4 4 0 0 1-5.3 5L8 19.7a2 2 0 0 1-3-3L12.7 9a4 4 0 0 1 1.8-2.5z',
  },
  {
    years: 'Now',
    role: 'IT operations',
    company: 'Paydia',
    when: 'Paydia, December 2025 to present',
    text: 'I monitor payment transactions in real time, investigate incidents, and escalate them to the right team. Next stop: cloud and DevOps.',
    bg: 'var(--blue)',
    fg: 'var(--white)',
    icon: 'M3 4h18v12H3zM8 20h8M12 16v4M6.5 11h2.5l1.5-3 2.5 5 1.5-2h3',
  },
];
