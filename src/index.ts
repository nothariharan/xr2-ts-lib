/** Left-pad s to width n. */
export function kitPad(s: string, n: number): string {
  return s.padStart(n);
}

/** Put s in brackets. */
export function kitWrap(s: string): string {
  return "[" + s + "]";
}

/** Strip spaces. */
export function kitTrim(s: string): string {
  return s.trim();
}

/** Boxed label: calls two helpers in this same repo. */
export function kitBox(s: string): string {
  return kitWrap(kitPad(s, 2));
}
