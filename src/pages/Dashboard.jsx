import React from 'react';
import { useCRM } from '../context/CRMContext';
import { Users, Building2, Target, DollarSign, TrendingUp, UserPlus, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';

function Dashboard() {
  const { contacts, companies, deals, analytics, loading } = useCRM();

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500">Loading...</div>
      </div>
    );
  }

  const activeDeals = deals.filter(deal => 
    deal.stage !== 'closed_won' && deal.stage !== 'closed_lost'
  );
  
  const totalPipelineValue = activeDeals.reduce((sum, deal) => sum + deal.value, 0);

  const stats = [
    {
      title: 'Total Contacts',
      value: contacts.length,
      subtitle: 'Active contacts in your CRM',
      icon: Users,
      color: 'text-blue-600'
    },
    {
      title: 'Companies',
      value: companies.length,
      subtitle: 'Organizations you work with',
      icon: Building2,
      color: 'text-green-600'
    },
    {
      title: 'Active Deals',
      value: activeDeals.length,
      subtitle: 'Deals in your pipeline',
      icon: Target,
      color: 'text-purple-600'
    },
    {
      title: 'Pipeline Value',
      value: `$${totalPipelineValue.toLocaleString()}`,
      subtitle: 'Total potential revenue',
      icon: DollarSign,
      color: 'text-yellow-600'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-1">Welcome back! Here's what's happening with your CRM.</p>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700">
          <Plus className="w-4 h-4 mr-2" />
          Quick Add
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white p-6 rounded-lg border border-gray-200 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                  <p className="text-xs text-gray-500 mt-1">{stat.subtitle}</p>
                </div>
                <div className={`p-3 rounded-lg bg-gray-50 ${stat.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Content Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <div className="bg-white p-6 rounded-lg border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <TrendingUp className="w-12 h-12 mx-auto" />
            </div>
            <p className="text-gray-500 mb-2">No recent activity</p>
            <p className="text-sm text-gray-400">Start by adding contacts or companies</p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white p-6 rounded-lg border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <Button variant="outline" className="w-full justify-start">
              <UserPlus className="w-4 h-4 mr-3" />
              Add New Contact
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <Building2 className="w-4 h-4 mr-3" />
              Add New Company
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <Target className="w-4 h-4 mr-3" />
              Create New Deal
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;

