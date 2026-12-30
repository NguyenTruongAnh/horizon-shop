/** Page numbers to show; null is a gap: 1 … 4 5 6 … 10. */
export function listPages(current: number, pageCount: number): (number | null)[] {
  const shown = [1, current - 1, current, current + 1, pageCount].filter(
    (page) => page >= 1 && page <= pageCount,
  );
  const pages = [...new Set(shown)].sort((a, b) => a - b);
  return pages.flatMap((page, index) => {
    const previous = pages[index - 1] ?? 0;
    if (page - previous === 2) {
      return [page - 1, page];
    }
    return page - previous > 2 ? [null, page] : [page];
  });
}
