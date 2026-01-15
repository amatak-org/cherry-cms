import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  Plus, 
  Search, 
  Filter, 
  Download, 
  MoreVertical,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import ContentManagerTable from '../components/CMS/ContentManagerTable';
import { contentEntries, contentTypes } from '../services/api';
import toast from 'react-hot-toast';

const ContentManager = () => {
  const { contentType } = useParams();
  const [entries, setEntries] = useState([]);
  const [contentTypeInfo, setContentTypeInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    search: '',
    status: '',
    page: 1,
    limit: 20
  });
  const [pagination, setPagination] = useState({});
  const [selectedEntries, setSelectedEntries] = useState([]);

  useEffect(() => {
    loadContentType();
    loadEntries();
  }, [contentType, filters]);

  const loadContentType = async () => {
    if (!contentType) return;
    
    try {
      const types = await contentTypes.getAll();
      const typeInfo = types.data.find(t => t.name === contentType);
      setContentTypeInfo(typeInfo);
    } catch (error) {
      toast.error('Failed to load content type');
    }
  };

  const loadEntries = async () => {
    if (!contentType) return;
    
    setLoading(true);
    try {
      const types = await contentTypes.getAll();
      const typeInfo = types.data.find(t => t.name === contentType);
      
      if (typeInfo) {
        const result = await contentEntries.getAll(typeInfo.id, filters);
        setEntries(result.data);
        setPagination(result.pagination);
      }
    } catch (error) {
      toast.error('Failed to load entries');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this entry?')) return;
    
    try {
      await contentEntries.delete(id);
      toast.success('Entry deleted successfully');
      loadEntries();
    } catch (error) {
      toast.error('Failed to delete entry');
    }
  };

  const handleBulkDelete = async () => {
    if (!window.confirm(`Delete ${selectedEntries.length} entries?`)) return;
    
    try {
      await Promise.all(selectedEntries.map(id => contentEntries.delete(id)));
      toast.success('Entries deleted successfully');
      setSelectedEntries([]);
      loadEntries();
    } catch (error) {
      toast.error('Failed to delete entries');
    }
  };

  const handleExport = () => {
    const dataStr = JSON.stringify(entries, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    const exportFileDefaultName = `${contentType}_export.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  const getColumns = () => {
    if (!contentTypeInfo) return [];
    
    const schema = JSON.parse(contentTypeInfo.schema);
    return [
      {
        id: 'select',
        header: ({ table }) => (
          <input
            type="checkbox"
            checked={table.getIsAllRowsSelected()}
            onChange={table.getToggleAllRowsSelectedHandler()}
          />
        ),
        cell: ({ row }) => (
          <input
            type="checkbox"
            checked={row.getIsSelected()}
            onChange={row.getToggleSelectedHandler()}
          />
        ),
      },
      {
        id: 'id',
        header: 'ID',
        accessorKey: 'id',
      },
      ...schema.fields.slice(0, 5).map(field => ({
        id: field.name,
        header: field.name.charAt(0).toUpperCase() + field.name.slice(1),
        accessorKey: field.name,
      })),
      {
        id: 'status',
        header: 'Status',
        accessorKey: 'status',
        cell: ({ getValue }) => (
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
            getValue() === 'published' 
              ? 'bg-green-100 text-green-800'
              : 'bg-yellow-100 text-yellow-800'
          }`}>
            {getValue()}
          </span>
        ),
      },
      {
        id: 'created_at',
        header: 'Created',
        accessorKey: 'created_at',
        cell: ({ getValue }) => new Date(getValue()).toLocaleDateString(),
      },
    ];
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            {contentTypeInfo?.plural_name || 'Content Manager'}
          </h1>
          <p className="text-gray-600">
            Manage your {contentTypeInfo?.plural_name?.toLowerCase() || 'content'}
          </p>
        </div>
        
        <div className="flex items-center space-x-3">
          {selectedEntries.length > 0 && (
            <button
              onClick={handleBulkDelete}
              className="px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg border border-red-200"
            >
              Delete Selected ({selectedEntries.length})
            </button>
          )}
          
          <button
            onClick={handleExport}
            className="flex items-center space-x-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
          >
            <Download className="w-4 h-4" />
            <span>Export</span>
          </button>
          
          <Link
            to={`/content-manager/${contentType}/create`}
            className="flex items-center space-x-2 px-4 py-2 bg-cherry-600 text-white rounded-lg hover:bg-cherry-700"
          >
            <Plus className="w-4 h-4" />
            <span>Create New Entry</span>
          </Link>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow p-4">
        <div className="flex items-center space-x-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search entries..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cherry-500"
                value={filters.search}
                onChange={(e) => setFilters({ ...filters, search: e.target.value, page: 1 })}
              />
            </div>
          </div>
          
          <select
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cherry-500"
            value={filters.status}
            onChange={(e) => setFilters({ ...filters, status: e.target.value, page: 1 })}
          >
            <option value="">All Status</option>
            <option value="draft">Draft</option>
            <option value="published">Published</option>
            <option value="archived">Archived</option>
          </select>
          
          <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50">
            <Filter className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Content */}
      {loading ? (
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cherry-500"></div>
        </div>
      ) : (
        <>
          <ContentManagerTable
            data={entries}
            columns={getColumns()}
            onEdit={(entry) => {
              // Navigate to edit page
              window.location.href = `/content-manager/${contentType}/edit/${entry.id}`;
            }}
            onDelete={handleDelete}
            onSelectionChange={setSelectedEntries}
          />
          
          {/* Pagination */}
          {pagination.pages > 1 && (
            <div className="flex items-center justify-between bg-white rounded-lg shadow p-4">
              <div className="text-sm text-gray-700">
                Showing <span className="font-medium">{((filters.page - 1) * filters.limit) + 1}</span> to{' '}
                <span className="font-medium">
                  {Math.min(filters.page * filters.limit, pagination.total)}
                </span>{' '}
                of <span className="font-medium">{pagination.total}</span> entries
              </div>
              
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setFilters({ ...filters, page: filters.page - 1 })}
                  disabled={filters.page === 1}
                  className="p-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                
                {Array.from({ length: Math.min(5, pagination.pages) }, (_, i) => {
                  let pageNum;
                  if (pagination.pages <= 5) {
                    pageNum = i + 1;
                  } else if (filters.page <= 3) {
                    pageNum = i + 1;
                  } else if (filters.page >= pagination.pages - 2) {
                    pageNum = pagination.pages - 4 + i;
                  } else {
                    pageNum = filters.page - 2 + i;
                  }
                  
                  return (
                    <button
                      key={pageNum}
                      onClick={() => setFilters({ ...filters, page: pageNum })}
                      className={`w-10 h-10 rounded-lg ${
                        filters.page === pageNum
                          ? 'bg-cherry-600 text-white'
                          : 'border border-gray-300 hover:bg-gray-50'
                      }`}
                    >
                      {pageNum}
                    </button>
                  );
                })}
                
                <button
                  onClick={() => setFilters({ ...filters, page: filters.page + 1 })}
                  disabled={filters.page === pagination.pages}
                  className="p-2 border border-gray-300 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default ContentManager;