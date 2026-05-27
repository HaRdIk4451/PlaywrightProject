import { generate, createGuardrails } from 'otplib';

/**
 * Generates a TOTP code from the given secret.
 */
export async function generateTotpCode(secret: string): Promise<string> {
  return generate({
    secret,
    guardrails: createGuardrails({ MIN_SECRET_BYTES: 10 }),
  });
}
