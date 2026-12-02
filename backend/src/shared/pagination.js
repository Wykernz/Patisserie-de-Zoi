export function parsePagination(query) {
  const rawPage = Number(query.page) || 1;
  const rawLimit = Number(query.limit) || 20;

  const page = rawPage < 1 ? 1 : rawPage;
  const limit = rawLimit < 1 ? 20 : rawLimit > 100 ? 100 : rawLimit;
  const offset = (page - 1) * limit;

  return { page, limit, offset };
}

export function buildPaginationMeta(page, limit, totalItems) {
  const totalPages = Math.max(1, Math.ceil(totalItems / limit));
  return {
    page,
    limit,
    totalItems,
    totalPages,
  };
}