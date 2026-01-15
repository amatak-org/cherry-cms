import { ContentTypeModel } from '../models/ContentTypeModel.js';

export class ContentTypeController {
  constructor() {
    this.model = new ContentTypeModel();
  }

  async getAll(req, res) {
    try {
      const contentTypes = await this.model.find({ is_active: true });
      res.json({ data: contentTypes });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async getById(req, res) {
    try {
      const contentType = await this.model.findById(req.params.id);
      if (!contentType) {
        return res.status(404).json({ error: 'Content type not found' });
      }
      res.json({ data: contentType });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async create(req, res) {
    try {
      const { name, singular_name, plural_name, schema } = req.body;
      
      // Validate required fields
      if (!name || !singular_name || !plural_name || !schema) {
        return res.status(400).json({ error: 'Missing required fields' });
      }
      
      // Check if content type already exists
      const existing = await this.model.find({ name });
      if (existing.length > 0) {
        return res.status(400).json({ error: 'Content type already exists' });
      }
      
      const data = {
        name,
        singular_name,
        plural_name,
        schema: JSON.stringify(schema),
        is_active: true
      };
      
      const contentType = await this.model.createWithTable(data);
      res.status(201).json({ data: contentType });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async update(req, res) {
    try {
      const contentType = await this.model.findById(req.params.id);
      if (!contentType) {
        return res.status(404).json({ error: 'Content type not found' });
      }
      
      const updated = await this.model.update(req.params.id, req.body);
      res.json({ data: updated });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async delete(req, res) {
    try {
      const contentType = await this.model.findById(req.params.id);
      if (!contentType) {
        return res.status(404).json({ error: 'Content type not found' });
      }
      
      await this.model.deleteWithTable(req.params.id);
      res.json({ message: 'Content type deleted successfully' });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}