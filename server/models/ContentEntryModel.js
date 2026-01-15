import { BaseModel } from './BaseModel.js';

export class ContentEntryModel extends BaseModel {
  constructor() {
    super('content_entries');
  }

  async create(contentTypeId, data, userId) {
    const trx = await this.knex.transaction();
    
    try {
      // Create main entry
      const entryData = {
        content_type_id: contentTypeId,
        data: JSON.stringify(data),
        status: data.status || 'draft',
        created_by: userId,
        updated_by: userId
      };
      
      const [entryId] = await trx('content_entries').insert(entryData);
      
      // Get content type details
      const contentType = await trx('content_types')
        .where('id', contentTypeId)
        .first();
      
      // Store in dynamic table for querying
      const tableName = `ct_${contentType.name.toLowerCase()}`;
      const dynamicData = {
        entry_id: entryId,
        ...data
      };
      
      await trx(tableName).insert(dynamicData);
      
      await trx.commit();
      return this.findById(entryId);
    } catch (error) {
      await trx.rollback();
      throw error;
    }
  }

  async update(id, data, userId) {
    const entry = await this.findById(id);
    if (!entry) {
      throw new Error('Entry not found');
    }
    
    const trx = await this.knex.transaction();
    
    try {
      // Update main entry
      const entryData = {
        data: JSON.stringify(data),
        status: data.status || entry.status,
        updated_by: userId,
        updated_at: this.knex.fn.now()
      };
      
      await trx('content_entries')
        .where('id', id)
        .update(entryData);
      
      // Update dynamic table
      const contentType = await trx('content_types')
        .where('id', entry.content_type_id)
        .first();
      
      const tableName = `ct_${contentType.name.toLowerCase()}`;
      await trx(tableName)
        .where('entry_id', id)
        .update(data);
      
      await trx.commit();
      return this.findById(id);
    } catch (error) {
      await trx.rollback();
      throw error;
    }
  }

  async findByContentType(contentTypeId, query = {}, page = 1, limit = 20) {
    const contentType = await this.knex('content_types')
      .where('id', contentTypeId)
      .first();
    
    if (!contentType) {
      throw new Error('Content type not found');
    }
    
    const tableName = `ct_${contentType.name.toLowerCase()}`;
    const offset = (page - 1) * limit;
    
    const queryBuilder = this.knex(tableName)
      .join('content_entries', `${tableName}.entry_id`, 'content_entries.id')
      .where('content_entries.content_type_id', contentTypeId);
    
    // Apply filters from query
    Object.keys(query).forEach(key => {
      if (key !== 'status') {
        queryBuilder.where(key, 'LIKE', `%${query[key]}%`);
      }
    });
    
    if (query.status) {
      queryBuilder.where('content_entries.status', query.status);
    }
    
    const [data, totalResult] = await Promise.all([
      queryBuilder
        .select(`${tableName}.*`, 'content_entries.status', 'content_entries.created_at', 'content_entries.updated_at')
        .limit(limit)
        .offset(offset)
        .orderBy('content_entries.updated_at', 'desc'),
      queryBuilder
        .count('* as count')
        .first()
    ]);
    
    return {
      data,
      contentType,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total: totalResult.count,
        pages: Math.ceil(totalResult.count / limit)
      }
    };
  }
}