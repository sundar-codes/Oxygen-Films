const warmedFilmIds = new Set<string>();

/**
 * Quietly pre-warms the server stream cache for the opening header bytes when a visitor
 * expresses intent to open a specific film (hover, focus, or touch start).
 */
export function warmFilmStream(filmId: string): void {
  if (typeof window === 'undefined' || !filmId || warmedFilmIds.has(filmId)) return;
  warmedFilmIds.add(filmId);

  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 8000);

  void fetch(`/api/video?id=${encodeURIComponent(filmId)}`, {
    method: 'GET',
    headers: { Range: 'bytes=0-1048575' },
    signal: controller.signal,
  })
    .then((res) => {
      if (!res.ok) warmedFilmIds.delete(filmId);
      return res.body?.cancel?.();
    })
    .catch(() => {
      warmedFilmIds.delete(filmId);
    })
    .finally(() => {
      window.clearTimeout(timeout);
    });
}
