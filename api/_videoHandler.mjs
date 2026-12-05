const FILM_DRIVE_IDS = {
  'film-01': '10Tml2qvGAge6K2anE8X3cOc17lAZG9mi',
  'film-02': '1JLftKOJMdHS7OSZwuoHe_yORwOV_CN7C',
  'film-03': '1W8OnEIV0BCnUfgLEsT2vNC8uWk7IMRHj',
  'film-04': '1AJ7zWUYjinuLss-EdkGE2ssbgJ6r3qIU',
  'film-05': '1BG-CTg-QTykuyeDhtjWolu1qk-8BLJPB',
  'film-06': '1tcBXjNlDx0p-v6bLa1zrviBpcDV8bdgF',
  'film-07': '1X7vj4KehG8Dumt02Ij5-cLWE9-Q7S7Gt',
  'film-08': '1CBw6LL4Z71GX2keWFnsqTyoEoGySjUjp',
  'film-09': '1vHu3Y2FMVGF28Mz59AmP0HIDBRbzY2se',
  'film-10': '1AhjCGrMXV6Frwhsl0jSWYxocYBMv9uLy',
  'film-11': '1hqXFZwWGQzU3j9F9lCMGneq817S6fx35',
};

// Keep single HTTP 206 slices safely beneath Vercel serverless response limits.
const MAX_SLICE_BYTES = 1_800_000;

function readFilmId(req) {
  const queryId = req.query && typeof req.query.id === 'string' ? req.query.id.trim() : '';
  if (queryId) return queryId;

  const url = new URL(req.url || '/', 'http://localhost');
  return (url.searchParams.get('id') || '').trim();
}

function clampByteRange(rangeHeader) {
  if (!rangeHeader || typeof rangeHeader !== 'string') {
    return `bytes=0-${MAX_SLICE_BYTES - 1}`;
  }

  const match = /^bytes=(\d*)-(\d*)$/i.exec(rangeHeader.trim());
  if (!match) {
    return `bytes=0-${MAX_SLICE_BYTES - 1}`;
  }

  const [, startStr, endStr] = match;

  if (!startStr && endStr) {
    const suffix = Number.parseInt(endStr, 10);
    if (!Number.isFinite(suffix) || suffix <= 0) {
      return `bytes=0-${MAX_SLICE_BYTES - 1}`;
    }
    return `bytes=-${Math.min(suffix, MAX_SLICE_BYTES)}`;
  }

  const start = Number.parseInt(startStr || '0', 10);
  if (!Number.isFinite(start) || start < 0) {
    return `bytes=0-${MAX_SLICE_BYTES - 1}`;
  }

  if (endStr) {
    const requestedEnd = Number.parseInt(endStr, 10);
    if (!Number.isFinite(requestedEnd) || requestedEnd < start) {
      return `bytes=${start}-${start + MAX_SLICE_BYTES - 1}`;
    }
    const clampedEnd = Math.min(requestedEnd, start + MAX_SLICE_BYTES - 1);
    return `bytes=${start}-${clampedEnd}`;
  }

  return `bytes=${start}-${start + MAX_SLICE_BYTES - 1}`;
}

function sendJsonError(res, statusCode, message) {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify({ ok: false, error: message }));
}

function setCommonVideoHeaders(res, contentType) {
  res.setHeader(
    'Content-Type',
    contentType && contentType.startsWith('video/') ? contentType : 'video/mp4'
  );
  res.setHeader('Accept-Ranges', 'bytes');
  res.setHeader('Cache-Control', 'public, max-age=3600, s-maxage=3600');
  res.setHeader('Cross-Origin-Resource-Policy', 'same-origin');
  res.setHeader('X-Content-Type-Options', 'nosniff');
}

