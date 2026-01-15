import knex from '../database/db.js';

export class BaseModel {
  constructor(tableName) {
    this.table = tableName;
    this.knex = knex;
  }

  async find(query = {}) {
    return this.knex(this.table).where(query);
  }

  async findById(id) {
    return this.knex(this.table).where({ id }).first();
  }

  async create(data) {
    const [id] = await this.knex(this.table).insert(data);
    return this.findById(id);
  }

  async update(id, data) {
    await this.knex(this.table).where({ id }).update(data);
    return this.findById(id);
  }

  async delete(id) {
    return this.knex(this.table).where({ id }).del();
  }

  async count(query = {}) {
    const result = await this.knex(this.table)
      .where(query)
      .count('* as count')
      .first();
    return result.count;
  }

  async paginate(query = {}, page = 1, limit = 20) {
    const offset = (page - 1) * limit;
    
    const [data, totalResult] = await Promise.all([
      this.knex(this.table)
        .where(query)
        .limit(limit)
        .offset(offset),
      this.knex(this.table)
        .where(query)
        .count('* as count')
        .first()
    ]);

    return {
      data,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total: totalResult.count,
        pages: Math.ceil(totalResult.count / limit)
      }
    };
  }
}