import bcrypt from 'bcryptjs';

export async function seed(knex) {
  // Deletes ALL existing entries
  await knex('users').del();
  await knex('content_types').del();

  // Insert users
  const passwordHash = await bcrypt.hash('admin123', 10);
  
  const [adminId] = await knex('users').insert([
    {
      email: 'admin@cherrycms.com',
      password_hash: passwordHash,
      name: 'Administrator',
      role: 'admin',
      is_active: true
    }
  ]);

  // Insert default content types
  const [articleTypeId] = await knex('content_types').insert({
    name: 'article',
    singular_name: 'Article',
    plural_name: 'Articles',
    schema: JSON.stringify({
      fields: [
        { name: 'title', type: 'text', required: true, unique: true, max_length: 255 },
        { name: 'slug', type: 'text', required: true, unique: true, max_length: 255 },
        { name: 'content', type: 'textarea', required: true },
        { name: 'excerpt', type: 'textarea', max_length: 500 },
        { name: 'published', type: 'boolean', default: false },
        { name: 'published_at', type: 'datetime' },
        { name: 'author', type: 'text', max_length: 100 }
      ]
    }),
    is_active: true
  });

  // Create dynamic table for articles
  await knex.schema.createTable('ct_article', (table) => {
    table.increments('id').primary();
    table.text('title').notNullable();
    table.text('slug').notNullable();
    table.text('content').notNullable();
    table.text('excerpt');
    table.boolean('published').defaultTo(false);
    table.datetime('published_at');
    table.string('author', 100);
    table.integer('entry_id').unsigned().notNullable()
      .references('id').inTable('content_entries')
      .onDelete('CASCADE');
    table.timestamps(true, true);
    table.index(['entry_id']);
    table.unique(['slug']);
  });

  // Insert sample articles
  const articleEntries = await knex('content_entries').insert([
    {
      content_type_id: articleTypeId,
      data: JSON.stringify({
        title: 'Welcome to Cherry CMS',
        slug: 'welcome-to-cherry-cms',
        content: 'This is your first article. Edit or delete it, then start creating!',
        excerpt: 'Get started with Cherry CMS',
        published: true,
        published_at: new Date().toISOString(),
        author: 'Administrator'
      }),
      status: 'published',
      created_by: adminId,
      updated_by: adminId
    },
    {
      content_type_id: articleTypeId,
      data: JSON.stringify({
        title: 'Getting Started Guide',
        slug: 'getting-started-guide',
        content: 'Learn how to use Cherry CMS to manage your content effectively.',
        excerpt: 'A comprehensive guide for beginners',
        published: true,
        published_at: new Date().toISOString(),
        author: 'Administrator'
      }),
      status: 'published',
      created_by: adminId,
      updated_by: adminId
    }
  ]);

  // Insert into dynamic table
  await knex('ct_article').insert([
    {
      entry_id: 1,
      title: 'Welcome to Cherry CMS',
      slug: 'welcome-to-cherry-cms',
      content: 'This is your first article. Edit or delete it, then start creating!',
      excerpt: 'Get started with Cherry CMS',
      published: true,
      published_at: new Date().toISOString(),
      author: 'Administrator',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    },
    {
      entry_id: 2,
      title: 'Getting Started Guide',
      slug: 'getting-started-guide',
      content: 'Learn how to use Cherry CMS to manage your content effectively.',
      excerpt: 'A comprehensive guide for beginners',
      published: true,
      published_at: new Date().toISOString(),
      author: 'Administrator',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    }
  ]);
}