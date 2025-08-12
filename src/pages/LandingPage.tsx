import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, Users, Shield, ArrowRight } from 'lucide-react';

const LandingPage: React.FC = () => {
  const navigate = useNavigate();

  const roles = [
    {
      title: 'Organizer',
      description: 'Manage conferences, sessions, and attendee data',
      icon: Calendar,
      color: 'bg-blue-500 hover:bg-blue-600',
      path: '/organizer'
    },
    {
      title: 'Attendee',
      description: 'Browse sessions and manage your conference schedule',
      icon: Users,
      color: 'bg-emerald-500 hover:bg-emerald-600',
      path: '/attendee'
    },
    {
      title: 'Volunteer',
      description: 'Check-in attendees and assist with event management',
      icon: Shield,
      color: 'bg-purple-500 hover:bg-purple-600',
      path: '/volunteer'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-emerald-50">
      <div className="container mx-auto px-4 py-16">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-500 text-white rounded-2xl mb-6">
            <Calendar size={32} />
          </div>
          <h1 className="text-5xl font-bold text-gray-900 mb-4">RegiSmart</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Smart conference registration and management system for organizers, attendees, and volunteers
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="text-center p-6">
            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Calendar size={24} />
            </div>
            <h3 className="text-lg font-semibold mb-2">Smart Scheduling</h3>
            <p className="text-gray-600">Intelligent session management and conflict resolution</p>
          </div>
          <div className="text-center p-6">
            <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Users size={24} />
            </div>
            <h3 className="text-lg font-semibold mb-2">Easy Registration</h3>
            <p className="text-gray-600">Streamlined attendee registration and session selection</p>
          </div>
          <div className="text-center p-6">
            <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Shield size={24} />
            </div>
            <h3 className="text-lg font-semibold mb-2">Real-time Check-in</h3>
            <p className="text-gray-600">QR code scanning and instant attendee verification</p>
          </div>
        </div>

        {/* Role Selection */}
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Choose Your Role</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {roles.map((role) => {
              const IconComponent = role.icon;
              return (
                <div
                  key={role.title}
                  className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 p-8 text-center group"
                >
                  <div className={`inline-flex items-center justify-center w-16 h-16 ${role.color} text-white rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <IconComponent size={32} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{role.title}</h3>
                  <p className="text-gray-600 mb-8">{role.description}</p>
                  <button
                    onClick={() => navigate(role.path)}
                    className={`w-full ${role.color} text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 hover:gap-3`}
                  >
                    Login as {role.title}
                    <ArrowRight size={20} />
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-16 text-gray-500">
          <p>© 2025 RegiSmart - Conference Registration Made Simple</p>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;