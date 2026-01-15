import React, { useState, useEffect } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { 
  Plus, 
  Trash2, 
  MoveVertical, 
  Text, 
  Hash, 
  Calendar, 
  CheckSquare, 
  Link,
  Save,
  Database,
  Type,
  FileText
} from 'lucide-react';
import { contentTypes } from '../../services/api';
import toast from 'react-hot-toast';

const fieldTypes = [
  { id: 'text', label: 'Text', icon: Text, description: 'Single line text' },
  { id: 'textarea', label: 'Text Area', icon: FileText, description: 'Multi-line text' },
  { id: 'number', label: 'Number', icon: Hash, description: 'Integer or decimal' },
  { id: 'boolean', label: 'Boolean', icon: CheckSquare, description: 'True/False value' },
  { id: 'date', label: 'Date', icon: Calendar, description: 'Date picker' },
  { id: 'datetime', label: 'Date Time', icon: Calendar, description: 'Date & time picker' },
  { id: 'email', label: 'Email', icon: Type, description: 'Email address' },
  { id: 'password', label: 'Password', icon: Type, description: 'Password field' },
  { id: 'json', label: 'JSON', icon: Database, description: 'JSON data' },
  { id: 'relation', label: 'Relation', icon: Link, description: 'Link to other content' },
];

const schema = z.object({
  name: z.string()
    .min(3, 'Name must be at least 3 characters')
    .max(50, 'Name must be less than 50 characters')
    .regex(/^[a-z0-9_]+$/, 'Name can only contain lowercase letters, numbers, and underscores'),
  singular_name: z.string()
    .min(2, 'Singular name is required')
    .max(50, 'Singular name must be less than 50 characters'),
  plural_name: z.string()
    .min(2, 'Plural name is required')
    .max(50, 'Plural name must be less than 50 characters'),
  schema: z.object({
    fields: z.array(
      z.object({
        name: z.string()
          .min(1, 'Field name is required')
          .regex(/^[a-z0-9_]+$/, 'Field name can only contain lowercase letters, numbers, and underscores'),
        type: z.string().min(1, 'Field type is required'),
        required: z.boolean().default(false),
        unique: z.boolean().default(false),
        default_value: z.string().optional(),
        min_length: z.number().optional(),
        max_length: z.number().optional(),
        min_value: z.number().optional(),
        max_value: z.number().optional(),
        regex_pattern: z.string().optional(),
        regex_message: z.string().optional(),
        description: z.string().optional(),
      })
    ).min(1, 'At least one field is required')
  })
});

