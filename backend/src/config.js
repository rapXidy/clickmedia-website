import 'dotenv/config';

export const config = {
  env: process.env.NODE_ENV ?? 'development',
  port: Number(process.env.PORT) || 4000,
  corsOrigin: (process.env.CORS_ORIGIN ?? 'http://localhost:5173').split(',').map((s) => s.trim()),
  serveFrontend: process.env.SERVE_FRONTEND === 'true',
  contactTo: process.env.CONTACT_TO ?? 'info@clickmediaproductions.com',
  smtp: {
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT) || 587,
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
    from: process.env.SMTP_FROM ?? 'ClickMedia Website <no-reply@clickmediaproductions.com>',
  },
};
export const isProd = config.env === 'production';
