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

const IS_VERCEL = Boolean(typeof process !== 'undefined' && process.env && process.env.VERCEL);

// Stay under Vercel's 4.5MB serverless body limit while maximizing chunk size to minimize Drive roundtrips.
const MAX_SLICE_BYTES = IS_VERCEL ? 3_900_000 : 12_000_000;
const PREFETCH_SLICE_BYTES = IS_VERCEL ? 3_800_000 : 8_000_000;
const MAX_CACHE_ENTRY_BYTES = IS_VERCEL ? 4_000_000 : 12_500_000;
const MAX_TOTAL_CACHE_BYTES = IS_VERCEL ? 20_000_000 : 84_000_000;
const CACHE_TTL_MS = 10 * 60 * 1000;

/** @type {Map<string, { start: number; end: number; totalLength: number; contentType: string; buffer: Buffer; cachedAt: number }>} */
const sliceCache = new Map();
/** @type {Map<string, Promise<any>>} */
const inFlightPrefetches = new Map();
/** @type {Map<string, number>} */
const totalLengthByFilm = new Map();

let currentCacheBytes = 0;

function readFilmId(req) {
  const queryId = req.query && typeof req.query.id === 'string' ? req.query.id.trim() : '';
  if (queryId) return queryId;

  const url = new URL(req.url || '/', 'http://localhost');
  return (url.searchParams.get('id') || '').trim();
}

function parseRangeRequest(rangeHeader) {
  if (!rangeHeader || typeof rangeHeader !== 'string') {
    return { kind: 'span', start: 0, requestedEnd: null };
  }

  const match = /^bytes=(\d*)-(\d*)$/i.exec(rangeHeader.trim());
  if (!match) {
    return { kind: 'span', start: 0, requestedEnd: null };
  }

  const [, startStr, endStr] = match;

  if (!startStr && endStr) {
    const suffix = Number.parseInt(endStr, 10);
    if (!Number.isFinite(suffix) || suffix <= 0) {
      return { kind: 'span', start: 0, requestedEnd: null };
    }
    return { kind: 'suffix', suffix: Math.min(suffix, MAX_SLICE_BYTES) };
  }

  const start = Number.parseInt(startStr || '0', 10);
  if (!Number.isFinite(start) || start < 0) {
    return { kind: 'span', start: 0, requestedEnd: null };
  }

  if (endStr) {
    const requestedEnd = Number.parseInt(endStr, 10);
    if (!Number.isFinite(requestedEnd) || requestedEnd < start) {
      return { kind: 'span', start, requestedEnd: null };
    }
    return { kind: 'span', start, requestedEnd };
  }

  return { kind: 'span', start, requestedEnd: null };
}

function buildClampedRangeString(parsedRange, isHead) {
  if (isHead) return { header: 'bytes=0-0', start: 0, end: 0 };
  if (parsedRange.kind === 'suffix') {
    return { header: `bytes=-${parsedRange.suffix}`, start: -1, end: -1 };
  }
  const start = parsedRange.start;
  const maxAllowedEnd = start + MAX_SLICE_BYTES - 1;
  const end =
    parsedRange.requestedEnd !== null
      ? Math.min(parsedRange.requestedEnd, maxAllowedEnd)
      : maxAllowedEnd;
  return { header: `bytes=${start}-${end}`, start, end };
}

function pruneExpiredCache(now = Date.now()) {
  for (const [key, entry] of sliceCache.entries()) {
    if (now - entry.cachedAt > CACHE_TTL_MS) {
      currentCacheBytes -= entry.buffer.byteLength;
      sliceCache.delete(key);
    }
  }
}

function storeSliceInCache(filmId, start, end, totalLength, contentType, buffer) {
  if (!buffer || buffer.byteLength === 0 || buffer.byteLength > MAX_CACHE_ENTRY_BYTES) {
    return;
  }
  pruneExpiredCache();

  const key = `${filmId}:${start}-${end}`;
  if (sliceCache.has(key)) {
    const prev = sliceCache.get(key);
    currentCacheBytes -= prev.buffer.byteLength;
    sliceCache.delete(key);
  }

  while (currentCacheBytes + buffer.byteLength > MAX_TOTAL_CACHE_BYTES && sliceCache.size > 0) {
    const oldestKey = sliceCache.keys().next().value;
    const oldest = sliceCache.get(oldestKey);
    if (oldest) currentCacheBytes -= oldest.buffer.byteLength;
    sliceCache.delete(oldestKey);
  }

  sliceCache.set(key, {
    start,
    end,
    totalLength,
    contentType,
    buffer,
    cachedAt: Date.now(),
  });
  currentCacheBytes += buffer.byteLength;
}

