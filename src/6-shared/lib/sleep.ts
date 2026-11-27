/** Simulira kašnjenje mreže dok ne postoji backend. */
export const sleep = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));
