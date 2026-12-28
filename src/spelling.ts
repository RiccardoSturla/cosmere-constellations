/** A word without accents or capitals, so that it can be compared. */
export const plain = (text: string) => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

/** Letters to add, drop, change or swap to turn one word into the other. */
function distance(a: string, b: string): number {
  let [older, old]: number[][] = [[], Array.from({ length: b.length + 1 }, (_, i) => i)];
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    for (let j = 1; j <= b.length; j++) {
      const same = a[i - 1] === b[j - 1];
      row[j] = Math.min(old![j]! + 1, row[j - 1]! + 1, old![j - 1]! + (same ? 0 : 1));
      const swapped = i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1];
      if (swapped) row[j] = Math.min(row[j]!, older![j - 2]! + 1);
    }
    [older, old] = [old, row];
  }
  return old![b.length]!;
}

/** Invented names are easy to get wrong: how far the nearest word is, or nothing if it is another name. */
export function slip(wanted: string, name: string): number | undefined {
  if (wanted.length < 3) return undefined;
  const near = Math.min(
    ...plain(name)
      .split(/[^\p{L}\p{N}]+/u)
      .map((word) => distance(wanted, word)),
  );
  return near <= (wanted.length < 5 ? 1 : 2) ? near : undefined;
}
