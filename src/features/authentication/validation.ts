import { z } from 'zod';

export const magicLinkSchema = z.object({
  email: z.string().trim().email('Enter a valid business email address.'),
});

export const registrationSchema = z.object({
  contactName: z.string().trim().min(2, 'Enter a contact name.'),
  businessName: z.string().trim().min(2, 'Enter a business name.'),
  brNumber: z.string().trim().min(3, 'Enter a business registration number.'),
  email: z.string().trim().email('Enter a valid business email address.'),
  phone: z.string().trim().min(7, 'Enter a phone number.'),
  website: z.union([z.literal(''), z.string().url('Enter a valid website URL.')]),
  address: z.string().trim().min(5, 'Enter a business address.'),
});

export type MagicLinkValues = z.infer<typeof magicLinkSchema>;
export type RegistrationValues = z.infer<typeof registrationSchema>;
