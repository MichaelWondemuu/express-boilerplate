/**
 * Data Response Format
 * Standard format for API responses with count and data
 */
export class DataResponseFormat {
  constructor(data = [], count = 0) {
    this.count = count;
    this.data = Array.isArray(data) ? data : [data];
  }

  /**
   * Create a response format from data
   * @param {Array|Object} data - Data to wrap
   * @param {number} count - Total count (optional, defaults to data length)
   * @returns {DataResponseFormat}
   */
  static from(data, count = null) {
    const dataArray = Array.isArray(data) ? data : [data];
    const totalCount = count !== null ? count : dataArray.length;
    return new DataResponseFormat(dataArray, totalCount);
  }

  /**
   * Create an empty response
   * @returns {DataResponseFormat}
   */
  static empty() {
    return new DataResponseFormat([], 0);
  }
}

/**
 * Response Query Helper
 * Handles TypeORM query building and returns formatted responses
 * @param {Object} query - Query parameters (count, isPortal, etc.)
 * @param {SelectQueryBuilder} dataQuery - TypeORM SelectQueryBuilder instance
 * @returns {Promise<DataResponseFormat>}
 */
export async function responseQuery(query, dataQuery) {
  const response = new DataResponseFormat();

  // Early return for count-only queries
  if (query?.count) {
    const count = await dataQuery.getCount();
    response.count = count;
    response.data = [];
    return response;
  }

  // Combine data and count fetching
  let items, count;
  
  if (query?.isPortal) {
    // For portal queries, use getRawMany for raw data
    items = await dataQuery.getRawMany();
    count = await dataQuery.getCount();
  } else {
    // Standard query: get entities and count together
    [items, count] = await dataQuery.getManyAndCount();
  }

  response.count = count;
  response.data = items;

  return response;
}

/**
 * Format a simple response (for single item operations)
 * @param {Object} data - Single item data
 * @param {string} message - Optional message
 * @returns {Object}
 */
export function formatResponse(data, message = null) {
  const response = { data };
  if (message) {
    response.message = message;
  }
  return response;
}
