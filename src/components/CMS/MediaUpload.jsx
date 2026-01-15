import React, { useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import { Upload, Image, File } from 'lucide-react'

const MediaUpload = ({ onUpload }) => {
  const onDrop = useCallback((acceptedFiles) => {
    acceptedFiles.forEach(file => {
      const reader = new FileReader()
      reader.onload = () => {
        onUpload({
          file,
          preview: reader.result
        })
      }
      reader.readAsDataURL(file)
    })
  }, [onUpload])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.gif'],
      'application/pdf': ['.pdf'],
      'text/*': ['.txt', '.doc', '.docx']
    }
  })

  return (
    <div
      {...getRootProps()}
      className={`
        border-2 border-dashed rounded-lg p-8 text-center cursor-pointer
        transition-colors duration-200
        ${isDragActive 
          ? 'border-cherry-500 bg-cherry-50' 
          : 'border-gray-300 hover:border-cherry-400 hover:bg-gray-50'
        }
      `}
    >
      <input {...getInputProps()} />
      <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
      <p className="text-lg font-medium mb-2">
        {isDragActive ? 'Drop files here' : 'Drag & drop files here'}
      </p>
      <p className="text-gray-500 mb-4">or click to select files</p>
      <p className="text-sm text-gray-400">
        Supports: JPEG, PNG, GIF, PDF, DOC
      </p>
    </div>
  )
}

export default MediaUpload