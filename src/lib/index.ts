/** Barrel unico da camada de logica e infraestrutura. */

export { buildContentSecurityPolicy, createNonce } from "./csp";
export { sendContactEmail, type DeliveryReason, type DeliveryResult } from "./mailer";
export {
  isBrandDisclosable,
  resolveProjectDisclosure,
  resolveProjectList,
} from "./project-disclosure";
export {
  checkRateLimit,
  resetRateLimit,
  resolveClientIp,
  type RateLimitResult,
} from "./rate-limit";
export { isSafeExternalUrl, safeExternalUrl } from "./safe-url";
export { cn, isExternal } from "./utils";
