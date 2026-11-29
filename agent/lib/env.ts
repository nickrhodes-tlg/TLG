/** Read a required env var or throw a model-friendly error. */
export function requireEnv(name: string): string {
  const value = process.env[name]?.trim();
  if (!value) {
    throw new Error(
      `Missing ${name}. Add it as a project secret, then redeploy or restart eve.`,
    );
  }
  return value;
}

/** Read an optional env var. */
export function optionalEnv(name: string): string | undefined {
  const value = process.env[name]?.trim();
  return value || undefined;
}
