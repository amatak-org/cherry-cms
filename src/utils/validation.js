import { z } from 'zod'

export const contentTypeSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  fields: z.array(
    z.object({
      name: z.string().min(1, 'Field name is required'),
      type: z.string().min(1, 'Field type is required'),
      required: z.boolean().optional(),
      unique: z.boolean().optional(),
    })
  ),
})

export const contentSchema = (fields) => {
  const schemaObj = {}
  
  fields.forEach(field => {
    let validator = z.string()
    
    switch(field.type) {
      case 'number':
        validator = z.number()
        break
      case 'boolean':
        validator = z.boolean()
        break
      case 'date':
        validator = z.date()
        break
    }
    
    if (field.required) {
      validator = validator.min(1, `${field.name} is required`)
    }
    
    schemaObj[field.name] = validator
  })
  
  return z.object(schemaObj)
}