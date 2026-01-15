export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const CONTENT_TYPES = {
  ARTICLE: 'article',
  PAGE: 'page',
  PRODUCT: 'product',
  USER: 'user'
};

export const STATUS_OPTIONS = [
  { value: 'draft', label: 'Draft' },
  { value: 'published', label: 'Published' },
  { value: 'archived', label: 'Archived' }
];

export const FIELD_TYPES = [
  { id: 'text', label: 'Text', icon: 'Type' },
  { id: 'textarea', label: 'Text Area', icon: 'FileText' },
  { id: 'number', label: 'Number', icon: 'Hash' },
  { id: 'boolean', label: 'Boolean', icon: 'CheckSquare' },
  { id: 'date', label: 'Date', icon: 'Calendar' },
  { id: 'datetime', label: 'Date Time', icon: 'Calendar' },
  { id: 'email', label: 'Email', icon: 'Mail' },
  { id: 'password', label: 'Password', icon: 'Key' },
  { id: 'json', label: 'JSON', icon: 'Code' },
  { id: 'relation', label: 'Relation', icon: 'Link' },
  { id: 'media', label: 'Media', icon: 'Image' }
];

export const ROLES = {
  ADMIN: 'admin',
  EDITOR: 'editor',
  AUTHOR: 'author',
  SUBSCRIBER: 'subscriber'
};

export const PERMISSIONS = {
  CREATE_CONTENT: 'create_content',
  EDIT_CONTENT: 'edit_content',
  DELETE_CONTENT: 'delete_content',
  MANAGE_USERS: 'manage_users',
  MANAGE_SETTINGS: 'manage_settings',
  UPLOAD_MEDIA: 'upload_media'
};