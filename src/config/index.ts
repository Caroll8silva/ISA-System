export default {
  port: process.env.PORT || 3000,
  nodeEnv: process.env.NODE_ENV || 'development',
  jwt: {
    secret: process.env.JWT_SECRET || 'default-secret',
    expiresIn: process.env.JWT_EXPIRES_IN || '24h',
  },
  cron: {
    emailFetcher: process.env.CRON_EMAIL_FETCHER || '*/5 * * * *',
    scheduler: process.env.CRON_SCHEDULER || '* * * * *',
  },
  notification: {
    enabled: process.env.NOTIFICATION_ENABLED === 'true',
  },
};
