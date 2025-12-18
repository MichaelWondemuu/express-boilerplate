import { DataResponseFormat, responseQuery } from '../utils/response-formatter.js';

/**
 * Base Repository Interface/Abstract Class
 * Provides common CRUD operations for all repositories
 */
export class BaseRepository {
  constructor({ AppDataSource, Entity }) {
    if (!AppDataSource) {
      throw new Error('AppDataSource is required');
    }
    if (!Entity) {
      throw new Error('Entity is required');
    }
    this.repo = AppDataSource.getRepository(Entity);
    this.Entity = Entity;
  }

  /**
   * Find all records
   * @param {Object} options - Find options (where, order, relations, etc.)
   * @param {Object} queryParams - Query parameters (count, isPortal, etc.)
   * @returns {Promise<Array|DataResponseFormat>}
   */
  findAll = async (options = {}, queryParams = null) => {
    // If queryParams provided, use query builder for formatted response
    if (queryParams) {
      const queryBuilder = this.repo.createQueryBuilder();
      
      // Apply where conditions if provided
      if (options.where) {
        Object.keys(options.where).forEach((key, index) => {
          if (index === 0) {
            queryBuilder.where(`${queryBuilder.alias}.${key} = :${key}`, { [key]: options.where[key] });
          } else {
            queryBuilder.andWhere(`${queryBuilder.alias}.${key} = :${key}`, { [key]: options.where[key] });
          }
        });
      }

      // Apply order if provided
      if (options.order) {
        Object.keys(options.order).forEach(key => {
          queryBuilder.addOrderBy(`${queryBuilder.alias}.${key}`, options.order[key]);
        });
      }

      // Apply relations if provided
      if (options.relations) {
        options.relations.forEach(relation => {
          queryBuilder.leftJoinAndSelect(`${queryBuilder.alias}.${relation}`, relation);
        });
      }

      return responseQuery(queryParams, queryBuilder);
    }

    // Standard find operation
    return this.repo.find(options);
  };

  /**
   * Find one record by ID
   * @param {string|number} id - Record ID
   * @param {Object} options - Find options (relations, etc.)
   * @returns {Promise<Object|null>}
   */
  findById = async (id, options = {}) => {
    return this.repo.findOne({
      where: { id },
      ...options
    });
  };

  /**
   * Find one record by criteria
   * @param {Object} criteria - Where criteria
   * @param {Object} options - Additional find options
   * @returns {Promise<Object|null>}
   */
  findOne = async (criteria, options = {}) => {
    return this.repo.findOne({
      where: criteria,
      ...options
    });
  };

  /**
   * Find multiple records by criteria
   * @param {Object} criteria - Where criteria
   * @param {Object} options - Additional find options
   * @returns {Promise<Array>}
   */
  findMany = async (criteria, options = {}) => {
    return this.repo.find({
      where: criteria,
      ...options
    });
  };

  /**
   * Create a new record
   * @param {Object} data - Entity data
   * @returns {Promise<Object>}
   */
  create = async (data) => {
    const entity = this.repo.create(data);
    return this.repo.save(entity);
  };

  /**
   * Create multiple records
   * @param {Array<Object>} dataArray - Array of entity data
   * @returns {Promise<Array>}
   */
  createMany = async (dataArray) => {
    const entities = this.repo.create(dataArray);
    return this.repo.save(entities);
  };

  /**
   * Update a record by ID
   * @param {string|number} id - Record ID
   * @param {Object} data - Update data
   * @returns {Promise<Object>}
   */
  update = async (id, data) => {
    await this.repo.update(id, data);
    return this.findById(id);
  };

  /**
   * Update multiple records by criteria
   * @param {Object} criteria - Where criteria
   * @param {Object} data - Update data
   * @returns {Promise<Object>}
   */
  updateMany = async (criteria, data) => {
    return this.repo.update(criteria, data);
  };

  /**
   * Delete a record by ID (soft delete if entity has DeleteDateColumn)
   * @param {string|number} id - Record ID
   * @returns {Promise<boolean>}
   */
  delete = async (id) => {
    const result = await this.repo.delete(id);
    return result.affected > 0;
  };

  /**
   * Soft delete a record by ID (sets deletedAt)
   * @param {string|number} id - Record ID
   * @returns {Promise<boolean>}
   */
  softDelete = async (id) => {
    const result = await this.repo.softDelete(id);
    return result.affected > 0;
  };

  /**
   * Restore a soft-deleted record
   * @param {string|number} id - Record ID
   * @returns {Promise<boolean>}
   */
  restore = async (id) => {
    const result = await this.repo.restore(id);
    return result.affected > 0;
  };

  /**
   * Count records matching criteria
   * @param {Object} criteria - Where criteria (optional)
   * @returns {Promise<number>}
   */
  count = async (criteria = {}) => {
    return this.repo.count({
      where: criteria
    });
  };

  /**
   * Check if a record exists
   * @param {Object} criteria - Where criteria
   * @returns {Promise<boolean>}
   */
  exists = async (criteria) => {
    const count = await this.repo.count({ where: criteria });
    return count > 0;
  };

  /**
   * Get the TypeORM repository instance for advanced operations
   * @returns {Repository}
   */
  getRepository = () => {
    return this.repo;
  };

  /**
   * Find all records with query builder and formatted response
   * @param {Object} queryParams - Query parameters (count, isPortal, where, order, relations, etc.)
   * @returns {Promise<DataResponseFormat>}
   */
  findAllWithQuery = async (queryParams = {}) => {
    const alias = this.repo.metadata.tableName;
    const queryBuilder = this.repo.createQueryBuilder(alias);
    
    // Apply where conditions if provided
    if (queryParams.where) {
      Object.keys(queryParams.where).forEach((key, index) => {
        const paramKey = `where_${key}`;
        if (index === 0) {
          queryBuilder.where(`${alias}.${key} = :${paramKey}`, { [paramKey]: queryParams.where[key] });
        } else {
          queryBuilder.andWhere(`${alias}.${key} = :${paramKey}`, { [paramKey]: queryParams.where[key] });
        }
      });
    }

    // Apply order if provided
    if (queryParams.order) {
      Object.keys(queryParams.order).forEach(key => {
        queryBuilder.addOrderBy(`${alias}.${key}`, queryParams.order[key]);
      });
    } else {
      // Default order by createdAt DESC if column exists
      if (this.repo.metadata.columns.find(col => col.propertyName === 'createdAt')) {
        queryBuilder.addOrderBy(`${alias}.createdAt`, 'DESC');
      }
    }

    // Apply relations if provided
    if (queryParams.relations) {
      queryParams.relations.forEach(relation => {
        queryBuilder.leftJoinAndSelect(`${alias}.${relation}`, relation);
      });
    }

    // Apply pagination if provided
    if (queryParams.skip !== undefined) {
      queryBuilder.skip(queryParams.skip);
    }
    if (queryParams.take !== undefined) {
      queryBuilder.take(queryParams.take);
    }

    return responseQuery(queryParams, queryBuilder);
  };
}
