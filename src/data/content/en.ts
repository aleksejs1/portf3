import type { SiteContent } from './types';
import { yearsInTech } from '../site';

export const en: SiteContent = {
  meta: {
    title: 'Aleksejs Kovaļovs | Software built around your business',
    description:
      'I design, build and maintain custom software for companies that want to own their tools instead of renting them. Riga, Latvia.'
  },
  nav: {
    cases: 'Work',
    process: 'How it works',
    ownership: 'Ownership',
    background: 'Background',
    contact: 'Describe your task',
    menu: 'Toggle menu',
    language: 'Language',
    theme: 'Switch between light and dark theme',
    main: 'Main navigation',
    skip: 'Skip to content'
  },
  hero: {
    titleStart: 'Software built around your business.',
    titleAccent: 'Owned by you.',
    lead:
      'I build internal systems, automation and customer-facing products for companies that have outgrown spreadsheets or are tired of bending to a vendor.',
    support:
      'AI lets me build these systems quickly. Years in core banking, a national email service with millions of users, and fleet telematics taught me how to make them reliable.',
    primaryCta: 'Describe your task',
    secondaryCta: 'See the work',
    photoAlt: 'Portrait of Aleksejs Kovaļovs',
    location: 'Riga, Latvia',
    facts: [
      { label: 'Experience in tech', value: `${yearsInTech} years` },
      { label: 'Core banking', value: '5.5 years' },
      { label: '4m.lv company catalog', value: '~490k' },
      { label: 'Shipping own products', value: 'Since 2012' }
    ]
  },
  signals: {
    title: 'Your business should not have to bend to someone else’s software.',
    lead: 'If any of this sounds familiar, building your own system may now cost less than working around the gap.',
    items: [
      { title: 'A spreadsheet runs the company', text: 'One file, several versions, and one person who knows how it works.' },
      { title: 'You pay for 100% and use 10%', text: 'The subscription grows with every user, while the feature you actually need is still missing.' },
      { title: 'People move data by hand', text: 'The same numbers are copied from email into accounting, and from accounting into a report.' },
      { title: 'The vendor says “next year”', text: 'Your change request waits in a queue behind bigger customers.' }
    ]
  },
  cases: {
    title: 'Systems I designed, built and launched.',
    lead: 'This is only part of my work: my own products and software built for clients. Many client and freelance projects are not shown, so ask if you are looking for something close to your task.',
    shotAlts: {
      catalog: '4m.lv page with the largest companies in Latvia',
      invoice: '4m.lv invoice form with a preview',
      aml: 'Country risk table with sanctions lists and ratings',
      encrypted1on1: 'Encrypted 1-on-1 meeting page',
      makers: 'makers.lv project directory'
    },
    codeLabel: 'Source code',
    items: {
      '4m': {
        title: '4m.lv',
        kind: 'Business tools and company data',
        problem:
          'Latvian accountants and small businesses go to different sites for routine tasks: checking company details, tax deadlines, payroll math, and invoices.',
        built:
          'A catalog of about 490,000 registered companies and organisations (some 223,000 active), synced nightly from open registers. Alongside it: a PDF and e-invoice generator, a salary calculator, tax calendars, and a crawler that finds company websites and verifies them by registration number.',
        result:
          'I grew it from a simple number-to-words tool into a full platform in five months with AI. More than 1,400 automated backend tests guard every change.'
      },
      aml: {
        title: 'Client checks for regulated professions',
        kind: 'AML / KYC, made for a client',
        problem:
          'Real estate agents must check who their client is, who really owns the company and how risky the deal is. The answers are spread across registers, sanctions lists and country ratings.',
        built:
          'A system that pulls company data, maps owners and beneficial owners, checks sanctions, scores the risk and generates a PDF report.',
        result:
          'One product serves agents, accountants and auditors, each with their own questionnaires. Every customer gets an isolated installation, while questions, rules and risk scores are managed from one central panel without a programmer.'
      },
      zardi: {
        title: 'Zārdi',
        kind: 'Management system for a property association',
        problem:
          'Billing, bank payments, electricity meters and member notices were handled manually, and no off-the-shelf tool fit.',
        built:
          'One system for invoices, bank statement import and matching, meter readings, tariffs, and email and SMS notices.',
        result:
          'Built before the AI era, it ran until 2026 and was retired after I left the board. That experience shapes how I work now: every system must be able to outlive its author, so access, data and handover are settled from day one.'
      },
      encrypted1on1: {
        title: 'Encrypted 1-on-1',
        kind: 'Self-hosted alternative to an HR service',
        problem: 'Managers and employees need an honest record of their conversations, but few want it readable in someone else’s cloud.',
        built: 'A platform for one-on-one meetings with end-to-end encryption, six interface languages, templates and reports. It installs on the company’s own server.',
        result: 'Open source and production-ready. Answers, comments and private notes are encrypted in the browser, so the server administrator cannot read them.'
      },
      makers: {
        title: 'makers.lv',
        kind: 'Community platform',
        problem: 'Projects made in Latvia had no simple shared place to be found and discussed.',
        built: 'A directory in three languages with search, profiles, comments, moderation and sign-in without passwords.',
        result: 'Live and open source. The entire product ships as a single package of about 17 MB, so it is cheap to host and easy to move to any server.'
      },
      ari: {
        title: 'Ari CRM',
        kind: 'CRM with access for AI agents',
        problem: 'A typical CRM keeps your contact history in someone else’s cloud, and it is hard to connect an AI assistant to it safely.',
        built: 'A self-hosted CRM with a full change history, plugins, an open API and an MCP interface that AI assistants can connect to.',
        result: 'The source code is public and documented. The owner decides where the data lives and which agents see it.'
      },
      receipts: {
        title: 'Rimi receipt parser',
        kind: 'Documents into data',
        problem: 'The Baltic supermarket chain Rimi emails its receipts as a picture inside a PDF. A person can read it, but a spreadsheet or accounting program cannot use it.',
        built: 'A program that extracts items, prices, discounts, VAT and payments from the receipt. It runs offline, without cloud services or AI, and checks every result against the receipt’s own totals.',
        result: 'Tested on about 1,000 real receipts from 2021 to 2026: every total matches, at roughly 0.3 seconds per receipt. Open source.'
      },
      automation: {
        title: 'Private automation',
        kind: 'Local AI and integrations',
        problem: 'Email, documents and sensors usually live in separate silos, and few people want to send private data to a third-party cloud just to connect them.',
        built: 'Email triage via a chat bot, pipelines pulling data from multiple sources into one database, and computer vision running entirely on a local machine.',
        result: 'In daily use on my own servers. The code is private; I can walk you through the approach.'
      }
    },
    moreTitle: 'Also running',
    more: {
      yolo: 'Film catalog with over a million pages on a server with 1 CPU core and 1 GB of memory.',
      obsidian: 'Google Contacts sync for Obsidian, listed in the official plugin directory.',
      minimalist: 'A fast static site in three languages, without trackers.'
    },
    since: 'I have been building and launching products since 2012.'
  },
  process: {
    title: 'A short, focused build. Then quiet, inexpensive support.',
    lead: 'You pay for concentrated work while the system is built, not for a permanent team after launch.',
    steps: [
      { title: 'Understand', text: 'We go through the real process with the people who do it, and agree what the first version must solve.' },
      { title: 'Prototype', text: 'You try a working prototype early, while changing direction is still cheap.' },
      { title: 'Launch', text: 'Your data is moved, the team starts working, and I fix what real use reveals.' },
      { title: 'Hand over', text: 'You receive the code, access, documentation and a tested way to restore from backup.' }
    ],
    phases: [
      {
        name: 'Build',
        tempo: 'A few focused weeks',
        text: 'Scope, price and dates are agreed before the start. The goal is a working system, not a number of hours.',
        points: ['Direct contact with the person who builds', 'A visible result every week', 'Tests, security and backups included']
      },
      {
        name: 'Support',
        tempo: 'Small fixed monthly fee',
        text: 'Once the system is stable, it needs care rather than a team. Larger new features are agreed as a separate build.',
        points: ['Timely security updates', 'Monitoring and backup checks', 'Small fixes within an agreed limit']
      }
    ]
  },
  ownership: {
    title: 'Independent of vendors. Including me.',
    lead: 'Replacing a vendor with one irreplaceable developer would solve nothing. So I build in a way that lets you continue without me.',
    items: [
      { title: 'Your code', text: 'It lives in your repository from the first day, with no per-user licence.' },
      { title: 'Your data', text: 'It stays on servers you choose. My access is limited, and you can revoke it at any time.' },
      { title: 'Common technology', text: 'Proven open-source tools that other developers know, not a private framework.' },
      { title: 'Ready for the next person', text: 'Documentation and automated tests let another developer take over.' }
    ],
    proof: 'You can check this in my open-source projects. Three outside developers have added features to my Obsidian plugin. Encrypted 1-on-1 has a public log of key decisions and the reasons behind them.',
    contributingLabel: 'Obsidian plugin: contributor guide',
    decisionsLabel: 'Encrypted 1-on-1: decision log',
    notTitle: 'When I will advise against building',
    notLead: 'Fast development does not make every system worth owning.',
    notItems: [
      'A ready product already covers almost everything you need at a fair price.',
      'You need accounting or online payments. Writing those from scratch is risky and expensive. It is better to use a proven product, and I will connect it to your system.',
      'The process itself is not agreed yet. Software would only lock the confusion in place.'
    ]
  },
  background: {
    title: 'The experience behind it.',
    lead: 'I learned what reliability means where mistakes are expensive, and later led the teams responsible for it.',
    items: [
      { period: '2025 — present', role: 'Engineering Manager', company: 'Mapon', text: 'Fleet telematics and IoT. I lead an engineering team and introduced AI into its everyday development work.' },
      { period: '2022 — 2025', role: 'Technical Project Manager', company: 'inbox.lv', text: 'Led development and infrastructure projects for a national email service and portal, including language models running on the company’s own hardware.' },
      { period: '2016 — 2021', role: 'Backend Developer', company: 'inbox.lv', text: 'High-load services in PHP, databases, caching and queues.' },
      { period: '2011 — 2016', role: 'Functional Analyst', company: 'DNB Bank', text: 'Core banking: turning business requirements into systems where every cent must add up.' }
    ],
    cvLabel: 'Full CV',
    writing: 'I also write about security and practical technology. My articles on Habr have more than 180,000 views.',
    writingLabel: 'Read the articles (in Russian)'
  },
  contact: {
    title: 'Tell me what slows your company down.',
    lead: 'A few sentences are enough. I will tell you honestly whether it is worth building.',
    promptsLabel: 'You can simply answer these three questions:',
    prompts: ['What is done by hand today?', 'What tools are you using now?', 'What should be different in two months?'],
    emailLabel: 'Write an email',
    emailSubject: 'A task for custom software',
    copyLabel: 'Copy email address',
    copiedLabel: 'Copied'
  },
  footer: { tagline: 'Custom software you own', top: 'Back to top' },
  notFound: { text: 'This page does not exist.', link: 'Go to the home page' }
};
