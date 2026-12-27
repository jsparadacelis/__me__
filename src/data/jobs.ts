export type Job = {
  company: string
  years: string
  dates: string
  role: string
  place?: string
  short: string
  description: string
  points: string[]
  tools: string
}

export const jobs: Job[] = [
  {
    company: 'Mercadona Tech',
    years: '2024–now',
    dates: 'October 2024 – now',
    role: 'Product Engineer',
    place: 'Valencia, Spain',
    short: "Mercadona's online grocery shop.",
    description:
      "We build Mercadona's online grocery shop. I take features from design and data modelling through to production, on-call included.",
    points: [
      'Rebuilt how recommendation lists are generated. The p90 went from about 50 seconds to 10, and infrastructure costs dropped 20%.',
      'Built the Bizum payment integration with two other engineers. It handles around 3K orders a day and brought 5% more sales.',
      'Worked on the redesign of delivery and address management, which halved address errors during the summer peak.',
    ],
    tools: 'Python, Django, PostgreSQL, Kubernetes',
  },
  {
    company: 'Bold',
    years: '2023–24',
    dates: 'February 2023 – September 2024',
    role: 'Software Engineer',
    short: 'Card payments and credit for businesses.',
    description:
      'Bold lets businesses take card payments. I was a backend developer on the credit team.',
    points: [
      'Moved more than 4,000 clients from one version of the credit product to the next, from inside the mobile app.',
      'Turned the credit data warehouse into a lakehouse, with more than 20 dbt models the operations teams could actually read.',
      'Added down payments and credit amount changes, so people could ease their debt.',
    ],
    tools: 'AWS Lambda, DynamoDB, dbt',
  },
  {
    company: 'SmartHop',
    years: '2021–23',
    dates: 'August 2021 – February 2023',
    role: 'Data Engineer',
    short: 'Load recommendations for small trucking companies in the US.',
    description:
      'SmartHop recommends loads to small trucking companies in the US.',
    points: [
      'Added caching to APIs that took around 200K requests an hour, which cut both latency and computing costs.',
      'Put 20 applications into one monorepo with shared CI/CD.',
      'Built the ETL behind the models that predicted the US cargo market.',
    ],
    tools: 'FastAPI, Airflow, Snowflake, GCP',
  },
  {
    company: 'Galileo, through Globant',
    years: '2020–21',
    dates: 'September 2020 – August 2021',
    role: 'Fullstack Engineer',
    short: 'Internal configuration tool for a card issuing platform.',
    description:
      'Galileo is an API for card issuing and digital banking. I worked on the internal tool its teams use to configure products.',
    points: [
      'Built the notes feature that tracks product changes and links them to Jira.',
      'Wrote the unit and browser tests for the Angular app and the Flask API.',
    ],
    tools: 'Angular, Flask, OracleDB, Selenium',
  },
  {
    company: 'Liftit',
    years: '2019–20',
    dates: 'February 2019 – September 2020',
    role: 'Software Engineer',
    short: 'Last-mile truck deliveries across Latin America.',
    description:
      'Liftit runs last-mile truck deliveries across Latin America. I connected its platform with clients in Brazil, Ecuador, Chile, Mexico and Colombia.',
    points: [
      'Automated the official paperwork by wrapping SOAP services in a REST API. Something that took 20 minutes by hand went down to about 15 seconds.',
      'Built a service that stored failed client requests and retried them, so fewer of them got lost.',
      'Wrote the first version of the Excel order loader.',
    ],
    tools: 'Django, Flask, FastAPI, RabbitMQ',
  },
]