function findCachedSubrange(filmId, reqStart, reqEnd) {
  const now = Date.now();
  const prefix = `${filmId}:`;

  for (const [key, entry] of sliceCache.entries()) {
    if (!key.startsWith(prefix)) continue;
    if (now - entry.cachedAt > CACHE_TTL_MS) continue;
    if (reqStart >= entry.start && reqStart <= entry.end) {
      // Touch LRU order cleanly
      sliceCache.delete(key);
      sliceCache.set(key, entry);

      const sliceEnd =
        reqEnd !== null ? Math.min(reqEnd, entry.end) : entry.end;
      const offsetStart = reqStart - entry.start;
      const offsetEnd = sliceEnd - entry.start + 1;
      return {
        start: reqStart,
        end: sliceEnd,
        totalLength: entry.totalLength,
        contentType: entry.contentType,
        buffer: entry.buffer.subarray(offsetStart, offsetEnd),
      };
    }
  }
  return null;
}

function findMatchingInFlight(filmId, reqStart) {
  const prefix = `${filmId}:`;
  for (const [key, promise] of inFlightPrefetches.entries()) {
    if (!key.startsWith(prefix)) continue;
    const span = key.slice(prefix.length).split('-');
    const s = Number.parseInt(span[0], 10);
    const e = Number.parseInt(span[1], 10);
    if (Number.isFinite(s) && Number.isFinite(e) && reqStart >= s && reqStart <= e) {
      return { key, start: s, end: e, promise };
    }
  }
  return null;
}

function upstreamDriveUrl(driveId) {
  return `https://drive.usercontent.google.com/download?id=${driveId}&export=download&confirm=t`;
}

