function getPaginationParams(query) {
  const page = Math.max(parseInt(query.page) || 1);
  const limit = Math.min(parseInt(query.limit) || 20, 100);
  const skip = (page - 1) * limit;

  return { page, limit, skip };
}

function getPaginationLinks(req, page, limit, total) {
  const pages = Math.ceil(total / limit);
  const baseUrl = `${req.protocol}://${req.get("host")}${req.baseUrl}${
    req.path
  }`;
  const query = { ...req.query };

  const links = {
    first: `${baseUrl}?${new URLSearchParams({ ...query, page: 1, limit })}`,
    last: `${baseUrl}?${new URLSearchParams({ ...query, page: pages, limit })}`,
    prev:
      page > 1
        ? `${baseUrl}?${new URLSearchParams({
            ...query,
            page: page - 1,
            limit,
          })}`
        : null,
    next:
      page < pages
        ? `${baseUrl}?${new URLSearchParams({
            ...query,
            page: page + 1,
            limit,
          })}`
        : null,
  };

  return links;
}

module.exports = {
  getPaginationParams,
  getPaginationLinks,
};
