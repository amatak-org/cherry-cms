import { BaseModel } from './BaseModel.js';

export class ContentTypeModel extends BaseModel {
  constructor() {
    super('content_types');
  }

  async createWithTable(data) {
    const trx = await this.knex.transaction();
    
    try {
      // Create content type record
      const [contentTypeId] = await trx('content_types').insert(data);
      
      // Create dynamic table for this content type
      const tableName = `ct_${data.name.toLowerCase()}`;
      
      await trx.schema.createTable(tableName, (table) => {
        table.increments('id').primary();
        
        // Add fields from schema
        const schema = JSON.parse(data.schema);
        schema.fields.forEach(field => {
          this.addFieldToTable(table, field);
        });
        
        table.integer('entry_id').unsigned().notNullable()
          .references('id').inTable('content_entries')
          .onDelete('CASCADE');
        
        table.timestamps(true, true);
        table.index(['entry_id']);
      });
      
      await trx.commit();
      return this.findById(contentTypeId);
    } catch (error) {
      await trx.rollback();
      throw error;
    }
  }

  addFieldToTable(table, field) {
    switch(field.type) {
      case 'text':
      case 'email':
      case 'password':
        table.text(field.name);
        break;
      case 'number':
        table.decimal(field.name, 15, 4);
        break;
      case 'boolean':
        table.boolean(field.name).defaultTo(false);
        break;
      case 'date':
      case 'datetime':
        table.datetime(field.name);
        break;
      case 'json':
        table.json(field.name);
        break;
      case 'relation':
        // Relations are handled separately
        break;
      default:
        table.string(field.name);
    }
  }

  async deleteWithTable(id) {
    const contentType = await this.findById(id);
    
    if (!contentType) {
      throw new Error('Content type not found');
    }
    
    const trx = await this.knex.transaction();
    
    try {
      // Delete related entries first
      await trx('content_entries')
        .where('content_type_id', id)
        .del();
      
      // Drop the dynamic table
      const tableName = `ct_${contentType.name.toLowerCase()}`;
      await trx.schema.dropTableIfExists(tableName);
      
      // Delete content type
      await trx('content_types')
        .where('id', id)
        .del();
      
      await trx.commit();
    } catch (error) {
      await trx.rollback();
      throw error;
    }
  }
}