function prefetchNextSlice(filmId, driveId, nextStart) {
  if (!Number.isFinite(nextStart) || nextStart < 0) return;
  const knownTotal = totalLengthByFilm.get(filmId);
  if (typeof knownTotal === 'number' && nextStart >= knownTotal) return;

  const end =
    typeof knownTotal === 'number'
      ? Math.min(knownTotal - 1, nextStart + PREFETCH_SLICE_BYTES - 1)
      : nextStart + PREFETCH_SLICE_BYTES - 1;

  if (findCachedSubrange(filmId, nextStart, nextStart + 1024)) return;
  if (findMatchingInFlight(filmId, nextStart)) return;

  const key = `${filmId}:${nextStart}-${end}`;
  const job = (async () => {
    try {
      const upstream = await fetch(upstreamDriveUrl(driveId), {
        method: 'GET',
        redirect: 'follow',
        headers: {
          Range: `bytes=${nextStart}-${end}`,
          Accept: 'video/mp4,video/*;q=0.9,*/*;q=0.8',
          'User-Agent': 'Mozilla/5.0 (compatible; OxygenFilmsStreamer/1.0)',
        },
      });
      const ct = (upstream.headers.get('content-type') || '').toLowerCase();
      if (!upstream.ok || ct.includes('text/html')) {
        upstream.body?.cancel?.().catch(() => {});
        return null;
      }

      const contentRange = upstream.headers.get('content-range') || '';
      const rangeMatch = /^bytes\s+(\d+)-(\d+)\/(\d+|\*)$/i.exec(contentRange);
      const actualStart = rangeMatch ? Number.parseInt(rangeMatch[1], 10) : nextStart;
      const actualEnd = rangeMatch ? Number.parseInt(rangeMatch[2], 10) : end;
      const actualTotal =
        rangeMatch && rangeMatch[3] !== '*' ? Number.parseInt(rangeMatch[3], 10) : 0;

      if (actualTotal > 0) {
        totalLengthByFilm.set(filmId, actualTotal);
      }

      const arrBuf = await upstream.arrayBuffer();
      const buf = Buffer.from(arrBuf);
      storeSliceInCache(filmId, actualStart, actualEnd, actualTotal, ct || 'video/mp4', buf);
      return { start: actualStart, end: actualEnd, totalLength: actualTotal, contentType: ct || 'video/mp4', buffer: buf };
    } catch {
      return null;
    } finally {
      inFlightPrefetches.delete(key);
    }
  })();

  inFlightPrefetches.set(key, job);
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
  res.setHeader('Cache-Control', 'public, max-age=3600, s-maxage=86400');
  res.setHeader('Vary', 'Range');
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
  const parsedRange = parseRangeRequest(rawRangeHeader);
  const upstreamRange = buildClampedRangeString(parsedRange, isHead);

  if (isHead) {
    const knownTotal = totalLengthByFilm.get(filmId);
    if (typeof knownTotal === 'number' && knownTotal > 0) {
      setCommonVideoHeaders(res, 'video/mp4');
      res.setHeader('Content-Length', String(knownTotal));
      res.statusCode = 200;
      res.end();
      return;
    }
  }

  // 1. Check in-memory slice cache on normal forward GET ranges
  if (!isHead && parsedRange.kind === 'span') {
    const hit = findCachedSubrange(filmId, parsedRange.start, parsedRange.requestedEnd);
    if (hit) {
      setCommonVideoHeaders(res, hit.contentType);
      if (hit.totalLength > 0) {
        res.setHeader('Content-Range', `bytes ${hit.start}-${hit.end}/${hit.totalLength}`);
      }
      res.setHeader('Content-Length', String(hit.buffer.byteLength));
      res.statusCode = 206;
      res.end(hit.buffer);

      if (hit.end - hit.start >= 250_000) {
        prefetchNextSlice(filmId, driveId, hit.end + 1);
      }
      return;
    }

    // 2. Coalesce with an already running prefetch covering this exact start offset
    const inflight = findMatchingInFlight(filmId, parsedRange.start);
    if (inflight) {
      const resolved = await inflight.promise;
      if (resolved && !res.destroyed && !res.writableEnded) {
        const subHit = findCachedSubrange(filmId, parsedRange.start, parsedRange.requestedEnd);
        if (subHit) {
          setCommonVideoHeaders(res, subHit.contentType);
          if (subHit.totalLength > 0) {
            res.setHeader('Content-Range', `bytes ${subHit.start}-${subHit.end}/${subHit.totalLength}`);
          }
          res.setHeader('Content-Length', String(subHit.buffer.byteLength));
          res.statusCode = 206;
          res.end(subHit.buffer);

          if (subHit.end - subHit.start >= 250_000) {
            prefetchNextSlice(filmId, driveId, subHit.end + 1);
          }
          return;
        }
      }
    }
  }

  const abortController = new AbortController();
  const onClientAbort = () => abortController.abort();
  if (typeof req.on === 'function') {
    req.on('close', onClientAbort);
  }

  try {
    const upstream = await fetch(upstreamDriveUrl(driveId), {
      method: 'GET',
      redirect: 'follow',
      signal: abortController.signal,
      headers: {
        Range: upstreamRange.header,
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

    const contentRange = upstream.headers.get('content-range') || '';
    const rangeMatch = /^bytes\s+(\d+)-(\d+)\/(\d+|\*)$/i.exec(contentRange);
    const totalNum =
      rangeMatch && rangeMatch[3] !== '*' ? Number.parseInt(rangeMatch[3], 10) : 0;
    if (totalNum > 0) {
      totalLengthByFilm.set(filmId, totalNum);
    }

    if (isHead) {
      if (totalNum > 0) {
        res.setHeader('Content-Length', String(totalNum));
      }
      upstream.body?.cancel?.().catch(() => {});
      res.statusCode = 200;
      res.end();
      return;
    }

    const contentLength = upstream.headers.get('content-length');
    if (contentRange) {
      res.setHeader('Content-Range', contentRange);
    }
    if (contentLength) {
      res.setHeader('Content-Length', contentLength);
    }

    const actualStart = rangeMatch ? Number.parseInt(rangeMatch[1], 10) : upstreamRange.start;
    const actualEnd = rangeMatch ? Number.parseInt(rangeMatch[2], 10) : upstreamRange.end;

    // Immediately trigger background lookahead for the next sequential slice while streaming this one
    if (rangeMatch && actualEnd - actualStart >= 250_000) {
      prefetchNextSlice(filmId, driveId, actualEnd + 1);
    }

    res.statusCode = upstream.status === 206 ? 206 : 200;

    if (!upstream.body) {
      res.end();
      return;
    }

    const collectedChunks = [];
    let collectedBytes = 0;
    const shouldCacheStreamed =
      rangeMatch &&
      actualStart >= 0 &&
      actualEnd - actualStart + 1 <= MAX_CACHE_ENTRY_BYTES;

    const reader = upstream.body.getReader();
    try {
      while (!res.destroyed && !res.writableEnded) {
        const { done, value } = await reader.read();
        if (done) break;
        if (!value || value.length === 0) continue;

        const chunkBuf = Buffer.from(value.buffer, value.byteOffset, value.byteLength);
        if (shouldCacheStreamed && collectedBytes + chunkBuf.byteLength <= MAX_CACHE_ENTRY_BYTES) {
          collectedChunks.push(chunkBuf);
          collectedBytes += chunkBuf.byteLength;
        }

        const canContinue = res.write(chunkBuf);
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

    if (
      shouldCacheStreamed &&
      collectedBytes === actualEnd - actualStart + 1 &&
      collectedBytes > 0
    ) {
      storeSliceInCache(
        filmId,
        actualStart,
        actualEnd,
        totalNum,
        upstreamContentType || 'video/mp4',
        Buffer.concat(collectedChunks)
      );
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
