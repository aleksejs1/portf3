export interface CvLink {
  label: string;
  url: string;
}

export interface CvJob {
  period: string;
  role: string;
  company: string;
  about?: string;
  points: string[];
}

export interface CvProduct {
  name: string;
  link?: CvLink;
  text: string;
}

export interface CvEducation {
  period: string;
  degree: string;
  institution: string;
}

export interface CvSkillGroup {
  label: string;
  items: string[];
}

export interface CvData {
  name: string;
  title: string;
  location: string;
  contacts: CvLink[];
  summary: string;
  jobs: CvJob[];
  products: CvProduct[];
  civic: CvJob;
  languages: string;
  skills: CvSkillGroup[];
  education: CvEducation[];
}

export const cvData: CvData = {
  name: 'Aleksejs Kovaļovs',
  title: 'Software Engineer and Engineering Manager',
  location: 'Riga, Latvia',
  contacts: [
    { label: 'aleksejs0@gmail.com', url: 'mailto:aleksejs0@gmail.com' },
    { label: '+371 26185369', url: 'tel:+37126185369' },
    { label: 'kovalovs.lv', url: 'https://kovalovs.lv' },
    { label: 'linkedin.com/in/kovalovs-lv', url: 'https://www.linkedin.com/in/kovalovs-lv' },
    { label: 'github.com/aleksejs1', url: 'https://github.com/aleksejs1' }
  ],
  summary:
    'I build business software from the first conversation with its users to running it in production. More than 15 years of professional experience in core banking, high-load web services and IoT, both writing code and leading teams. I use AI throughout development and rely on automated tests, documentation and recorded decisions to keep the result maintainable.',
  jobs: [
    {
      period: 'Mar 2025 – present',
      role: 'Engineering Manager',
      company: 'Mapon',
      about: 'Fleet telematics and IoT, 400,000+ connected devices',
      points: [
        'Lead a team of seven and align on shared technical standards with nine other teams.',
        'Introduced AI into the team’s daily work, from task analysis and coding to review, testing and reporting. Run workshops for engineers.',
        'Introduced end-to-end tests and automated front-end builds, removing manual merge locks that could last a day.',
        'Brought documentation into one place and introduced written architecture decisions.',
        'Plan quarterly goals with product and company management. Hold regular 1-on-1s and conduct exit interviews for the IT department.',
        'Stay hands-on in the code: debugging customer issues, log analysis and memory leaks in a large legacy system.'
      ]
    },
    {
      period: 'Jan 2022 – Mar 2025',
      role: 'Technical Project Manager',
      company: 'Inbokss (inbox.lv)',
      about: 'National email service and web portal with millions of users',
      points: [
        'Led projects across backend, front-end, system administration and QA, including architecture migrations and infrastructure upgrades.',
        'Led the integration of self-hosted language models into spam filtering on the company’s own hardware, so that email content stayed in-house.',
        'Guided the training of a neural network that separates real new users from bots and fraudsters.',
        'Led prototypes of an email translator and a support assistant that answers from internal documentation.'
      ]
    },
    {
      period: 'Nov 2016 – Nov 2021',
      role: 'PHP Developer',
      company: 'Inbokss (inbox.lv)',
      points: [
        'Developed backend services for email, file storage and user accounts, handling millions of messages a day.',
        'Worked on caching, queues, failover and database performance. Took part in code review and mentored junior developers.'
      ]
    },
    {
      period: 'Apr 2011 – Nov 2016',
      role: 'Functional Analyst, core banking',
      company: 'DNB Bank',
      points: [
        'Analysed, specified and tested transaction processing, payments and interbank messaging.',
        'Wrote functional specifications for changes to the bank’s core system and payment gateways.'
      ]
    }
  ],
  products: [
    {
      name: '4m.lv',
      link: { label: '4m.lv', url: 'https://4m.lv' },
      text: 'Business tools for Latvia: a catalog of about 490,000 registered companies and organisations, invoices, payroll and tax calendars. More than 1,400 automated backend tests.'
    },
    {
      name: 'Encrypted 1-on-1',
      link: { label: 'private1on1.eu', url: 'https://private1on1.eu/' },
      text: 'Open-source, end-to-end encrypted tool for meetings between managers and employees, with a public log of design decisions.'
    },
    {
      name: 'Obsidian Contact Sync',
      link: {
        label: 'source code',
        url: 'https://github.com/aleksejs1/obsidian-contact-sync-plugin'
      },
      text: 'Open-source plugin with more than 7,000 downloads. Three outside developers have added features.'
    },
    {
      name: 'Rimi receipt parser',
      link: { label: 'source code', url: 'https://github.com/aleksejs1/rimi-receipt-parsing' },
      text: 'Open-source Python library that turns receipt images into structured data offline and verifies every sum. Tested on about 1,000 real receipts.'
    },
    {
      name: 'makers.lv',
      link: { label: 'makers.lv', url: 'https://makers.lv' },
      text: 'Open-source catalog of projects made in Latvia, written in Go.'
    },
    {
      name: 'Ari CRM',
      link: { label: 'personal-ari.com', url: 'https://personal-ari.com/' },
      text: 'Self-hosted personal CRM that AI assistants can work with through an API and MCP.'
    }
  ],
  civic: {
    period: 'Sep 2020 – May 2026',
    role: 'Member of the Board',
    company: 'Association Zārdi',
    points: [
      'Built and ran the association’s management system: bills, bank statement import, meter readings, tariffs, email and SMS.'
    ]
  },
  languages: 'Russian (native), English (professional), Latvian (professional)',
  skills: [
    { label: 'Programming languages and frameworks', items: ['PHP', 'Symfony', 'Python', 'Go', 'TypeScript', 'React', 'Svelte'] },
    { label: 'Data and infrastructure', items: ['MySQL', 'SQLite', 'Redis', 'Docker', 'Linux', 'CI/CD'] },
    { label: 'AI', items: ['AI-assisted development', 'self-hosted language models', 'RAG', 'MCP'] },
    { label: 'Practice', items: ['requirements analysis', 'architecture', 'automated testing', 'technical documentation', 'team leadership', 'roadmaps and OKRs'] }
  ],
  education: [
    { period: '2013 – 2015', degree: 'Master’s degree in Information Systems', institution: 'Institute of Transport and Telecommunications, Riga' },
    { period: '2009 – 2013', degree: 'Bachelor’s degree in Electrical Engineering', institution: 'Institute of Transport and Telecommunications, Riga' },
    { period: '2011', degree: 'IT Project Management qualification course', institution: 'Institute of Transport and Telecommunications, Riga' }
  ]
};
