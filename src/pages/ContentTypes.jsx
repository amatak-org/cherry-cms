import React from 'react'
import ContentTypeBuilder from '../components/CMS/ContentTypeBuilder'

const ContentTypes = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Content Types</h1>
          <p className="text-gray-600">Create and manage your content types</p>
        </div>
      </div>
      <ContentTypeBuilder />
    </div>
  )
}

export default ContentTypes