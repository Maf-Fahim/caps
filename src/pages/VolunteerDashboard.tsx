import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, QrCode, ArrowLeft, CheckCircle, Clock, Users } from 'lucide-react';
import { useToast } from '../context/ToastContext';

const VolunteerDashboard: React.FC = () => {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [qrInput, setQrInput] = useState('');
  const [checkedInAttendees, setCheckedInAttendees] = useState([
    {
      id: 1,
      name: 'John Smith',
      email: 'john.smith@email.com',
      attendeeId: 'ATT-2025-12001',
      checkInTime: '09:15 AM',
      status: 'present'
    },
    {
      id: 2,
      name: 'Emily Johnson',
      email: 'emily.j@email.com',
      attendeeId: 'ATT-2025-12002',
      checkInTime: '09:22 AM',
      status: 'present'
    },
    {
      id: 3,
      name: 'Michael Brown',
      email: 'michael.b@email.com',
      attendeeId: 'ATT-2025-12003',
      checkInTime: '09:28 AM',
      status: 'present'
    }
  ]);

  const handleCheckIn = () => {
    if (!qrInput.trim()) {
      showToast('Please enter a QR code or attendee ID', 'error');
      return;
    }

    // Mock check-in process
    const newAttendee = {
      id: checkedInAttendees.length + 1,
      name: 'New Attendee',
      email: 'attendee@email.com',
      attendeeId: qrInput.trim(),
      checkInTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      status: 'present'
    };

    setCheckedInAttendees(prev => [newAttendee, ...prev]);
    setQrInput('');
    showToast(`Successfully checked in ${newAttendee.attendeeId}!`);
  };

  const handleQrScan = () => {
    // Mock QR scan - in real app this would activate camera
    const mockScannedId = 'ATT-2025-' + Math.floor(Math.random() * 90000 + 10000);
    setQrInput(mockScannedId);
    showToast('QR code scanned!');
  };

  const stats = [
    {
      title: 'Total Check-ins',
      value: checkedInAttendees.length.toString(),
      icon: CheckCircle,
      color: 'bg-emerald-500'
    },
    {
      title: 'This Hour',
      value: '15',
      icon: Clock,
      color: 'bg-blue-500'
    },
    {
      title: 'Expected Today',
      value: '284',
      icon: Users,
      color: 'bg-purple-500'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => navigate('/')}
                className="flex items-center gap-2 text-gray-600 hover:text-gray-800 transition-colors"
              >
                <ArrowLeft size={20} />
                Back
              </button>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-purple-500 text-white rounded-lg flex items-center justify-center">
                  <Shield size={20} />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-gray-900">Volunteer Dashboard</h1>
                  <p className="text-sm text-gray-600">TechConf 2025 - Check-in Station</p>
                </div>
              </div>
            </div>
            <div className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-medium">
              Station #1
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <div key={index} className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">{stat.title}</p>
                    <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                  </div>
                  <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center`}>
                    <IconComponent className="text-white" size={24} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Check-in Section */}
          <div className="bg-white rounded-xl shadow-sm">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                <QrCode size={20} />
                Attendee Check-in
              </h2>
              <p className="text-sm text-gray-600 mt-1">Scan QR codes or enter attendee IDs manually</p>
            </div>
            <div className="p-6">
              <div className="space-y-6">
                {/* QR Code Scanner Mockup */}
                <div className="bg-gray-50 rounded-lg p-6 text-center">
                  <div className="w-48 h-48 mx-auto bg-white rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center mb-4">
                    <div className="text-center">
                      <QrCode size={48} className="mx-auto text-gray-400 mb-2" />
                      <p className="text-gray-500 text-sm">QR Scanner View</p>
                    </div>
                  </div>
                  <button
                    onClick={handleQrScan}
                    className="bg-purple-500 hover:bg-purple-600 text-white px-6 py-3 rounded-lg flex items-center gap-2 mx-auto transition-colors"
                  >
                    <QrCode size={20} />
                    Scan QR Code
                  </button>
                </div>

                {/* Manual Input */}
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Manual Entry
                    </label>
                    <div className="flex gap-3">
                      <input
                        type="text"
                        value={qrInput}
                        onChange={(e) => setQrInput(e.target.value)}
                        placeholder="Enter QR code or attendee ID"
                        className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                        onKeyPress={(e) => e.key === 'Enter' && handleCheckIn()}
                      />
                      <button
                        onClick={handleCheckIn}
                        className="bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-3 rounded-lg flex items-center gap-2 transition-colors"
                      >
                        <CheckCircle size={20} />
                        Check In
                      </button>
                    </div>
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="border-t pt-4">
                  <h3 className="text-sm font-medium text-gray-700 mb-3">Quick Actions</h3>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={() => showToast('Export completed!')}
                      className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg text-sm transition-colors"
                    >
                      Export List
                    </button>
                    <button
                      onClick={() => showToast('List refreshed!')}
                      className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg text-sm transition-colors"
                    >
                      Refresh
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Checked-in Attendees */}
          <div className="bg-white rounded-xl shadow-sm">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                <Users size={20} />
                Checked-in Attendees
              </h2>
              <p className="text-sm text-gray-600 mt-1">Recent check-ins and attendance status</p>
            </div>
            <div className="p-6">
              <div className="space-y-4 max-h-96 overflow-y-auto">
                {checkedInAttendees.map((attendee) => (
                  <div
                    key={attendee.id}
                    className="flex items-center justify-between p-4 bg-emerald-50 rounded-lg border border-emerald-200"
                  >
                    <div className="flex-1">
                      <h3 className="font-medium text-gray-900">{attendee.name}</h3>
                      <p className="text-sm text-gray-600">{attendee.email}</p>
                      <p className="text-xs text-gray-500 mt-1">ID: {attendee.attendeeId}</p>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-2 mb-1">
                        <CheckCircle size={16} className="text-emerald-600" />
                        <span className="text-sm font-medium text-emerald-800">Checked In</span>
                      </div>
                      <p className="text-xs text-gray-500">{attendee.checkInTime}</p>
                    </div>
                  </div>
                ))}
                
                {checkedInAttendees.length === 0 && (
                  <div className="text-center py-8">
                    <Users size={48} className="mx-auto text-gray-300 mb-4" />
                    <p className="text-gray-600">No check-ins yet</p>
                    <p className="text-sm text-gray-500 mt-1">Start scanning QR codes to see attendees here</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex items-start gap-3">
            <Shield size={20} className="text-blue-600 mt-0.5" />
            <div>
              <h3 className="font-medium text-blue-900 mb-1">Volunteer Instructions</h3>
              <ul className="text-sm text-blue-800 space-y-1">
                <li>• Ask attendees to show their QR code from the mobile app</li>
                <li>• For manual entry, ask for their attendee ID (format: ATT-2025-XXXXX)</li>
                <li>• Check photo ID if requested by organizers</li>
                <li>• Direct attendees to the welcome desk for registration packets</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VolunteerDashboard;