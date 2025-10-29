export function randomId(): string {
  return "__id" + (Date.now() + Math.random()).toString();
}
