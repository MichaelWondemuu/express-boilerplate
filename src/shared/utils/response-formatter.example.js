/**
 * Example usage of DataResponseFormat and responseQuery
 * 
 * This file demonstrates how to use the response formatter utilities
 */

import { DataResponseFormat, responseQuery, formatResponse } from './response-formatter.js';
import { parseQueryParams, calculatePagination } from './query-parser.js';

/**
 * Example service method using response formatter
 */
export class ExampleService {
  constructor({ repository }) {
    this.repository = repository;
  }

  /**
   * Example: List items with query parameters
   * GET /api/items?count=true
   * GET /api/items?page=1&limit=10
   * GET /api/items?status=active&order=createdAt:DESC
   */
  listItems = async (req) => {
    // Parse query parameters
    const queryParams = parseQueryParams(req);
    
    // Calculate pagination if page/limit provided
    if (queryParams.page && queryParams.limit) {
      const pagination = calculatePagination(queryParams.page, queryParams.limit);
      queryParams.skip = pagination.skip;
      queryParams.take = pagination.take;
    }
    
    // Use repository's query builder method
    return await this.repository.findAllWithQuery(queryParams);
  };

  /**
   * Example: Get single item
   */
  getItem = async (id) => {
    const item = await this.repository.findById(id);
    if (!item) {
      throw new Error('Item not found');
    }
    return formatResponse(item);
  };

  /**
   * Example: Create item
   */
  createItem = async (data) => {
    const item = await this.repository.create(data);
    return formatResponse(item, 'Item created successfully');
  };

  /**
   * Example: Using responseQuery directly with custom query builder
   */
  customQuery = async (req) => {
    const queryParams = parseQueryParams(req);
    const queryBuilder = this.repository.getRepository().createQueryBuilder('entity');
    
    // Add custom conditions
    if (queryParams.search) {
      queryBuilder.where('entity.name LIKE :search', { search: `%${queryParams.search}%` });
    }
    
    // Use responseQuery helper
    return await responseQuery(queryParams, queryBuilder);
  };
}
