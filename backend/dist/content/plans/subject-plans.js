import { BACKEND_PLANS } from './backend.js';
import { GENERAL_PLANS } from './general.js';
import { parsePlans } from './parse-plans.js';
import { WEB_PLANS } from './web.js';
export const SUBJECT_PLANS = parsePlans(WEB_PLANS + BACKEND_PLANS + GENERAL_PLANS);
//# sourceMappingURL=subject-plans.js.map