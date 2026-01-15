import { ContentEntryModel } from '../models/ContentEntryModel.js';
import { ContentTypeModel } from '../models/ContentTypeModel.js';

export class ContentEntryController {
  constructor() {
    this.entryModel = new ContentEntryModel();
    this.typeModel = new ContentTypeModel();
  }

  async getAll(req, res) {
    try {
      const contentType = await this.typeModel.findById(req.params.contentTypeId);
      if (!contentType) {
        return res.status(404).json({ error: 'Content type not found' });
      }
      
      const { page = 1, limit = 20, ...filters } = req.query;
      const result = await this.entryModel.findByContentType(
        req.params.contentTypeId,
        filters,
        page,
        limit
      );
      
      res.json(result);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async getById(req, res) {
    try {
      const entry = await this.entryModel.findById(req.params.id);
      if (!entry) {
        return res.status(404).json({ error: 'Entry not found' });
      }
      
      // Get related data from dynamic table
      const contentType = await this.typeModel.findById(entry.content_type_id);
      const tableName = `ct_${contentType.name.toLowerCase()}`;
      
      const dynamicData = await this.entryModel.knex(tableName)
        .where('entry_id', entry.id)
        .first();
      
      res.json({
        data: {
          ...entry,
          ...dynamicData
        }
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async create(req, res) {
    try {
      const contentType = await this.typeModel.findById(req.params.contentTypeId);
      if (!contentType) {
        return res.status(404).json({ error: 'Content type not found' });
      }
      
      // Validate against schema
      const schema = JSON.parse(contentType.schema);
      const validationErrors = this.validateAgainstSchema(req.body, schema);
      
      if (validationErrors.length > 0) {
        return res.status(400).json({ errors: validationErrors });
      }
      
      const entry = await this.entryModel.create(
        req.params.contentTypeId,
        req.body,
        req.user.id
      );
      
      res.status(201).json({ data: entry });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async update(req, res) {
    try {
      const entry = await this.entryModel.findById(req.params.id);
      if (!entry) {
        return res.status(404).json({ error: 'Entry not found' });
      }
      
      // Get content type for validation
      const contentType = await this.typeModel.findById(entry.content_type_id);
      const schema = JSON.parse(contentType.schema);
      
      // Validate against schema
      const validationErrors = this.validateAgainstSchema(req.body, schema);
      
      if (validationErrors.length > 0) {
        return res.status(400).json({ errors: validationErrors });
      }
      
      const updated = await this.entryModel.update(
        req.params.id,
        req.body,
        req.user.id
      );
      
      res.json({ data: updated });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async delete(req, res) {
    try {
      const entry = await this.entryModel.findById(req.params.id);
      if (!entry) {
        return res.status(404).json({ error: 'Entry not found' });
      }
      
      await this.entryModel.delete(req.params.id);
      res.json({ message: 'Entry deleted successfully' });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  validateAgainstSchema(data, schema) {
    const errors = [];
    
    schema.fields.forEach(field => {
      const value = data[field.name];
      
      if (field.required && (value === undefined || value === null || value === '')) {
        errors.push(`${field.name} is required`);
      }
      
      if (value !== undefined && value !== null) {
        switch(field.type) {
          case 'number':
            if (isNaN(Number(value))) {
              errors.push(`${field.name} must be a number`);
            }
            break;
          case 'email':
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
              errors.push(`${field.name} must be a valid email`);
            }
            break;
          case 'boolean':
            if (typeof value !== 'boolean') {
              errors.push(`${field.name} must be a boolean`);
            }
            break;
        }
      }
    });
    
    return errors;
  }
}