const ContentTypeBuilder = () => {
  const [existingTypes, setExistingTypes] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const { 
    control, 
    register, 
    handleSubmit, 
    watch,
    reset,
    formState: { errors, isDirty }
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      name: '',
      singular_name: '',
      plural_name: '',
      schema: {
        fields: []
      }
    }
  });

  const { fields, append, remove, move } = useFieldArray({
    control,
    name: 'schema.fields'
  });

  useEffect(() => {
    loadExistingTypes();
  }, []);

  const loadExistingTypes = async () => {
    try {
      const response = await contentTypes.getAll();
      setExistingTypes(response.data);
    } catch (error) {
      console.error('Failed to load content types:', error);
    }
  };

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      await contentTypes.create(data);
      toast.success('Content type created successfully!');
      reset();
      loadExistingTypes();
    } catch (error) {
      toast.error(error.error || 'Failed to create content type');
    } finally {
      setIsLoading(false);
    }
  };

  const addField = (type) => {
    const baseField = {
      name: '',
      type: type.id,
      required: false,
      unique: false,
      description: ''
    };

    // Add type-specific defaults
    switch(type.id) {
      case 'text':
        baseField.max_length = 255;
        break;
      case 'textarea':
        baseField.max_length = 5000;
        break;
      case 'number':
        baseField.min_value = 0;
        break;
    }

    append(baseField);
  };

  const validateFieldName = (name, index) => {
    if (!name) return true;
    
    // Check if field name already exists in this form
    const fields = watch('schema.fields');
    const duplicate = fields.filter((field, i) => 
      i !== index && field.name === name
    );
    
    return duplicate.length === 0;
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Available Fields */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg shadow p-6 sticky top-6">
            <h3 className="text-lg font-semibold mb-4">Available Fields</h3>
            <div className="space-y-3">
              {fieldTypes.map((type) => (
                <button
                  key={type.id}
                  type="button"
                  onClick={() => addField(type)}
                  className="w-full flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:border-cherry-300 hover:bg-cherry-50 transition-colors group"
                >
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-cherry-50 rounded-lg">
                      <type.icon className="w-5 h-5 text-cherry-600" />
                    </div>
                    <div className="text-left">
                      <p className="font-medium text-gray-900">{type.label}</p>
                      <p className="text-sm text-gray-500">{type.description}</p>
                    </div>
                  </div>
                  <Plus className="w-5 h-5 text-gray-400 group-hover:text-cherry-600" />
                </button>
              ))}
            </div>

            {/* Existing Content Types */}
            {existingTypes.length > 0 && (
              <div className="mt-8 pt-6 border-t">
                <h3 className="text-lg font-semibold mb-4">Existing Content Types</h3>
                <div className="space-y-2">
                  {existingTypes.map((type) => (
                    <div
                      key={type.id}
                      className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                    >
                      <div>
                        <p className="font-medium">{type.singular_name}</p>
                        <p className="text-sm text-gray-500">{type.name}</p>
                      </div>
                      <span className="text-xs px-2 py-1 bg-cherry-100 text-cherry-800 rounded-full">
                        {JSON.parse(type.schema).fields.length} fields
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Column - Builder Form */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Create Content Type</h2>
              <button
                type="button"
                onClick={handleSubmit(onSubmit)}
                disabled={isLoading || !isDirty}
                className="flex items-center space-x-2 px-6 py-2 bg-cherry-600 text-white rounded-lg hover:bg-cherry-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Save className="w-5 h-5" />
                <span>{isLoading ? 'Creating...' : 'Save Content Type'}</span>
              </button>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Basic Information */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-gray-50 rounded-lg">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    API Name *
                  </label>
                  <input
                    {...register('name')}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-cherry-500"
                    placeholder="e.g., article, product, user"
                  />
                  {errors.name && (
                    <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>
                  )}
                  <p className="mt-1 text-xs text-gray-500">
                    Used in API calls. Lowercase, no spaces.
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Singular Name *
                  </label>
                  <input
                    {...register('singular_name')}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-cherry-500"
                    placeholder="e.g., Article, Product, User"
                  />
                  {errors.singular_name && (
                    <p className="mt-1 text-sm text-red-600">{errors.singular_name.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Plural Name *
                  </label>
                  <input
                    {...register('plural_name')}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-cherry-500"
                    placeholder="e.g., Articles, Products, Users"
                  />
                  {errors.plural_name && (
                    <p className="mt-1 text-sm text-red-600">{errors.plural_name.message}</p>
                  )}
                </div>
              </div>

              {/* Field List */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold">Fields Configuration</h3>
                  <span className="text-sm text-gray-500">
                    {fields.length} field{fields.length !== 1 ? 's' : ''}
                  </span>
                </div>

                {fields.length === 0 ? (
                  <div className="text-center py-12 border-2 border-dashed border-gray-300 rounded-lg">
                    <Database className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600">No fields added yet</p>
                    <p className="text-sm text-gray-500 mt-1">
                      Click on a field type from the left panel to add
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {fields.map((field, index) => (
                      <div key={field.id} className="border rounded-lg p-6 space-y-4 bg-white">
                        {/* Field Header */}
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <div className="p-2 bg-cherry-50 rounded-lg">
                              {fieldTypes.find(t => t.id === field.type)?.icon ? (
                                React.createElement(
                                  fieldTypes.find(t => t.id === field.type).icon,
                                  { className: "w-5 h-5 text-cherry-600" }
                                )
                              ) : (
                                <Text className="w-5 h-5 text-cherry-600" />
                              )}
                            </div>
                            <div>
                              <h4 className="font-medium text-gray-900">
                                Field {index + 1}
                              </h4>
                              <p className="text-sm text-gray-500 capitalize">
                                {field.type} field
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            <button
                              type="button"
                              className="p-1 text-gray-400 hover:text-gray-600"
                              title="Move up"
                              disabled={index === 0}
                              onClick={() => move(index, index - 1)}
                            >
                              <MoveVertical className="w-5 h-5 rotate-90" />
                            </button>
                            <button
                              type="button"
                              className="p-1 text-gray-400 hover:text-gray-600"
                              title="Move down"
                              disabled={index === fields.length - 1}
                              onClick={() => move(index, index + 1)}
                            >
                              <MoveVertical className="w-5 h-5 -rotate-90" />
                            </button>
                            <button
                              type="button"
                              onClick={() => remove(index)}
                              className="p-1 text-red-500 hover:text-red-700"
                            >
                              <Trash2 className="w-5 h-5" />
                            </button>
                          </div>
                        </div>

                        {/* Field Configuration */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                              Field Name *
                            </label>
                            <input
                              {...register(`schema.fields.${index}.name`)}
                              className="w-full px-3 py-2 border border-gray-300 rounded-md"
                              placeholder="e.g., title, price, published"
                            />
                            {errors.schema?.fields?.[index]?.name && (
                              <p className="mt-1 text-sm text-red-600">
                                {errors.schema.fields[index].name.message}
                              </p>
                            )}
                            {!validateFieldName(watch(`schema.fields.${index}.name`), index) && (
                              <p className="mt-1 text-sm text-yellow-600">
                                Field name must be unique within this content type
                              </p>
                            )}
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                              Type
                            </label>
                            <div className="flex items-center space-x-2 p-2 bg-gray-50 rounded-md">
                              {fieldTypes.find(t => t.id === field.type)?.icon ? (
                                React.createElement(
                                  fieldTypes.find(t => t.id === field.type).icon,
                                  { className: "w-5 h-5 text-gray-600" }
                                )
                              ) : (
                                <Text className="w-5 h-5 text-gray-600" />
                              )}
                              <span className="font-medium capitalize">{field.type}</span>
                            </div>
                          </div>
                        </div>

                        {/* Type-specific options */}
                        {['text', 'textarea'].includes(field.type) && (
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-1">
                                Max Length
                              </label>
                              <input
                                type="number"
                                {...register(`schema.fields.${index}.max_length`, { valueAsNumber: true })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md"
                                placeholder="255"
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-1">
                                Default Value
                              </label>
                              <input
                                {...register(`schema.fields.${index}.default_value`)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md"
                                placeholder="Optional default value"
                              />
                            </div>
                          </div>
                        )}

                        {field.type === 'number' && (
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-1">
                                Min Value
                              </label>
                              <input
                                type="number"
                                {...register(`schema.fields.${index}.min_value`, { valueAsNumber: true })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md"
                                placeholder="0"
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-1">
                                Max Value
                              </label>
                              <input
                                type="number"
                                {...register(`schema.fields.${index}.max_value`, { valueAsNumber: true })}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md"
                                placeholder="1000000"
                              />
                            </div>
                          </div>
                        )}

                        {/* Validation Options */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t">
                          <label className="flex items-center space-x-2">
                            <input
                              type="checkbox"
                              {...register(`schema.fields.${index}.required`)}
                              className="rounded text-cherry-600 focus:ring-cherry-500"
                            />
                            <span className="text-sm font-medium">Required</span>
                            <span className="text-xs text-gray-500">Must have a value</span>
                          </label>
                          
                          <label className="flex items-center space-x-2">
                            <input
                              type="checkbox"
                              {...register(`schema.fields.${index}.unique`)}
                              className="rounded text-cherry-600 focus:ring-cherry-500"
                            />
                            <span className="text-sm font-medium">Unique</span>
                            <span className="text-xs text-gray-500">No duplicate values</span>
                          </label>
                          
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                              Description
                            </label>
                            <input
                              {...register(`schema.fields.${index}.description`)}
                              className="w-full px-3 py-2 border border-gray-300 rounded-md"
                              placeholder="Field description (optional)"
                            />
                          </div>
                        </div>

                        {/* Regex validation for text fields */}
                        {['text', 'textarea', 'email'].includes(field.type) && (
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t">
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-1">
                                Regex Pattern
                              </label>
                              <input
                                {...register(`schema.fields.${index}.regex_pattern`)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md font-mono text-sm"
                                placeholder="^[A-Za-z0-9 ]+$"
                              />
                              <p className="mt-1 text-xs text-gray-500">
                                JavaScript regular expression
                              </p>
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-1">
                                Error Message
                              </label>
                              <input
                                {...register(`schema.fields.${index}.regex_message`)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md"
                                placeholder="Invalid format"
                              />
                              <p className="mt-1 text-xs text-gray-500">
                                Displayed when regex fails
                              </p>
                            </div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContentTypeBuilder;