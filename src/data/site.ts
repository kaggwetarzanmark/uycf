import { ComputerIcon, HealthIcon, Megaphone01Icon } from '@hugeicons/core-free-icons';

export const programs = [
  { title: 'Youth Skilling', text: 'We equip young people with practical, market-ready skills in entrepreneurship, digital literacy, and vocational trades to secure employment, start businesses, and build independent, productive futures.', accent: 'blue', icon: ComputerIcon },
  { title: 'Community Innovations and Interventions', text: 'We support youth-led innovations and community interventions that address local challenges in health, education, environment, and livelihoods through creativity, collaboration, technology, and grassroots action today.', accent: 'green', icon: Megaphone01Icon },
  { title: 'Sustainable Development Solutions', text: 'We promote sustainable practices that protect the environment, improve community wellbeing, and create long-term economic opportunities for children, youth, families, and future generations everywhere together.', accent: 'amber', icon: HealthIcon }
];
export const impactMetrics = [
  { value: '45+', label: 'young people skilled' },
  { value: '120+', label: 'children reached' },
  { value: '6', label: 'community outreaches' }
];
export interface BlogSource {
  id: string;
  title: string;
  url: string;
}

export interface BlogParagraph {
  text: string;
  sourceIds?: string[];
}

export interface BlogSection {
  heading: string;
  paragraphs: BlogParagraph[];
}

export interface BlogPost {
  slug: string;
  category: string;
  date: string;
  title: string;
  text: string;
  image: string;
  imageAlt: string;
  imageWidth: number;
  imageHeight: number;
  body?: BlogSection[];
  sources?: BlogSource[];
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'from-skills-to-work-uganda-youth',
    category: 'Youth skills',
    date: 'December 2026',
    title: 'From skills to work: what Uganda’s youth employment evidence tells us',
    text: 'Training matters, but it works best when it connects to real demand, practical experience and support that helps young people use their skills.',
    image: '/assets/uganda-sewing-training.jpg',
    imageAlt: 'A young woman working at a sewing machine',
    imageWidth: 1024,
    imageHeight: 683,
    body: [
      {
        heading: 'The challenge is bigger than a skills gap',
        paragraphs: [
          {
            text: 'A 2020 World Bank summary of Uganda’s Jobs Strategy reported that about 800,000 young people were reaching working age each year, with the number projected to approach one million annually by 2030. It also described three in five young people as working without pay in household enterprises. These are historical figures reported in 2020, not current estimates; they are useful because they show why job quality and opportunity matter alongside training.',
            sourceIds: ['wb-summary', 'wb-strategy']
          },
          {
            text: 'When work is unpaid or produces very little income, a person may be working without having a reliable route to economic independence. So the question is not only whether a young person has learned a skill. It is also whether there are customers, employers, tools, finance and fair conditions that let that skill become a livelihood.',
            sourceIds: ['wb-strategy']
          }
        ]
      },
      {
        heading: 'Start with demand, not just the course list',
        paragraphs: [
          {
            text: 'The World Bank strategy noted a gap between the number of educated job seekers and demand for skilled, productive workers. Its response was broader than adding courses: it emphasized economic activity that creates jobs and recommended that youth employment programmes prepare participants for the kinds of semi-skilled work employers need.',
            sourceIds: ['wb-summary', 'wb-strategy']
          },
          {
            text: 'For a training provider, this points to a practical first step: listen to local employers, customers and workers before choosing what to teach. A tailoring course, for example, should teach safe and competent machine use, but it should also explore what local buyers need, how a trainee can access equipment and materials, and what the real costs of producing an item are. Those details should be checked locally rather than assumed.'
          }
        ]
      },
      {
        heading: 'Make the bridge from learning to earning',
        paragraphs: [
          {
            text: 'Uganda’s Ministry of Education and Sports publishes the Technical and Vocational Education and Training Act, 2025, alongside related regulations. That formal framework is important, but a law or certificate by itself cannot show whether a particular course leads to work.',
            sourceIds: ['moes-tvet']
          },
          {
            text: 'The International Labour Organization’s Uganda youth country brief examines youth labour markets and the transition from school to work. That transition is where programmes can make training more useful: give learners supervised practice, connect them with employers or experienced mentors, and provide clear next steps for job search, apprenticeships or setting up a small service. This is a programme-design recommendation, not a promise that every participant will get a job.',
            sourceIds: ['ilo-youth']
          }
        ]
      },
      {
        heading: 'Measure what happens after graduation',
        paragraphs: [
          {
            text: 'Enrolment and completion are important, but they do not tell the whole story. Providers can follow up after training to learn whether graduates are using the skill, whether work is paid, what barriers remain and which kinds of support helped. Reporting results by age, gender, disability and location can reveal who is being left out.'
          },
          {
            text: 'The evidence leads to a balanced conclusion: practical skills can widen a young person’s choices, but training alone cannot create a healthy job market. Strong programmes connect learning to local demand, make room for practice and follow the journey beyond the final lesson. That is how a certificate can become one step in a pathway, rather than the end of one.'
          }
        ]
      }
    ],
    sources: [
      {
        id: 'wb-summary',
        title: 'Uganda Jobs Strategy: Creating More Jobs for Uganda’s Youth and Economic Transformation (World Bank, 2020)',
        url: 'https://www.worldbank.org/en/country/uganda/publication/uganda-jobs-strategy-creating-more-jobs-for-ugandas-youth-and-economic-transformation'
      },
      {
        id: 'wb-strategy',
        title: 'Uganda: Jobs Strategy for Inclusive Growth (World Bank)',
        url: 'https://documents.worldbank.org/en/publication/documents-reports/documentdetail/693101582561426416/uganda-jobs-strategy-for-inclusive-growth'
      },
      {
        id: 'ilo-youth',
        title: 'ILO Youth Country Briefs: Uganda (International Labour Organization)',
        url: 'https://www.ilo.org/sites/default/files/wcmsp5/groups/public/@ed_emp/documents/publication/wcms_886465.pdf'
      },
      {
        id: 'moes-tvet',
        title: 'Policies and Regulations: TVET Act 2025 and related regulations (Uganda Ministry of Education and Sports)',
        url: 'https://www.education.go.ug/policies-and-regulations-2/'
      }
    ]
  },
  { slug: 'free-tailoring-class-begins', category: 'Youth skills', date: 'December 2026', title: 'Free tailoring class begins', text: 'Our first group of young people starts practical tailoring training in Kampala.', image: '/assets/uganda-sewing-training.jpg', imageAlt: 'Ugandan woman working at a sewing machine', imageWidth: 1024, imageHeight: 683 },
  { slug: 'youth-health-talk', category: 'Health & wellbeing', date: 'November 2026', title: 'Youth health talk', text: 'An open conversation on mental wellbeing and youth-friendly health services.', image: '/assets/uganda-girls-school.jpg', imageAlt: 'Ugandan student sitting at a computer in a classroom', imageWidth: 768, imageHeight: 1024 },
  { slug: 'community-outreach-for-children', category: 'Community outreach', date: 'October 2026', title: 'Community outreach for children', text: 'Volunteers visit families to share scholastic materials and encouragement.', image: '/assets/uganda-digital-learning.jpg', imageAlt: 'Ugandan students using computers in a school lab', imageWidth: 768, imageHeight: 1024 }
];
