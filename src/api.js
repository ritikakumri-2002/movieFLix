const BASE_URL = "https://api.imdbapi.dev";

async function fetchJson(path) {
  const response = await fetch(`${BASE_URL}${path}`);
  if (!response.ok) {
    throw new Error(`IMDb API request failed: ${response.status} ${response.statusText}`);
  }
  return response.json();
}

function normalizeTitle(item) {
  const title = item.title || item.name || item.originalTitle || item.primaryTitle || "Untitled";
  const imageUrl = item.image?.url || item.image || item.poster?.url || item.poster || item.cover?.url;
  const id = item.id || item.titleId || item.tconst || title;
  const year = item.year || item.releaseYear || item.startYear || "Unknown";
  const type = String(item.titleType || item.type || "movie").toLowerCase();
  const category = type.includes("video")
    ? "Video Games"
    : type.includes("tv") || type.includes("series")
    ? "TV Shows"
    : "Movies";

  return {
    id,
    name: title,
    year,
    category,
    description: item.plot || item.description || item.summary || item.tagline || "A great title to watch.",
    image: imageUrl || `https://via.placeholder.com/280x420/111111/ffffff?text=${encodeURIComponent(title)}`
  };
}

function normalizeResults(data) {
  const results = data.results || data.titles || data.items || data.itemsList || [];
  return Array.isArray(results) ? results.map(normalizeTitle) : [];
}

export async function getTitles({ page = 1, limit = 50 } = {}) {
  return normalizeResults(await fetchJson(`/titles?page=${page}&limit=${limit}`));
}

export async function getTitleById(titleId) {
  return normalizeTitle(await fetchJson(`/titles/${encodeURIComponent(titleId)}`));
}

export async function batchGetTitles(titleIds) {
  const ids = titleIds.map((id) => encodeURIComponent(id)).join(",");
  return normalizeResults(await fetchJson(`/titles:batchGet?ids=${ids}`));
}

export async function getTitleCredits(titleId) {
  return await fetchJson(`/titles/${encodeURIComponent(titleId)}/credits`);
}

export async function getTitleReleaseDates(titleId) {
  return await fetchJson(`/titles/${encodeURIComponent(titleId)}/releaseDates`);
}

export async function getTitleAkas(titleId) {
  return await fetchJson(`/titles/${encodeURIComponent(titleId)}/akas`);
}

export async function getTitleSeasons(titleId) {
  return await fetchJson(`/titles/${encodeURIComponent(titleId)}/seasons`);
}

export async function getTitleEpisodes(titleId) {
  return await fetchJson(`/titles/${encodeURIComponent(titleId)}/episodes`);
}

export async function getTitleImages(titleId) {
  return await fetchJson(`/titles/${encodeURIComponent(titleId)}/images`);
}

export async function getTitleVideos(titleId) {
  return await fetchJson(`/titles/${encodeURIComponent(titleId)}/videos`);
}

export async function getTitleAwardNominations(titleId) {
  return await fetchJson(`/titles/${encodeURIComponent(titleId)}/awardNominations`);
}

export async function getTitleParentsGuide(titleId) {
  return await fetchJson(`/titles/${encodeURIComponent(titleId)}/parentsGuide`);
}

export async function getTitleCertificates(titleId) {
  return await fetchJson(`/titles/${encodeURIComponent(titleId)}/certificates`);
}

export async function getTitleCompanyCredits(titleId) {
  return await fetchJson(`/titles/${encodeURIComponent(titleId)}/companyCredits`);
}

export async function getTitleBoxOffice(titleId) {
  return await fetchJson(`/titles/${encodeURIComponent(titleId)}/boxOffice`);
}

export async function searchTitles(query, { page = 1, limit = 50 } = {}) {
  return normalizeResults(await fetchJson(`/search/titles?query=${encodeURIComponent(query)}&page=${page}&limit=${limit}`));
}

