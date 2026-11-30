import type { Project } from './types';

export const projects: Project[] = [
  {
    slug: 'pos-retail-plus',
    name: 'Pos Retail Plus (PRS) Counter System',
    context: 'Pos Malaysia Berhad',
    period: '2024 – Present',
    stack: ['Angular 14', 'TypeScript', 'RxJS', 'Electron', 'IndexedDB / Dexie', 'AWS CloudWatch RUM', 'Docker', 'Kubernetes', 'GitLab CI'],
    summary:
      'Enterprise point-of-sale system for Pos Malaysia branch counters, combining postal, courier, financial, government and utility services in one web and desktop application.',
    highlights: [
      'Develop features in a large Angular codebase with lazy-loaded feature modules, route guards and reusable UI components.',
      'Implemented payment, JPJ road-tax, courier and cash-on-delivery transaction workflows, plus inventory tracking and reporting.',
      'Supported Electron desktop delivery with automatic updates and offline operation backed by IndexedDB caching.',
      'Used AWS CloudWatch RUM for front-end performance monitoring and Karma, Prettier and ESLint for code quality.',
      'Released through Docker, GitLab CI and GitOps to Kubernetes across development, SIT, UAT, training and production.',
    ],
    caseStudy: {
      problem:
        'Branch counter staff process many service types in one session: postal and courier shipments, JPJ road-tax renewals, bill payments, financial products and retail stock. Each service has its own validation, payment and cancellation rules, and the system must keep working on branch desktops with unreliable connectivity.',
      role:
        'Front-end developer on a multi-team codebase. I am one of the main contributors to stock management and own features and fixes across the JPJ, courier, cash-on-delivery, payment-method and reporting areas.',
      architecture: [
        'Angular application split into core, layouts, shared and lazy-loaded feature modules behind authentication and role guards.',
        'The same build runs in the browser and as a Windows Electron desktop application.',
        'IndexedDB (via Dexie) caches data locally for offline counter operation.',
        'Container images are built in GitLab CI and deployed to Kubernetes through GitOps for each environment.',
      ],
      challenges: [
        {
          title: 'Multiple JPJ transactions in one cart',
          detail:
            'The original flow assumed a single road-tax transaction per cart. I reworked the cart looping logic so a customer can complete several JPJ transactions in one checkout, then fixed related subtotal, partial-cancellation and zero-amount payment cases.',
        },
        {
          title: 'Serialized stock accuracy',
          detail:
            'Serialized items such as containers must reconcile between stock take, stock balancing and reports. I built and corrected the serialized stock report, container stock and stock-return screens against new APIs, including serial-number validation and shortage handling.',
        },
      ],
      outcome: [
        '2,320+ commits delivered since April 2024.',
        'Features shipped through a five-environment release pipeline.',
      ],
    },
    flow: [
      { label: 'Counter client', title: 'Angular + Electron', detail: 'Browser and Windows desktop, IndexedDB offline cache' },
      { label: 'Services', title: 'REST APIs', detail: 'Payments, JPJ, courier, stock and reports' },
      { label: 'Delivery', title: 'GitLab CI → Kubernetes', detail: 'Docker images, GitOps, 5 environments' },
    ],
    confidential: true,
    featured: true,
    onResume: false,
  },
  {
    slug: 'pos-mobile-app',
    name: 'Pos Malaysia Consumer Mobile App',
    context: 'Pos Malaysia Berhad',
    period: '2026',
    stack: ['Flutter', 'Dart', 'Riverpod', 'Flutter Hooks', 'GoRouter', 'Freezed', 'Drift', 'Firebase', 'Fastlane', 'GitLab CI'],
    summary:
      'Android and iOS app for shipping, tracking, rate calculation and bill payment, built with development, staging and production flavours.',
    highlights: [
      'Delivered Zakat bill payment with dynamic sub-biller fields, regex validation and English/Malay localisation.',
      'Replaced hard-coded Zakat checks with a general sub-biller flattening and account-field resolution approach.',
      'Wrote a 600-line unit test suite for the bill-payment providers, view models and models.',
      'Improved bill-payment amount formatting, validation and minimum-amount rules.',
    ],
    caseStudy: {
      problem:
        'Zakat payments involve several sub-billers, each with its own account fields and validation rules. The original implementation handled them with hard-coded checks, which made every new biller a code change.',
      role: 'Flutter developer responsible for the Zakat and bill-payment features.',
      architecture: [
        'Feature-organised Flutter app with Riverpod providers for state, hooks for widget lifecycle and GoRouter for navigation.',
        'Freezed and JSON-serialisable models in the data layer, with Drift for local persistence.',
        'GitLab CI runs coverage tests before staging builds and publishes Android and iOS releases with Fastlane.',
      ],
      challenges: [
        {
          title: 'Data-driven biller fields',
          detail:
            'I flattened the sub-biller hierarchy and resolved account fields and regex validation from biller data, so the form adapts to each biller without special-case code.',
        },
      ],
      outcome: ['Zakat payment shipped with unit tests covering providers, view models and models.'],
    },
    flow: [
      { label: 'App', title: 'Flutter (Android & iOS)', detail: 'Riverpod, GoRouter, Drift' },
      { label: 'Integrations', title: 'Payments & Firebase', detail: 'Bill payment, push notifications, analytics' },
      { label: 'Delivery', title: 'GitLab CI + Fastlane', detail: 'Tests gate staging builds; 3 app flavours' },
    ],
    confidential: true,
    featured: true,
    onResume: false,
  },
  {
    slug: 'parcel-operations',
    name: 'Parcel Operations Platform (Web and Mobile)',
    context: 'Pos Malaysia Berhad',
    period: '2026',
    stack: ['Angular 14', 'Nx', 'NgRx', 'Jest', 'Flutter', 'Riverpod', 'Docker', 'Helm', 'GitOps'],
    summary:
      'Shipment administration portal and companion Flutter app for parcel approval, acceptance, bagging, runner handover, returns, reporting and user administration.',
    highlights: [
      'Improved user, team and branch management flows and fixed translation issues across 24 files of the Nx admin portal.',
      'Added Jest test suites for the NgRx authentication store, parcel approval and shared services, with coverage thresholds.',
      'Delivered runner-verification mismatch reporting and handover workflows in the Flutter app, and refactored scan-to-print with tests.',
      'Fixed delivery-analytics status counts on the operations dashboard.',
    ],
    caseStudy: {
      problem:
        'Parcel operations involve many hand-offs between branches, runners and teams. Every hand-off needs verification, and mismatches between expected and scanned parcels must be reported rather than silently accepted.',
      role: 'Developer on both the Angular admin portal and the Flutter operations app.',
      architecture: [
        'Nx monorepo with domain libraries split into feature, UI and data-access layers; NgRx facades separate components from store logic.',
        'Flutter app organised by feature (shipment, consolidation) with models, providers, repositories, services and views.',
        'Docker images built with Kaniko and deployed through GitOps and Helm to Kubernetes.',
      ],
      challenges: [
        {
          title: 'Runner verification mismatches',
          detail:
            'I added a mismatch-report dialog and integrated it into the runner verification and handover workflows, so discrepancies are captured at the point of hand-off.',
        },
        {
          title: 'Testing an untested state layer',
          detail:
            'I wrote specs for login effects, reducers, selectors and facades, the parcel approval component and shared services, and locked in coverage thresholds so coverage cannot regress silently.',
        },
      ],
      outcome: ['Test coverage established for authentication and parcel approval in the admin portal.'],
    },
    flow: [
      { label: 'Web', title: 'Angular + Nx + NgRx', detail: 'Admin portal built from domain libraries' },
      { label: 'Mobile', title: 'Flutter + Riverpod', detail: 'Scanning, bagging and runner handover' },
      { label: 'Delivery', title: 'Kaniko → GitOps → Helm', detail: 'Kubernetes on AWS EKS' },
    ],
    confidential: true,
    featured: true,
    onResume: false,
  },
  {
    slug: 'parcel-sla-serverless',
    name: 'Parcel SLA Serverless API',
    context: 'Personal AWS project',
    period: '2026',
    stack: ['AWS Lambda', 'Node.js', 'Amazon S3', 'DynamoDB', 'API Gateway', 'IAM', 'AWS SAM', 'CloudFormation'],
    summary:
      'Event-driven pipeline that imports a parcel service-level spreadsheet into DynamoDB and serves route queries through a protected REST API.',
    highlights: [
      'Uploading an .xlsx file to an encrypted, private S3 bucket triggers a Lambda that validates 18 columns, normalises values and batch-writes to DynamoDB, retrying unprocessed items with exponential backoff.',
      'Exposes queries through API Gateway with API keys, throttling and a daily quota; the query Lambda uses DynamoDB Query, not Scan, and paginates results.',
      'Defined all infrastructure in AWS SAM with least-privilege IAM scoped to one bucket and one table.',
    ],
    caseStudy: {
      problem:
        'Parcel service-level data arrives as spreadsheets, which other systems cannot query by origin and destination.',
      role: 'Sole developer: design, infrastructure as code, Lambda code, deployment and clean-up.',
      architecture: [
        'S3 upload event (filtered to .xlsx) → import Lambda → DynamoDB on-demand table.',
        'API Gateway (API key, throttling, daily quota) → query Lambda → DynamoDB Query.',
        'S3 bucket blocks public access and uses SSE-S3 encryption.',
        'The import function can only read the bucket and write the table; the query function only has dynamodb:Query.',
      ],
      challenges: [
        {
          title: 'Messy spreadsheet input',
          detail:
            'The parser validates column headers, converts Excel serial dates, normalises city and state casing, skips malformed rows and de-duplicates by key before writing.',
        },
        {
          title: 'Partial batch failures',
          detail:
            'DynamoDB BatchWriteItem can return unprocessed items under load. The importer writes in batches of 25 and retries unprocessed items with exponential backoff, then logs import metrics.',
        },
      ],
      outcome: ['Deployed with AWS SAM, with documented 200, 400 and 403 API behaviour and clean-up steps.'],
    },
    flow: [
      { label: 'Ingest', title: 'S3 → Lambda', detail: '.xlsx upload triggers the import' },
      { label: 'Store', title: 'DynamoDB', detail: 'On-demand table keyed for Query' },
      { label: 'Serve', title: 'API Gateway → Lambda', detail: 'API key, throttling, daily quota' },
    ],
    pipeline: ['S3', 'Lambda', 'DynamoDB', 'API Gateway'],
    // TODO: publish a sanitised copy of the source in its own public repository and add the link here.
    links: [],
    confidential: false,
    featured: true,
    onResume: true,
  },
  {
    slug: 'image-metadata-pipeline',
    name: 'Serverless Image Metadata Pipeline',
    context: 'Personal AWS project',
    period: '2026',
    stack: ['AWS Lambda', 'Node.js', 'AWS SDK v3', 'Amazon S3', 'DynamoDB', 'CloudWatch Logs', 'AWS SAM'],
    summary: 'S3-triggered Lambda that extracts image format, dimensions and size and stores the metadata in DynamoDB.',
    highlights: [
      'Event-driven S3 → Lambda → DynamoDB pipeline defined in AWS SAM.',
      'Structured JSON logging in CloudWatch, used to diagnose an intentionally invalid upload.',
      'Private, encrypted bucket and least-privilege IAM policies.',
    ],
    pipeline: ['S3', 'Lambda', 'DynamoDB'],
    links: [],
    confidential: false,
    featured: false,
    onResume: false,
  },
  {
    slug: 'admin-web-portal',
    name: 'Admin Web Portal',
    context: 'Pos Malaysia Berhad',
    period: '', // TODO: add the year if you want it shown.
    stack: ['React', 'Node.js'],
    summary: 'Administrative portal for configuration, access management, monitoring and analytics.',
    highlights: [
      'Implemented role-based authentication and access control for a multi-level user hierarchy.',
      'Built responsive dashboards, real-time analytics and master-agent and field-agent management.',
    ],
    confidential: true,
    featured: false,
    onResume: true,
  },
  {
    slug: 'agent-web-portal',
    name: 'Agent Web Portal',
    context: 'Pos Malaysia Berhad',
    period: '', // TODO: add the year if you want it shown.
    stack: ['React', 'JavaScript'],
    summary: 'Mobile-responsive field operations platform for task management, activity recording and data synchronisation.',
    highlights: ['Integrated backend synchronisation APIs and built offline-ready components for low-connectivity areas.'],
    confidential: true,
    featured: false,
    onResume: true,
  },
];
