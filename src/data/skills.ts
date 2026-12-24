// Skills, dari docs/CONTENT.md §8. Jangan menambah skill di luar daftar ini.
export const skills = {
  title: 'Skills',
  handsOn: {
    title: 'Hands-on and exposure',
    groups: [
      { name: 'Operating systems', items: 'Windows, Linux' },
      { name: 'Networking', items: 'TCP/IP, VPN, IPSec, virtualization' },
      { name: 'Containers', items: 'Docker, Docker Compose, Portainer, Kubernetes (Minikube)' },
      { name: 'Monitoring', items: 'Grafana, Kibana' },
      { name: 'Backend', items: 'JavaScript, Node.js, Express.js, Java, Spring Boot, Python' },
      { name: 'Database and cache', items: 'MySQL, Redis' },
      { name: 'Mobile and AI', items: 'Flutter, React Native (Expo), YOLO' },
    ],
  },
  learning: {
    title: 'Learning now',
    items: [
      'Cloud infrastructure',
      'CI/CD automation',
      'Kubernetes',
      'Infrastructure as Code',
      'Monitoring and observability',
    ],
  },
} as const;
