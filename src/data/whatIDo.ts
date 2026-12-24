// Section "What I do", dari docs/CONTENT.md §5. Wajib ada, jangan digabung ke Skills.
export const whatIDo = {
  title: 'What I do',
  groups: [
    {
      title: 'IT operations and support',
      items: [
        'Hardware and software troubleshooting',
        'Network connectivity investigation',
        'Incident monitoring and escalation',
        'Technical documentation and reporting',
      ],
    },
    {
      title: 'Infrastructure and systems',
      items: [
        'Linux system administration',
        'Virtualization environments',
        'Docker and container management',
        'Server resource monitoring',
      ],
    },
    {
      title: 'Software development',
      items: [
        'Backend with Node.js and Python',
        'REST API development and integration',
        'Database design and management',
        'Web and mobile applications',
      ],
    },
  ],
} as const;
