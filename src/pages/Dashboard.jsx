import React from 'react'
import { Activity, Database, FileText, Users } from 'lucide-react'

const Dashboard = () => {
  const stats = [
    { label: 'Total Content Types', value: '12', icon: Database, change: '+2' },
    { label: 'Total Entries', value: '1,234', icon: FileText, change: '+5%' },
    { label: 'Media Files', value: '567', icon: Activity, change: '+12' },
    { label: 'Users', value: '8', icon: Users, change: '+1' },
  ]

  const recentActivity = [
    { id: 1, action: 'Article created', user: 'Admin', time: '2 minutes ago' },
    { id: 2, action: 'User profile updated', user: 'John Doe', time: '1 hour ago' },
    { id: 3, action: 'Media uploaded', user: 'Admin', time: '2 hours ago' },
    { id: 4, action: 'Content type modified', user: 'Admin', time: '1 day ago' },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600">Welcome to Cherry CMS</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">{stat.label}</p>
                <p className="text-2xl font-semibold mt-2">{stat.value}</p>
              </div>
              <div className="p-3 bg-cherry-50 rounded-lg">
                <stat.icon className="w-6 h-6 text-cherry-600" />
              </div>
            </div>
            <div className="mt-4">
              <span className="text-green-600 text-sm font-medium">{stat.change}</span>
              <span className="text-gray-500 text-sm ml-2">from last month</span>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6 border-b">
          <h2 className="text-lg font-semibold">Recent Activity</h2>
        </div>
        <div className="divide-y">
          {recentActivity.map((activity) => (
            <div key={activity.id} className="p-6 flex items-center justify-between hover:bg-gray-50">
              <div>
                <p className="font-medium">{activity.action}</p>
                <p className="text-sm text-gray-500">by {activity.user}</p>
              </div>
              <span className="text-sm text-gray-500">{activity.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Dashboard