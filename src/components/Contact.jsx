import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import emailjs from '@emailjs/browser'
import { motion } from 'framer-motion'
import { toast } from 'sonner'
import { CONTACT } from '../data/portfolioData'
import BracketButton from './ui/BracketButton'
import Divider from './ui/Divider'
import SectionHeading from './ui/SectionHeading'

const contactSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name (at least 2 characters).'),
  email: z.string().trim().email('Please enter a valid email address.'),
  phone: z
    .string()
    .trim()
    .optional()
    .refine(
      (val) => !val || /^[+\d\s\-()]{7,20}$/.test(val),
      'Please enter a valid phone number.'
    ),
  message: z
    .string()
    .trim()
    .min(10, 'Please enter a message (at least 10 characters).'),
})

export default function Contact() {
  const [submitting, setSubmitting] = useState(false)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      message: '',
    },
  })

  const onSubmit = async (values) => {
    const sheetWebhookUrl = import.meta.env.VITE_GOOGLE_SHEET_WEBHOOK_URL?.trim()
    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim()
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim()
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim()

    setSubmitting(true)
    try {
      if (sheetWebhookUrl) {
        const body = new URLSearchParams({
          name: values.name,
          email: values.email,
          phone: values.phone || 'Not provided',
          message: values.message,
        })

        // Google Apps Script Web Apps do not return CORS headers for cross-origin POSTs;
        // mode: 'no-cors' sends the form-encoded payload reliably without preflight errors.
        await fetch(sheetWebhookUrl, {
          method: 'POST',
          mode: 'no-cors',
          body,
        })

        toast.success('Message sent! Your submission has been saved to Google Sheets.')
      } else if (serviceId && templateId && publicKey) {
        await emailjs.send(
          serviceId,
          templateId,
          {
            from_name: values.name,
            from_email: values.email,
            phone: values.phone || 'Not provided',
            message: values.message,
          },
          publicKey
        )
        toast.success('Message sent! Thank you for reaching out.')
      } else {
        toast.info(
          'Form validated! Deploy google-apps-script/Code.gs and paste its Web App URL into VITE_GOOGLE_SHEET_WEBHOOK_URL in .env to save to Google Sheets.'
        )
      }
      reset()
    } catch {
      toast.error('Failed to send message. Please try again later.')
    } finally {
      setSubmitting(false)
    }
  }

  const inputBase =
    'w-full bg-transparent border-l-[5px] border-b-[5px] border-black px-4 py-3 font-montserrat text-sm font-semibold tracking-[0.04em] text-black placeholder:text-input-muted placeholder:font-bold placeholder:tracking-[0.08em] focus:outline-none focus:border-neutral-600 transition-colors'

  return (
    <section
      id="contact"
      className="bg-radial-soft py-20 sm:py-28"
    >
      <div className="mx-auto max-w-3xl px-6 text-center sm:px-10">
        <SectionHeading>{CONTACT.heading}</SectionHeading>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="mx-auto mt-10 max-w-2xl text-sm leading-relaxed text-neutral-800 sm:text-[15px]"
        >
          {CONTACT.description}
        </motion.p>

        <Divider className="mt-12 sm:mt-16" />

        <motion.form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.12 }}
          className="mx-auto mt-14 max-w-[609px] space-y-8 text-left sm:mt-16"
        >
          <div>
            <label htmlFor="contact-name" className="sr-only">
              Enter your name
            </label>
            <input
              id="contact-name"
              type="text"
              placeholder="ENTER YOUR NAME*"
              aria-invalid={Boolean(errors.name)}
              className={inputBase}
              {...register('name')}
            />
            {errors.name && (
              <p className="mt-1.5 font-montserrat text-xs font-medium text-red-700">
                {errors.name.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="contact-email" className="sr-only">
              Enter your email
            </label>
            <input
              id="contact-email"
              type="email"
              placeholder="ENTER YOUR EMAIL*"
              aria-invalid={Boolean(errors.email)}
              className={inputBase}
              {...register('email')}
            />
            {errors.email && (
              <p className="mt-1.5 font-montserrat text-xs font-medium text-red-700">
                {errors.email.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="contact-phone" className="sr-only">
              Phone number
            </label>
            <input
              id="contact-phone"
              type="tel"
              placeholder="PHONE NUMBER"
              aria-invalid={Boolean(errors.phone)}
              className={inputBase}
              {...register('phone')}
            />
            {errors.phone && (
              <p className="mt-1.5 font-montserrat text-xs font-medium text-red-700">
                {errors.phone.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="contact-message" className="sr-only">
              Your message
            </label>
            <textarea
              id="contact-message"
              rows={5}
              placeholder="YOUR MESSAGE*"
              aria-invalid={Boolean(errors.message)}
              className={`${inputBase} resize-none`}
              {...register('message')}
            />
            {errors.message && (
              <p className="mt-1.5 font-montserrat text-xs font-medium text-red-700">
                {errors.message.message}
              </p>
            )}
          </div>

          <div className="pt-4 text-center">
            <BracketButton type="submit" disabled={submitting} className="px-14 py-3">
              {submitting ? 'SENDING...' : CONTACT.submitLabel}
            </BracketButton>
          </div>
        </motion.form>
      </div>
    </section>
  )
}
