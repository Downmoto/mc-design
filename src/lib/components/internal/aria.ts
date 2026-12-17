/** Omit the attribute when no label or description IDs apply. */
export function ariaIds(
  ...ids: (string | null | undefined)[]
): string | undefined {
  return ids.filter(Boolean).join(' ') || undefined;
}
