'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Mail } from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';

import GoldButton from '@/components/ui/GoldButton/GoldButton';
import { contactSchema, type ContactPayload } from '@/lib/validate';

import styles from './ContactForm.module.scss';

const accessKey =
  process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? '1dfb9d7e-eba2-4c00-ae9b-1b9b801ae0e1';

const projectOptions = [
  { value: 'full-home', label: 'Full Home Interior' },
  { value: 'hall', label: 'Living Room / Hall' },
  { value: 'bedroom', label: 'Bedroom' },
  { value: 'kitchen', label: 'Modular Kitchen' },
  { value: 'entrance', label: 'Entrance / Foyer' },
  { value: 'other', label: 'Other / Not Sure Yet' },
] as const;

const budgetOptions = [
  { value: 'under-5l', label: 'Under ₹5 Lakhs' },
  { value: '5l-10l', label: '₹5 – ₹10 Lakhs' },
  { value: '10l-20l', label: '₹10 – ₹20 Lakhs' },
  { value: 'above-20l', label: 'Above ₹20 Lakhs' },
  { value: 'not-sure', label: 'Not Sure Yet' },
] as const;

function FieldError({ message }: { message?: string }) {
  return (
    <AnimatePresence>
      {message ? (
        <motion.p
          className={styles.error}
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
        >
          {message}
        </motion.p>
      ) : null}
    </AnimatePresence>
  );
}

function FieldShell({
  label,
  value,
  children,
}: {
  label: string;
  value: string | undefined;
  children: React.ReactNode;
}) {
  const floating = Boolean(value && value.length > 0);

  return (
    <div className={`${styles.field} ${floating ? styles.floating : ''}`}>
      {children}
      <label>{label}</label>
    </div>
  );
}

export default function ContactForm() {
  const [serverError, setServerError] = useState('');
  const [submittedName, setSubmittedName] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isSubmitSuccessful },
    watch,
    reset,
  } = useForm<ContactPayload>({
    resolver: zodResolver(contactSchema),
    mode: 'onBlur',
    defaultValues: {
      name: '',
      email: '',
      projectType: 'full-home',
      budget: 'under-5l',
      message: '',
      honeypot: '',
    },
  });

  const values = watch();

  const onSubmit = handleSubmit(async (data) => {
    try {
      setServerError('');
      const formData = new FormData();
      formData.append('access_key', accessKey);
      formData.append('name', data.name);
      formData.append('email', data.email);
      formData.append('project_type', data.projectType);
      formData.append('budget', data.budget);
      formData.append('message', data.message);

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      });

      const result = (await response.json()) as {
        success: boolean;
        error?: string;
        message?: string;
      };

      if (!response.ok || !result.success) {
        setServerError(result.error ?? result.message ?? 'Unable to submit the form right now.');
        return;
      }

      setSubmittedName(data.name);
      window.setTimeout(() => {
        reset();
        setSubmittedName('');
      }, 4000);
    } catch {
      setServerError('Unable to submit the form right now.');
    }
  });

  return (
    <div className={styles.card}>
      <form className={styles.form} onSubmit={onSubmit}>
        <FieldShell label="Full Name" value={values.name}>
          <input {...register('name')} />
        </FieldShell>
        <FieldError message={errors.name?.message} />

        <FieldShell label="Email Address" value={values.email}>
          <input {...register('email')} type="email" />
        </FieldShell>
        <FieldError message={errors.email?.message} />

        <FieldShell label="Project Type" value={values.projectType}>
          <select {...register('projectType')}>
            {projectOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </FieldShell>
        <FieldError message={errors.projectType?.message} />

        <FieldShell label="Budget Range" value={values.budget}>
          <select {...register('budget')}>
            {budgetOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </FieldShell>
        <FieldError message={errors.budget?.message} />

        <FieldShell label="Message" value={values.message}>
          <textarea {...register('message')} rows={5} />
        </FieldShell>
        <FieldError message={errors.message?.message} />

        <input {...register('honeypot')} tabIndex={-1} aria-hidden="true" className={styles.honeypot} />

        <GoldButton
          type="submit"
          loading={isSubmitting}
          disabled={isSubmitting}
          className={`${styles.submit} ${isSubmitSuccessful ? styles.successButton : ''}`}
        >
          {isSubmitting ? 'Sending...' : isSubmitSuccessful ? 'Message Sent!' : 'Send Message'}
        </GoldButton>

        {serverError ? <p className={styles.serverError}>{serverError}</p> : null}
      </form>

      <AnimatePresence>
        {isSubmitSuccessful && submittedName ? (
          <motion.div
            className={styles.successCard}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
          >
            <CheckCircle2 size={28} />
            <h3>Thank you, {submittedName}!</h3>
            <p>We&apos;ve received your message and will be in touch within 24 hours.</p>
            <a href="mailto:riteshvishwakarma.work@gmail.com">
              <Mail size={16} />
              riteshvishwakarma.work@gmail.com
            </a>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