export async function handleVideoRequest(req, res) {
  const method = (req.method || 'GET').toUpperCase();
  if (method !== 'GET' && method !== 'HEAD') {
    res.setHeader('Allow', 'GET, HEAD');
    sendJsonError(res, 405, 'Method not allowed');
    return;
  }

  const filmId = readFilmId(req);
  const driveId = FILM_DRIVE_IDS[filmId];
  if (!driveId) {
    sendJsonError(res, 404, 'Film stream not found');
    return;
  }

  const isHead = method === 'HEAD';
  const rawRangeHeader =
    typeof req.headers?.range === 'string'
      ? req.headers.range
      : Array.isArray(req.headers?.range)
        ? req.headers.range[0]
        : undefined;
  const upstreamRange = isHead ? 'bytes=0-0' : clampByteRange(rawRangeHeader);
  const upstreamUrl = `https://drive.usercontent.google.com/download?id=${driveId}&export=download&confirm=t`;

  const abortController = new AbortController();
  const onClientAbort = () => abortController.abort();
  if (typeof req.on === 'function') {
    req.on('close', onClientAbort);
  }

  try {
    const upstream = await fetch(upstreamUrl, {
      method: 'GET',
      redirect: 'follow',
      signal: abortController.signal,
      headers: {
        Range: upstreamRange,
        Accept: 'video/mp4,video/*;q=0.9,*/*;q=0.8',
        'User-Agent': 'Mozilla/5.0 (compatible; OxygenFilmsStreamer/1.0)',
      },
    });

    if (upstream.status === 416) {
      const upstreamContentRange = upstream.headers.get('content-range');
      if (upstreamContentRange) {
        res.setHeader('Content-Range', upstreamContentRange);
      }
      upstream.body?.cancel?.().catch(() => {});
      res.statusCode = 416;
      res.end();
      return;
    }

    const upstreamContentType = (upstream.headers.get('content-type') || '').toLowerCase();
    if (!upstream.ok || upstreamContentType.includes('text/html')) {
      upstream.body?.cancel?.().catch(() => {});
      sendJsonError(res, 502, 'Unable to open film stream right now');
      return;
    }

    setCommonVideoHeaders(res, upstreamContentType);

    if (isHead) {
      const contentRange = upstream.headers.get('content-range') || '';
      const totalMatch = /\/(\d+)$/.exec(contentRange);
      if (totalMatch) {
        res.setHeader('Content-Length', totalMatch[1]);
      }
      upstream.body?.cancel?.().catch(() => {});
      res.statusCode = 200;
      res.end();
      return;
    }

    const contentRange = upstream.headers.get('content-range');
    const contentLength = upstream.headers.get('content-length');
    if (contentRange) {
      res.setHeader('Content-Range', contentRange);
    }
    if (contentLength) {
      res.setHeader('Content-Length', contentLength);
    }

    res.statusCode = upstream.status === 206 ? 206 : 200;

    if (!upstream.body) {
      res.end();
      return;
    }

    const reader = upstream.body.getReader();
    try {
      while (!res.destroyed && !res.writableEnded) {
        const { done, value } = await reader.read();
        if (done) break;
        if (!value || value.length === 0) continue;

        const canContinue = res.write(Buffer.from(value.buffer, value.byteOffset, value.byteLength));
        if (!canContinue && !res.destroyed) {
          await new Promise((resolve) => {
            res.once?.('drain', resolve);
            res.once?.('close', resolve);
          });
        }
      }
    } finally {
      reader.releaseLock?.();
    }

    if (!res.destroyed && !res.writableEnded) {
      res.end();
    }
  } catch (err) {
    if (abortController.signal.aborted || err?.name === 'AbortError') {
      if (!res.destroyed && !res.writableEnded) {
        res.end();
      }
      return;
    }
    if (!res.headersSent) {
      sendJsonError(res, 502, 'Video stream temporarily unavailable');
    } else if (!res.destroyed && !res.writableEnded) {
      res.end();
    }
  } finally {
    if (typeof req.off === 'function') {
      req.off('close', onClientAbort);
    }
  }
}
