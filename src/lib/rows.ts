export function pairRows<T>(items: readonly T[], isWide: (item: T) => boolean): T[][] {
  const rows: T[][] = [];
  for (let i = 0; i < items.length; i++) {
    const first = items[i];
    const second = items[i + 1];
    rows.push(i + 1 < items.length && !isWide(first) && !isWide(second) ? [first, items[++i]] : [first]);
  }
  return rows;
}
