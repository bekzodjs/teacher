import { BACKEND_PLANS } from './backend.js';
import { GENERAL_PLANS } from './general.js';
import { parsePlans, type Plan } from './parse-plans.js';
import { WEB_PLANS } from './web.js';

/** Har fanning kunma-kun rejasi, `art` bo'yicha. Admin ularni /admin da o'zgartiradi. */
export const SUBJECT_PLANS: Record<string, Plan> = parsePlans(
  WEB_PLANS + BACKEND_PLANS + GENERAL_PLANS,
);
