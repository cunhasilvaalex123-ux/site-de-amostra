// Busca de comércios pela Google Places API (New) — Text Search.
// Documentação: https://developers.google.com/maps/documentation/places/web-service/text-search

const ENDPOINT = 'https://places.googleapis.com/v1/places:searchText';

const FIELDS = [
  'places.id',
  'places.displayName',
  'places.formattedAddress',
  'places.nationalPhoneNumber',
  'places.internationalPhoneNumber',
  'places.websiteUri',
  'places.rating',
  'places.userRatingCount',
  'places.googleMapsUri',
  'places.businessStatus',
  'places.primaryTypeDisplayName',
  'nextPageToken',
].join(',');

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/** Busca um nicho numa região. A API devolve no máximo 60 resultados (3 páginas de 20). */
export async function searchPlaces({ apiKey, niche, region, max = 60 }) {
  const results = [];
  let pageToken;
  do {
    const body = {
      textQuery: `${niche} em ${region}`,
      languageCode: 'pt-BR',
      regionCode: 'BR',
      pageSize: 20,
      ...(pageToken ? { pageToken } : {}),
    };
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Goog-Api-Key': apiKey,
        'X-Goog-FieldMask': FIELDS,
      },
      body: JSON.stringify(body),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      const msg = data?.error?.message || `HTTP ${res.status}`;
      throw new Error(`Google Places: ${msg}`);
    }
    for (const p of data.places || []) {
      if (p.businessStatus && p.businessStatus !== 'OPERATIONAL') continue; // fechados
      results.push({
        id: p.id,
        name: p.displayName?.text || '(sem nome)',
        address: p.formattedAddress || '',
        phone: p.nationalPhoneNumber || '',
        phoneIntl: p.internationalPhoneNumber || '',
        website: p.websiteUri || '',
        rating: p.rating ?? null,
        reviews: p.userRatingCount ?? 0,
        mapsUrl: p.googleMapsUri || '',
        category: p.primaryTypeDisplayName?.text || niche,
        niche,
        region,
      });
    }
    pageToken = data.nextPageToken;
    if (pageToken) await sleep(1500); // o token demora um pouco para ficar válido
  } while (pageToken && results.length < max);
  return results.slice(0, max);
}
