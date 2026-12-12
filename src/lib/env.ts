import 'server-only';

export const env = {
  get siteEnv(): 'preview' | 'production' {
    return process.env.SITE_ENV === 'production' ? 'production' : 'preview';
  },
  get newsletterSecret() {
    return process.env.NEWSLETTER_TOKEN_SECRET ?? 'dev-only-secret';
  },
};
