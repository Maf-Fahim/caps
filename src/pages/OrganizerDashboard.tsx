import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Calendar, 
  Users, 
  Download, 
  Bell, 
  BarChart3, 
  Plus, 
  Home,
  Settings,
  LogOut,
  Clock,
  MapPin,
  Eye
} from 'lucide-react';
import { useToast } from '../context/ToastContext';

const OrganizerDashboard: React.FC = () => {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [activeTab, setActiveTab] = useState('overview');
  const [showCreateForm, setShowCreateForm] = useState(false);

  const sidebarItems = [
    { id: 'overview', label: 'Overview', icon: Home },
    { id: 'sessions', label: 'Create Session', icon: Plus },
    { id: 'users', label: 'Manage Users', icon: Users },
    { id: 'export', label: 'Export Data', icon: Download },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'stats', label: 'View Stats', icon: BarChart3 },
  ];

  const mockSessions = [
    {
      id: 1,
      title: 'AI in Modern Development',
      speaker: 'Dr. Sarah Johnson',
      time: '10:00 AM - 11:00 AM',
      room: 'Hall A',
      attendees: 45,
      capacity: 50
    },
    {
      id: 2,
      title: 'React Best Practices',
      speaker: 'Mike Chen',
      time: '11:30 AM - 12:30 PM',
      room: 'Hall B',
      attendees: 38,
      capacity: 40
    },
    {
      id: 3,
      title: 'Cloud Architecture Patterns',
      speaker: 'Alex Rodriguez',
      time: '2:00 PM - 3:00 PM',
      room: 'Hall C',
      attendees: 52,
      capacity: 60
    }
  ];

  const stats = [
    { title: 'Total Sessions', value: '12', change: '+3', color: 'bg-blue-500' },
    { title: 'Registered Attendees', value: '284', change: '+28', color: 'bg-emerald-500' },
    { title: 'Active Volunteers', value: '8', change: '+2', color: 'bg-purple-500' },
    { title: 'Check-ins Today', value: '156', change: '+45', color: 'bg-orange-500' }
  ];

  const handleCreateSession = () => {
    showToast('Session created successfully!');
    setShowCreateForm(false);
  };

  const handleExport = () => {
    showToast('Data exported successfully!');
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <div key={index} className="bg-white rounded-xl shadow-sm p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">{stat.title}</p>
                      <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                      <p className="text-sm text-green-600">{stat.change} today</p>
                    </div>
                    <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center`}>
                      <BarChart3 className="text-white" size={24} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="bg-white rounded-xl shadow-sm">
              <div className="p-6 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900">Recent Sessions</h3>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {mockSessions.map((session) => (
                    <div key={session.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                      <div>
                        <h4 className="font-medium text-gray-900">{session.title}</h4>
                        <p className="text-sm text-gray-600">{session.speaker}</p>
                        <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                          <span className="flex items-center gap-1">
                            <Clock size={16} />
                            {session.time}
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin size={16} />
                            {session.room}
                          </span>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-900">
                          {session.attendees}/{session.capacity}
                        </p>
                        <p className="text-xs text-gray-500">attendees</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );

      case 'sessions':
        return (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-900">Session Management</h2>
              <button
                onClick={() => setShowCreateForm(true)}
                className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
              >
                <Plus size={20} />
                New Session
              </button>
            </div>

            {showCreateForm && (
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-lg font-semibold mb-4">Create New Session</h3>
                <form className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Session Title</label>
                      <input
                        type="text"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="Enter session title"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Speaker</label>
                      <input
                        type="text"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="Speaker name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Date & Time</label>
                      <input
                        type="datetime-local"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Room</label>
                      <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                        <option>Hall A</option>
                        <option>Hall B</option>
                        <option>Hall C</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                    <textarea
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="Session description"
                    ></textarea>
                  </div>
                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={handleCreateSession}
                      className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg transition-colors"
                    >
                      Create Session
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowCreateForm(false)}
                      className="bg-gray-300 hover:bg-gray-400 text-gray-700 px-6 py-2 rounded-lg transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            )}

            <div className="bg-white rounded-xl shadow-sm">
              <div className="p-6 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900">All Sessions</h3>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Title</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Speaker</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Time</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Room</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Attendees</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {mockSessions.map((session) => (
                      <tr key={session.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 text-sm font-medium text-gray-900">{session.title}</td>
                        <td className="px-6 py-4 text-sm text-gray-600">{session.speaker}</td>
                        <td className="px-6 py-4 text-sm text-gray-600">{session.time}</td>
                        <td className="px-6 py-4 text-sm text-gray-600">{session.room}</td>
                        <td className="px-6 py-4 text-sm text-gray-600">{session.attendees}/{session.capacity}</td>
                        <td className="px-6 py-4 text-sm">
                          <button className="text-blue-600 hover:text-blue-800 flex items-center gap-1">
                            <Eye size={16} />
                            View
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        );

      case 'users':
        return (
          <div className="bg-white rounded-xl shadow-sm">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">User Management</h3>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-blue-50 rounded-lg p-4">
                  <h4 className="font-medium text-blue-900 mb-2">Attendees</h4>
                  <p className="text-2xl font-bold text-blue-700">284</p>
                  <p className="text-sm text-blue-600">+28 today</p>
                </div>
                <div className="bg-emerald-50 rounded-lg p-4">
                  <h4 className="font-medium text-emerald-900 mb-2">Volunteers</h4>
                  <p className="text-2xl font-bold text-emerald-700">8</p>
                  <p className="text-sm text-emerald-600">All active</p>
                </div>
                <div className="bg-purple-50 rounded-lg p-4">
                  <h4 className="font-medium text-purple-900 mb-2">Organizers</h4>
                  <p className="text-2xl font-bold text-purple-700">3</p>
                  <p className="text-sm text-purple-600">Full access</p>
                </div>
              </div>
            </div>
          </div>
        );

      case 'export':
        return (
          <div className="bg-white rounded-xl shadow-sm">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Export Data</h3>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <button
                    onClick={handleExport}
                    className="w-full bg-blue-500 hover:bg-blue-600 text-white p-4 rounded-lg flex items-center justify-between transition-colors"
                  >
                    <span>Export Attendee List</span>
                    <Download size={20} />
                  </button>
                  <button
                    onClick={handleExport}
                    className="w-full bg-emerald-500 hover:bg-emerald-600 text-white p-4 rounded-lg flex items-center justify-between transition-colors"
                  >
                    <span>Export Session Data</span>
                    <Download size={20} />
                  </button>
                </div>
                <div className="space-y-4">
                  <button
                    onClick={handleExport}
                    className="w-full bg-purple-500 hover:bg-purple-600 text-white p-4 rounded-lg flex items-center justify-between transition-colors"
                  >
                    <span>Export Check-in Report</span>
                    <Download size={20} />
                  </button>
                  <button
                    onClick={handleExport}
                    className="w-full bg-orange-500 hover:bg-orange-600 text-white p-4 rounded-lg flex items-center justify-between transition-colors"
                  >
                    <span>Export Analytics</span>
                    <Download size={20} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        );

      case 'notifications':
        return (
          <div className="bg-white rounded-xl shadow-sm">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Notifications</h3>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                  <div>
                    <p className="text-sm font-medium text-blue-900">New attendee registered</p>
                    <p className="text-xs text-blue-600">5 minutes ago</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 bg-emerald-50 rounded-lg">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full mt-2"></div>
                  <div>
                    <p className="text-sm font-medium text-emerald-900">Session capacity reached</p>
                    <p className="text-xs text-emerald-600">15 minutes ago</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 bg-orange-50 rounded-lg">
                  <div className="w-2 h-2 bg-orange-500 rounded-full mt-2"></div>
                  <div>
                    <p className="text-sm font-medium text-orange-900">Volunteer check-in reminder</p>
                    <p className="text-xs text-orange-600">1 hour ago</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'stats':
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Registration Trend</h3>
                <div className="h-64 bg-gradient-to-t from-blue-50 to-blue-100 rounded-lg flex items-center justify-center">
                  <p className="text-gray-600">Chart placeholder - Registration over time</p>
                </div>
              </div>
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Session Popularity</h3>
                <div className="h-64 bg-gradient-to-t from-emerald-50 to-emerald-100 rounded-lg flex items-center justify-center">
                  <p className="text-gray-600">Chart placeholder - Session attendance</p>
                </div>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="w-64 bg-white shadow-sm">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-500 text-white rounded-lg flex items-center justify-center">
              <Calendar size={20} />
            </div>
            <h2 className="font-bold text-gray-900">RegiSmart</h2>
          </div>
          <p className="text-sm text-gray-600 mt-1">Organizer Dashboard</p>
        </div>
        
        <nav className="p-4">
          <ul className="space-y-2">
            {sidebarItems.map((item) => {
              const IconComponent = item.icon;
              return (
                <li key={item.id}>
                  <button
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-colors ${
                      activeTab === item.id
                        ? 'bg-blue-50 text-blue-700'
                        : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <IconComponent size={20} />
                    {item.label}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="absolute bottom-4 left-4 right-4">
          <button
            onClick={() => navigate('/')}
            className="w-full flex items-center gap-3 px-3 py-2 text-gray-600 hover:bg-gray-50 rounded-lg transition-colors"
          >
            <LogOut size={20} />
            Back to Landing
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              {sidebarItems.find(item => item.id === activeTab)?.label || 'Overview'}
            </h1>
            <p className="text-gray-600">Manage your conference with powerful tools and insights</p>
          </div>
          
          {renderContent()}
        </div>
      </div>
    </div>
  );
};

export default OrganizerDashboard;