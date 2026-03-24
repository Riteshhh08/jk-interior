import { NextRequest, NextResponse } from 'next/server';

import { contactSchema } from '@/lib/validate';

const accessKey =
  process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? '1dfb9d7e-eba2-4c00-ae9b-1b9b801ae0e1';

const projectLabels = {
  'full-home': 'Full Home Interior',
  hall: 'Living Room / Hall',
  bedroom: 'Bedroom',
  kitchen: 'Modular Kitchen',
  entrance: 'Entrance / Foyer',
  other: 'Other / Not Sure Yet',
} as const;

const budgetLabels = {
  'under-5l': 'Under ₹5 Lakhs',
  '5l-10l': '₹5 – ₹10 Lakhs',
  '10l-20l': '₹10 – ₹20 Lakhs',
  'above-20l': 'Above ₹20 Lakhs',
  'not-sure': 'Not Sure Yet',
} as const;

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as unknown;
    const result = contactSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { success: false, error: 'Validation failed', issues: result.error.flatten() },
        { status: 400 },
      );
    }

    if (result.data.honeypot) {
      return NextResponse.json({ success: true });
    }

    const payload = new FormData();
    payload.append('access_key', accessKey);
    payload.append('subject', `New JK Interior enquiry from ${result.data.name}`);
    payload.append('from_name', 'JK Interior Website');
    payload.append('name', result.data.name);
    payload.append('email', result.data.email);
    payload.append('message', result.data.message);
    payload.append('project_type', projectLabels[result.data.projectType]);
    payload.append('budget', budgetLabels[result.data.budget]);

    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      body: payload,
    });

    const data = (await response.json()) as { success?: boolean; message?: string };

    if (!response.ok || !data.success) {
      return NextResponse.json(
        {
          success: false,
          error: data.message ?? 'Unable to submit the form right now.',
        },
        { status: 500 },
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Thank you. Your message has been sent successfully.',
    });
  } catch (error) {
    console.error('[contact route]', error);

    return NextResponse.json(
      { success: false, error: 'Something went wrong. Please email us directly.' },
      { status: 500 },
    );
  }
}
