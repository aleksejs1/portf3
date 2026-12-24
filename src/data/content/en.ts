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
      'With AI, I build these systems quickly. I learned to make them reliable at a bank, at an email service with millions of users, and in IoT.',
    primaryCta: 'Describe your task',
    secondaryCta: 'See the work',
    photoAlt: 'Portrait of Aleksejs Kovaļovs',
    location: 'Riga, Latvia',
    facts: [
      { value: yearsInTech, label: 'years in tech' },
      { value: '5.5', label: 'years in core banking' },
      { value: '~490k', label: 'records in the 4m.lv company catalog' },
      { value: 'Since 2012', label: 'launching my own products' }
    ]
  },
  signals: {
    title: 'Your process should not have to fit someone else’s software.',
    lead: 'If one of these sounds familiar, a system of your own may now cost less than living without it.',
    items: [
      { title: 'A spreadsheet runs the company', text: 'One file, several versions, and one person who knows how it works.' },
      { title: 'You pay for 100% and use 10%', text: 'The subscription grows with every user, while the function you need is still missing.' },
      { title: 'People move data by hand', text: 'The same numbers are typed from email to accounting, and from accounting to a report.' },
      { title: 'The vendor says “next year”', text: 'Your change request waits in a queue behind customers that matter more to them.' }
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
          'Latvian accountants and small firms collect everyday answers from many places: company details, tax deadlines, salary calculations, invoice forms.',
        built:
          'A catalog of about 490,000 registered companies and organisations, some 223,000 of them active, synced nightly from open registers, an invoice generator with PDF and e-invoice output, a salary calculator and tax calendars. A separate crawler finds company websites and confirms them by registration number.',
        result:
          'Grown from a simple number-to-words converter into a full platform in five months, by one person working with AI. More than 1,400 automated backend tests guard every change.'
      },
      aml: {
        title: 'Client checks for regulated professions',
        kind: 'AML / KYC, made for a client',
        problem:
          'Real estate agents must check who their client is, who really owns the company and how risky the deal is. The answers are spread across registers, sanctions lists and country ratings.',
        built:
          'A system that fills in company data, shows owners and beneficiaries, checks sanctions, scores the risk and prepares a PDF report.',
        result:
          'One product serves agents, accountants and auditors, each with their own questions. Every customer gets a separate copy, while questions, conditions and risk points are changed in one central panel, without a programmer.'
      },
      zardi: {
        title: 'Zārdi',
        kind: 'Management system for a property association',
        problem:
          'Billing, bank payments, electricity meters and member notices were handled manually, and no off-the-shelf product fitted.',
        built:
          'One system for invoices, bank statement import and matching, meter readings, tariffs, and email and SMS notices.',
        result:
          'Built before the AI era and retired in 2026, after I left the board. The lesson shapes how I work now: a system must be able to outlive its author, so access, data and handover are settled at the start.'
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
        result: 'Live and open source. The whole product ships as one image of about 17 MB, so it is cheap to host and easy to move.'
      },
      ari: {
        title: 'Ari CRM',
        kind: 'CRM with access for AI agents',
        problem: 'A typical CRM keeps your contact history in someone else’s cloud, and it is hard to connect an AI assistant to it safely.',
        built: 'A self-hosted CRM with a full change history, plugins, an open API and an MCP server that AI agents can connect to.',
        result: 'The source code is public and documented. The owner decides where the data lives and which agents see it.'
      },
      receipts: {
        title: 'Rimi receipt parser',
        kind: 'Documents into data',
        problem: 'Rimi emails its receipts as a picture inside a PDF. A person can read it, but a spreadsheet or an accounting system cannot use it.',
        built: 'A program that reads items, prices, discounts, VAT and payments from the receipt. It works offline, without cloud services or AI, and checks every result against the receipt’s own sums.',
        result: 'Tested on about 1,000 real receipts from 2021 to 2026: every one adds up, at about 0.3 seconds each. Open source.'
      },
      automation: {
        title: 'Private automation',
        kind: 'Local AI and integrations',
        problem: 'Mail, documents and sensors usually have no connection to each other, and few people want to send private data to someone else’s cloud to link them.',
        built: 'Mail triage with a chat bot, data pipelines from many sources into one database, and computer vision that runs entirely on a local machine.',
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
    title: 'A short, intense build. Then quiet, inexpensive support.',
    lead: 'You pay for concentrated work while the system is being created, not for a permanent team afterwards.',
    steps: [
      { title: 'Understand', text: 'We go through the real process with the people who do it, and agree what the first version must solve.' },
      { title: 'Prototype', text: 'You try a working prototype early, while changing direction is still cheap.' },
      { title: 'Launch', text: 'Your data is moved, the team starts working, and I fix what real use reveals.' },
      { title: 'Hand over', text: 'You receive the code, access, documentation and a tested way to restore from backup.' }
    ],
    phases: [
      {
        name: 'Build',
        tempo: 'Weeks, full intensity',
        text: 'Scope, price and dates are agreed before the start. The goal is a working system, not a number of hours.',
        points: ['Direct contact with the person who builds', 'A visible result every week', 'Tests, security and backups included']
      },
      {
        name: 'Support',
        tempo: 'Monthly, small fixed fee',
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
    contributingLabel: 'Guide for contributors',
    decisionsLabel: 'Decision log',
    notTitle: 'When I will advise against building',
    notLead: 'Fast development does not make every system worth owning.',
    notItems: [
      'A ready product already covers almost everything you need at a fair price.',
      'You need accounting or online payments. Writing those from scratch is risky and expensive. It is better to take a ready product, and I will connect it to your system.',
      'The process itself is not agreed yet. Software would only fix the confusion in place.'
    ]
  },
  background: {
    title: 'The experience behind it.',
    lead: 'I learned what reliability means where mistakes are expensive, and later led the teams responsible for it.',
    items: [
      { period: '2025 — now', role: 'Engineering Manager', company: 'Mapon', text: 'Fleet telematics and IoT. I lead an engineering team and introduced AI into its everyday development work.' },
      { period: '2022 — 2025', role: 'Technical Project Manager', company: 'inbox.lv', text: 'Led development and infrastructure projects for a national mail service and portal, including language models on the company’s own hardware.' },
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
    prompts: ['What is done by hand today?', 'Which tools do you use for it?', 'What should be different in two months?'],
    emailLabel: 'Write an email',
    emailSubject: 'A task for custom software',
    copyLabel: 'Copy email address',
    copiedLabel: 'Copied'
  },
  footer: { tagline: 'Custom software you own', top: 'Back to top' },
  notFound: { text: 'This page does not exist.', link: 'Go to the home page' }
};
