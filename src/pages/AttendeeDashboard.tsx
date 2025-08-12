import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, Clock, MapPin, Users, QrCode, ArrowLeft, Plus, Trash2 } from 'lucide-react';
import { useToast } from '../context/ToastContext';

const AttendeeDashboard: React.FC = () => {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const [mySessions, setMySessions] = useState([
    {
      id: 1,
      title: 'AI in Modern Development',
      speaker: 'Dr. Sarah Johnson',
      time: '10:00 AM - 11:00 AM',
      date: 'Today',
      room: 'Hall A',
      description: 'Explore the latest trends in AI development and practical applications.'
    }
  ]);

  const availableSessions = [
    {
      id: 2,
      title: 'React Best Practices',
      speaker: 'Mike Chen',
      time: '11:30 AM - 12:30 PM',
      date: 'Today',
      room: 'Hall B',
      capacity: 40,
      registered: 38,
      description: 'Learn advanced React patterns and performance optimization techniques.'
    },
    {
      id: 3,
      title: 'Cloud Architecture Patterns',
      speaker: 'Alex Rodriguez',
      time: '2:00 PM - 3:00 PM',
      date: 'Today',
      room: 'Hall C',
      capacity: 60,
      registered: 52,
      description: 'Design scalable cloud applications with proven architecture patterns.'
    },
    {
      id: 4,
      title: 'UX Design Fundamentals',
      speaker: 'Emma Wilson',
      time: '3:30 PM - 4:30 PM',
      date: 'Today',
      room: 'Hall A',
      capacity: 35,
      registered: 28,
      description: 'Master the principles of user experience design and usability testing.'
    },
    {
      id: 5,
      title: 'DevOps Best Practices',
      speaker: 'David Kim',
      time: '10:00 AM - 11:00 AM',
      date: 'Tomorrow',
      room: 'Hall B',
      capacity: 45,
      registered: 31,
      description: 'Streamline your development workflow with modern DevOps practices.'
    }
  ];

  const handleJoinSession = (session: any) => {
    setMySessions(prev => [...prev, { ...session, id: session.id }]);
    showToast(`Successfully joined "${session.title}"!`);
  };

  const handleRemoveSession = (sessionId: number) => {
    setMySessions(prev => prev.filter(session => session.id !== sessionId));
    showToast('Session removed from your schedule');
  };

  const mockQRCode = `
    ███ ▄▄▄▄▄ █▀█ █▄█ ███
    █▄▄ █   █ █▀▀ █▄█ █▄█
    █▄▄ █▄▄▄█ █▀█ █▄█ ███
    ▄▄▄ ▄   ▄ █ █ ▄ █ ▄▄▄
    █▀█▄▄▄█▄█ ▄▄█▄█▀██▄▀█
    ▄▄▄▄▄ ▄█▄ ▄▄▄  █ ▀█▄█
    ███ ▄▄▄▄▄ █▄█ █▀ ▄▀██
    █▄█ █   █ █▄█▄▄▄█▄█▀▀
    ██▄ █▄▄▄█ █▀█ ██▀ ▄▀█
  `;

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
                <div className="w-8 h-8 bg-emerald-500 text-white rounded-lg flex items-center justify-center">
                  <Users size={20} />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-gray-900">Attendee Dashboard</h1>
                  <p className="text-sm text-gray-600">Welcome to TechConf 2025</p>
                </div>
              </div>
            </div>
            <div className="bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full text-sm font-medium">
              Attendee ID: #A12345
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - My Sessions & QR Code */}
          <div className="lg:col-span-1 space-y-6">
            {/* My Sessions */}
            <div className="bg-white rounded-xl shadow-sm">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                  <Calendar size={20} />
                  My Sessions ({mySessions.length})
                </h2>
              </div>
              <div className="p-6">
                {mySessions.length === 0 ? (
                  <div className="text-center py-8">
                    <Calendar size={48} className="mx-auto text-gray-300 mb-4" />
                    <p className="text-gray-600">No sessions selected yet</p>
                    <p className="text-sm text-gray-500 mt-1">Browse available sessions to get started</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {mySessions.map((session) => (
                      <div
                        key={session.id}
                        className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                      >
                        <div className="flex items-start justify-between mb-2">
                          <h3 className="font-medium text-gray-900 text-sm">{session.title}</h3>
                          <button
                            onClick={() => handleRemoveSession(session.id)}
                            className="text-red-500 hover:text-red-700 transition-colors"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                        <p className="text-sm text-gray-600 mb-2">{session.speaker}</p>
                        <div className="space-y-1 text-xs text-gray-500">
                          <div className="flex items-center gap-1">
                            <Clock size={12} />
                            {session.time}
                          </div>
                          <div className="flex items-center gap-1">
                            <MapPin size={12} />
                            {session.room}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* QR Code */}
            <div className="bg-white rounded-xl shadow-sm">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                  <QrCode size={20} />
                  Your QR Code
                </h2>
              </div>
              <div className="p-6">
                <div className="bg-gray-50 rounded-lg p-4 text-center">
                  <div className="inline-block bg-white p-4 rounded-lg shadow-sm">
                    <pre className="text-xs font-mono leading-3 text-gray-800">
                      {mockQRCode}
                    </pre>
                  </div>
                  <p className="text-sm text-gray-600 mt-3">
                    Show this QR code for check-in
                  </p>
                  <p className="text-xs text-gray-500">
                    ID: ATT-2025-12345
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Available Sessions */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-sm">
              <div className="p-6 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                  <Calendar size={20} />
                  Available Sessions
                </h2>
                <p className="text-sm text-gray-600 mt-1">Browse and join sessions that interest you</p>
              </div>
              <div className="p-6">
                <div className="grid gap-6">
                  {availableSessions.map((session) => {
                    const isJoined = mySessions.some(mySession => mySession.id === session.id);
                    const capacityPercentage = (session.registered / session.capacity) * 100;
                    
                    return (
                      <div
                        key={session.id}
                        className="border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-all duration-300"
                      >
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex-1">
                            <h3 className="text-xl font-semibold text-gray-900 mb-2">{session.title}</h3>
                            <p className="text-gray-600 mb-3">{session.description}</p>
                            <p className="text-emerald-600 font-medium mb-3">Speaker: {session.speaker}</p>
                            
                            <div className="flex flex-wrap gap-4 text-sm text-gray-500 mb-4">
                              <div className="flex items-center gap-1">
                                <Clock size={16} />
                                {session.time}
                              </div>
                              <div className="flex items-center gap-1">
                                <Calendar size={16} />
                                {session.date}
                              </div>
                              <div className="flex items-center gap-1">
                                <MapPin size={16} />
                                {session.room}
                              </div>
                            </div>

                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-3">
                                <div className="text-sm text-gray-600">
                                  <span className="font-medium">{session.registered}</span>
                                  <span>/{session.capacity} registered</span>
                                </div>
                                <div className="w-24 bg-gray-200 rounded-full h-2">
                                  <div
                                    className={`h-2 rounded-full ${
                                      capacityPercentage > 80 
                                        ? 'bg-red-500' 
                                        : capacityPercentage > 60 
                                          ? 'bg-yellow-500' 
                                          : 'bg-emerald-500'
                                    }`}
                                    style={{ width: `${capacityPercentage}%` }}
                                  ></div>
                                </div>
                              </div>
                              
                              {isJoined ? (
                                <span className="bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full text-sm font-medium">
                                  Joined
                                </span>
                              ) : (
                                <button
                                  onClick={() => handleJoinSession(session)}
                                  className="bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-2 rounded-lg flex items-center gap-2 transition-colors"
                                >
                                  <Plus size={16} />
                                  Join Session
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AttendeeDashboard;