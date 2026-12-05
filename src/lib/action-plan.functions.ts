import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';
import { masterclassTracks } from '@/content/masterclass';

export const actionPlanInput = z.object({
  full_name: z.string().trim().min(1, 'Please enter your name').max(120),
  email: z.string().trim().email('Please enter a valid email').max(255),
  company_name: z.string().trim().min(1, 'Please enter your company').max(160),
  challenge: z.string().trim().min(20, 'Tell us a little more (at least 20 characters)').max(3000),
});

export type ActionPlan = {
  headline: string;
  diagnosis: string;
  human: string[];
  ai: string[];
  hardware: string[];
  lessons: { title: string; why: string }[];
  week1: string[];
  day30: string[];
};

const planSchema = {
  type: 'object',
  additionalProperties: false,
  required: ['headline', 'diagnosis', 'human', 'ai', 'hardware', 'lessons', 'week1', 'day30'],
  properties: {
    headline: { type: 'string' },
    diagnosis: { type: 'string' },
    human: { type: 'array', items: { type: 'string' } },
    ai: { type: 'array', items: { type: 'string' } },
    hardware: { type: 'array', items: { type: 'string' } },
    lessons: { type: 'array', items: { type: 'object', additionalProperties: false, required: ['title', 'why'], properties: { title: { type: 'string' }, why: { type: 'string' } } } },
    week1: { type: 'array', items: { type: 'string' } },
    day30: { type: 'array', items: { type: 'string' } },
  },
} as const;

const curriculum = masterclassTracks.flatMap((t) => t.lessons.map((l) => `- ${t.label} › ${l.title}: ${l.summary}`)).join('\n');

const instructions = `You are the strategy engine for Dr. Nate Schott, co-founder of AreteX, keynote speaker on motivation, AI and business. He scaled 38 locations nationwide, rebuilt after a federal crucible, and teaches the Human Operating System and the Human + AI + Hardware architecture: humans own judgement, values and relationships; AI multiplies cognition and workflows; hardware (devices, sensors, physical systems, workspaces) makes it real.
Write a practical, specific action plan for the founder's challenge. Be direct, motivating and concrete. 3-5 items per pillar, 3-5 quick wins each for week 1 and day 30. Recommend 2-3 lessons ONLY from this masterclass curriculum, using their exact titles:
${curriculum}
Never mention dentistry, medical practices or clinics. No markdown.`;

export const generateActionPlan = createServerFn({ method: 'POST' })
  .inputValidator((d: unknown) => actionPlanInput.parse(d))
  .handler(async ({ data }): Promise<{ plan: ActionPlan } | { error: string }> => {
    const { generateResponse, GatewayError } = await import('@lovable.dev/ai-gateway');
    let plan: ActionPlan;
    try {
      const res = await generateResponse({
        model: 'openai/gpt-6-astra',
        instructions,
        input: [{ role: 'user', content: `Company: ${data.company_name}\nChallenge: ${data.challenge}` }],
        text: { format: { type: 'json_schema', name: 'action_plan', strict: true, schema: planSchema } },
      });
      const text = res.output
        .flatMap((o) => (o.type === 'message' ? o.content : []))
        .map((c) => (c.type === 'output_text' ? c.text : ''))
        .join('');
      plan = JSON.parse(text) as ActionPlan;
    } catch (e) {
      console.error('action plan generation failed', e instanceof GatewayError ? e.code : e);
      return { error: 'We could not generate your plan right now. Please try again in a moment.' };
    }
    try {
      const { supabaseAdmin } = await import('@/integrations/supabase/client.server');
      await supabaseAdmin.from('action_plan_leads').insert({ ...data, plan: plan as never });
    } catch (e) {
      console.error('lead save failed', e);
    }
    return { plan };
  });
