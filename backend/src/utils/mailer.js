import nodemailer from 'nodemailer';
import { config, isProd } from '../config.js';
import { AppError } from './AppError.js';

let transport;
const smtpReady = () => Boolean(config.smtp.host && config.smtp.user && config.smtp.pass);

function getTransport() {
  transport ??= nodemailer.createTransport({
    host: config.smtp.host,
    port: config.smtp.port,
    secure: config.smtp.port === 465,
    requireTLS: config.smtp.port === 587,
    auth: { user: config.smtp.user, pass: config.smtp.pass },
  });
  return transport;
}

export async function sendMail({ subject, text, replyTo }) {
  if (!smtpReady()) {
    if (isProd) throw new AppError('Email delivery is not configured. Please call us instead.', 503);
    console.info('[mail:dev] SMTP not configured, message logged only:\n', { subject, replyTo, text });
    return;
  }
  try {
    await getTransport().sendMail({ from: config.smtp.from, to: config.contactTo, subject, text, replyTo });
  } catch (err) {
    console.error('[mail] delivery failed:', err.message);
    throw new AppError('We could not send your message right now. Please try again later.', 502);
  }
}
