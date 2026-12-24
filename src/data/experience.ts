// Pengalaman kerja dan panel stuck payment, dari docs/CONTENT.md §6.
export const experience = {
  title: 'Experience',
  jobs: [
    {
      company: 'Paydia',
      role: 'IT Operations',
      period: 'December 2025 to present',
      items: [
        'Monitor transactions and infrastructure in real time',
        'Investigate transaction anomalies and operational incidents',
        'Run initial log analysis and troubleshooting',
        'Coordinate with infrastructure and engineering teams and switching partners',
        'Document incidents and shift handovers, and support root cause analysis',
        'Handle customer support on night shifts',
        'Prepare daily summaries, transaction reports for the directors, and merchant data on request',
      ],
    },
    {
      company: 'Mazta Farma',
      role: 'IT Support',
      period: 'January 2025 to November 2025',
      items: [
        'Troubleshot hardware, software, and printers, remotely and on site',
        'Installed and maintained PCs, laptops, and other IT equipment',
        'Administered LAN and WiFi networks',
        'Deployed a Django application to a virtual machine in a Docker container',
      ],
    },
  ],
} as const;

export const stuckPayment = {
  title: 'How I handle a stuck payment',
  intro:
    'Sometimes a customer’s bank approves a payment, but it gets stuck at the switch and the receiving side never gets the money. It is called a suspect transaction. This is what I do when one turns up.',
  steps: [
    {
      title: 'Check how big it is.',
      text: 'It often starts with a merchant asking about one payment. I check whether many others have the same status, and keep monitoring.',
    },
    {
      title: 'Find which side it is on.',
      text: 'I confirm with our internal team and with the switching partner, and make sure the connection between us is still up.',
    },
    {
      title: 'Settle the payments.',
      text: 'Once we know whether the problem is internal or external, I ask for the data on the suspect transactions and run callbacks for them.',
    },
    {
      title: 'Write it down.',
      text: 'After the shift, I record what happened in the incident archive and the handover document, so the next person knows where things stand.',
    },
  ],
} as const;
