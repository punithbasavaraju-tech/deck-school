import { parseProgress, type UserProgress } from '../progress/progress';

const START = 'DECKSCHOOL1:';

/** Progress as one line of text, to copy to another device. */
export function toCode(progress: UserProgress): string {
  return START + JSON.stringify(progress);
}

/** Reads a copied code. Undefined when the text is something else or was cut short. */
export function fromCode(text: string): UserProgress | undefined {
  const code = text.trim();
  if (!code.startsWith(START)) return undefined;
  try {
    return parseProgress(JSON.parse(code.slice(START.length)));
  } catch {
    return undefined;
  }
}
