import { CORE_SOLUTIONS, SERVICES_CATALOG } from './agencyData.js';

export const SITE_ORIGIN = 'https://axonvortex.com';

const DEFAULT_SEO = {
  title:
    'AxonVortex | Digital Marketing, Websites, AI & Connected Growth Systems',
  desc: 'AxonVortex helps businesses attract customers, convert leads, and streamline operations through digital marketing, websites, CRM, workflow automation, and practical AI.'
};

const STATIC_SEO = {
  '/': DEFAULT_SEO,
  '/solutions': {
    title:
      'Digital Growth Solutions | Marketing, AI, Websites, Leads & CRM | AxonVortex',
    desc: 'Explore the 5 connected solution pillars at AxonVortex: Digital Marketing, AI & Automation, Websites & E-Commerce, Lead Generation, and Digital Transformation.'
  },
  '/approach': {
    title:
      'Our Approach | Strategy Before Technology & Practical AI | AxonVortex',
    desc: 'How AxonVortex diagnoses growth bottlenecks and builds connected marketing, website, lead generation, and AI workflow systems around business goals.'
  },
  '/about': {
    title:
      'About AxonVortex | 5+ Years of Digital Marketing, Now Powered by AI',
    desc: '5+ years, ₹5 Cr+ in ad spend and 50+ brands. AxonVortex combines hands-on marketing experience with AI to test faster and scale what works.'
  },
  '/growth-audit': {
    title:
      'Request a Free Digital Growth Audit | Find What Is Holding Growth Back | AxonVortex',
    desc: 'Request a structured diagnostic review of your website, social media, paid ads, lead capture, CRM, and AI workflow opportunities.'
  },
  '/insights': {
    title:
      'Insights, Teardowns & Building in Public | Digital Growth Notes | AxonVortex',
    desc: 'Practical guides, conversion teardowns, AI workflow frameworks, and building-in-public field notes from the AxonVortex team.'
  },
  '/contact': {
    title:
      'Contact AxonVortex | Discuss Your Digital Marketing, Website or AI Project',
    desc: 'Tell AxonVortex about your business, current digital bottleneck, or growth goal to start a practical conversation.'
  }
};

const normalizePath = (path = '/') => path.replace(/\/+$/, '') || '/';

export function getSeoForPath(path = '/') {
  const cleanPath = normalizePath(path);

  if (STATIC_SEO[cleanPath]) {
    return {
      path: cleanPath,
      ...STATIC_SEO[cleanPath]
    };
  }

  if (cleanPath.startsWith('/solutions/')) {
    const solutionId = cleanPath.slice('/solutions/'.length);
    const solution = CORE_SOLUTIONS.find((item) => item.id === solutionId);

    if (solution) {
      return {
        path: cleanPath,
        title: `${solution.title} Solutions | ${solution.tagline} | AxonVortex`,
        desc: `${solution.headline} ${solution.subheadline}`
      };
    }
  }

  if (cleanPath.startsWith('/services/')) {
    const serviceSlug = cleanPath.slice('/services/'.length);
    const service = SERVICES_CATALOG.find(
      (item) => item.slug === serviceSlug
    );

    if (service) {
      return {
        path: cleanPath,
        title: `${service.title} Services | ${service.category} | AxonVortex`,
        desc: `${service.subheadline} ${service.intro}`
      };
    }
  }

  return {
    path: cleanPath,
    ...DEFAULT_SEO
  };
}

export function getCanonicalUrl(path = '/') {
  const cleanPath = normalizePath(path);
  return `${SITE_ORIGIN}${cleanPath === '/' ? '/' : cleanPath}`;
}

export const SEO_ROUTES = [
  ...Object.keys(STATIC_SEO),
  ...CORE_SOLUTIONS.map((solution) => `/solutions/${solution.id}`),
  ...SERVICES_CATALOG.map((service) => `/services/${service.slug}`)
].map((path) => getSeoForPath(path));

