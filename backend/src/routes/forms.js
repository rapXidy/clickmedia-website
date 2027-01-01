import { Router } from 'express';
import { z } from 'zod';
import { validate } from '../middleware/validate.js';
import { asyncHandler } from '../utils/AppError.js';
import { sendMail } from '../utils/mailer.js';

const router = Router();
const clean = (max) => z.string().trim().max(max);

const contactSchema = z.object({
  name: clean(100).min(2, 'Enter your name.'),
  email: clean(160).email('Enter a valid email address.'),
  phone: clean(30).optional().default(''),
  service: clean(60).optional().default(''),
  message: clean(3000).min(10, 'Tell us a little more (at least 10 characters).'),
  website: z.string().max(0).optional().default(''), // honeypot: bots fill this in
});

const subscribeSchema = z.object({ email: clean(160).email('Enter a valid email address.'), website: z.string().max(0).optional().default('') });

router.post('/contact', validate(contactSchema), asyncHandler(async (req, res) => {
  const { name, email, phone, service, message, website } = req.body;
  if (website) return res.status(202).json({ ok: true }); // silently drop spam
  await sendMail({
    subject: `New enquiry from ${name}${service ? ` – ${service}` : ''}`,
    replyTo: email,
    text: [
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone || '-'}`,
      `Service: ${service || '-'}`,
      '',
      'Message:',
      message,
    ].join('\n'),
  });
  res.status(201).json({ ok: true });
}));

router.post('/subscribe', validate(subscribeSchema), asyncHandler(async (req, res) => {
  if (req.body.website) return res.status(202).json({ ok: true });
  await sendMail({ subject: 'New newsletter subscriber', replyTo: req.body.email, text: `Subscribe: ${req.body.email}` });
  res.status(201).json({ ok: true });
}));

export default router;
