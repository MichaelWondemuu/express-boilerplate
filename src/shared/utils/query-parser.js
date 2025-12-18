/**
 * Parse query parameters from request
 * Extracts common query parameters for filtering, pagination, and formatting
 * @param {Object} req - Express request object
 * @returns {Object} Parsed query parameters
 */
export function parseQueryParams(req) {
  const query = req.query || {};
  
  return {
    // Count-only query
    count: query.count === 'true' || query.count === true,
    
    // Portal mode (returns raw data)
    isPortal: query.isPortal === 'true' || query.isPortal === true,
    
    // Pagination
    skip: query.skip ? parseInt(query.skip, 10) : undefined,
    take: query.take ? parseInt(query.take, 10) : undefined,
    page: query.page ? parseInt(query.page, 10) : undefined,
    limit: query.limit ? parseInt(query.limit, 10) : undefined,
    
    // Where conditions (from query params)
    where: buildWhereConditions(query),
    
    // Order
    order: buildOrderConditions(query),
    
    // Relations
    relations: query.relations ? (Array.isArray(query.relations) ? query.relations : [query.relations]) : undefined,
    
    // Search
    search: query.search,
    searchFields: query.searchFields ? (Array.isArray(query.searchFields) ? query.searchFields : [query.searchFields]) : undefined
  };
}

/**
 * Build where conditions from query parameters
 * @param {Object} query - Query object
 * @returns {Object} Where conditions
 */
function buildWhereConditions(query) {
  const where = {};
  
  // Extract where conditions (e.g., ?status=active&type=premium)
  // Exclude known query parameters
  const excludeKeys = ['count', 'isPortal', 'skip', 'take', 'page', 'limit', 'order', 'orderBy', 'relations', 'search', 'searchFields', 'sort'];
  
  Object.keys(query).forEach(key => {
    if (!excludeKeys.includes(key) && query[key] !== undefined && query[key] !== null && query[key] !== '') {
      where[key] = query[key];
    }
  });
  
  return Object.keys(where).length > 0 ? where : undefined;
}

/**
 * Build order conditions from query parameters
 * @param {Object} query - Query object
 * @returns {Object} Order conditions
 */
function buildOrderConditions(query) {
  if (query.order || query.orderBy || query.sort) {
    const orderBy = query.order || query.orderBy || query.sort;
    
    if (typeof orderBy === 'string') {
      // Single field: ?order=createdAt:DESC or ?order=createdAt
      const [field, direction] = orderBy.split(':');
      return {
        [field]: direction?.toUpperCase() || 'ASC'
      };
    } else if (typeof orderBy === 'object') {
      // Object: ?order[createdAt]=DESC
      return orderBy;
    }
  }
  
  // Default order
  return { createdAt: 'DESC' };
}

/**
 * Calculate skip and take from page and limit
 * @param {number} page - Page number (1-based)
 * @param {number} limit - Items per page
 * @returns {Object} Object with skip and take
 */
export function calculatePagination(page, limit) {
  if (!page || !limit) {
    return { skip: undefined, take: undefined };
  }
  
  const skip = (page - 1) * limit;
  const take = limit;
  
  return { skip, take };
}
