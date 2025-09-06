import React from 'react';
import { ArrowLeft, Calendar, GraduationCap, Award, Music, Users, Clock, Star } from 'lucide-react';

interface ConvocationEventProps {
  onBack: () => void;
}

const ConvocationEvent: React.FC<ConvocationEventProps> = ({ onBack }) => {
  const culturalContributions = [
    { 
      title: "Welcome Performance", 
      description: "Opening ceremony with traditional and contemporary acts",
      time: "9:00 AM - 9:30 AM",
      participants: "All Clubs"
    },
    { 
      title: "Ceremonial Music", 
      description: "Live musical accompaniment during degree conferment",
      time: "10:00 AM - 12:00 PM",
      participants: "Music Club"
    },
    { 
      title: "Cultural Interludes", 
      description: "Short performances between academic segments",
      time: "Throughout Event",
      participants: "Dance & Drama"
    },
    { 
      title: "Farewell Tribute", 
      description: "Emotional send-off performance for graduates",
      time: "4:00 PM - 4:30 PM",
      participants: "All Clubs"
    }
  ];

  const preparations = [
    { phase: "Planning", duration: "2 months before", activities: ["Program design", "Artist selection", "Rehearsal scheduling"] },
    { phase: "Rehearsals", duration: "1 month before", activities: ["Daily practice sessions", "Costume fittings", "Technical setup"] },
    { phase: "Final Prep", duration: "1 week before", activities: ["Dress rehearsals", "Sound checks", "Venue preparation"] },
    { phase: "Event Day", duration: "Day of event", activities: ["Setup", "Performance", "Coordination"] }
  ];

  const pastHighlights = [
    { year: "2024", graduates: "1,200", performances: "8", duration: "6 hours" },
    { year: "2023", graduates: "1,100", performances: "7", duration: "5.5 hours" },
    { year: "2022", graduates: "1,000", performances: "6", duration: "5 hours" }
  ];

  const roles = [
    { title: "Performance Coordinator", description: "Oversee all cultural performances", icon: "🎯" },
    { title: "Technical Support", description: "Manage sound, lighting, and AV equipment", icon: "🎛️" },
    { title: "Costume & Makeup", description: "Ensure performers look their best", icon: "💄" },
    { title: "Stage Management", description: "Coordinate backstage activities", icon: "🎭" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-gray-900 to-indigo-900">
      {/* Header */}
      <div className="relative h-96 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 to-indigo-900/80" />
        
        <button
          onClick={onBack}
          className="absolute top-8 left-8 flex items-center text-white hover:text-blue-300 transition-colors duration-300 z-10"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to Home
        </button>

        <div className="relative z-10 h-full flex items-center justify-center text-center px-4">
          <div>
            <div className="flex justify-center mb-4">
              <GraduationCap className="w-16 h-16 text-blue-400" />
            </div>
            <h1 className="text-6xl font-bold text-white mb-4">
              <span className="text-blue-400">Convocation</span> 2025
            </h1>
            <p className="text-2xl text-blue-200 mb-6">
              Celebrating Academic Excellence with Cultural Grace
            </p>
            <div className="flex justify-center space-x-4">
              <div className="bg-white/20 backdrop-blur-sm rounded-full px-6 py-2">
                <span className="text-white font-medium">May 15, 2025</span>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-full px-6 py-2">
                <span className="text-white font-medium">1,300+ Graduates</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* About Convocation */}
        <section className="mb-16">
          <h2 className="text-4xl font-bold text-blue-400 mb-8 text-center">Our Role in Convocation</h2>
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-blue-500/20">
            <p className="text-gray-300 text-lg leading-relaxed text-center max-w-4xl mx-auto">
              The Cultural Synod plays a pivotal role in making MMMUT's convocation ceremony a memorable and dignified 
              celebration of academic achievement. We add artistic elegance to this formal occasion, creating moments 
              of beauty and emotion that complement the academic milestones being celebrated. Our carefully curated 
              cultural performances honor the graduating students while showcasing the vibrant artistic spirit that 
              defines our university community.
            </p>
          </div>
        </section>

        {/* Cultural Contributions */}
        <section className="mb-16">
          <h2 className="text-4xl font-bold text-blue-400 mb-12 text-center">Cultural Contributions</h2>
          <div className="space-y-6">
            {culturalContributions.map((contribution, index) => (
              <div 
                key={index}
                className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-blue-500/20 hover:bg-gray-700/50 transition-all duration-300"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center mb-2">
                      <Star className="w-6 h-6 text-blue-400 mr-3" />
                      <h3 className="text-xl font-bold text-white">{contribution.title}</h3>
                    </div>
                    <p className="text-gray-300 mb-2">{contribution.description}</p>
                    <div className="flex items-center text-sm">
                      <Clock className="w-4 h-4 text-blue-400 mr-2" />
                      <span className="text-blue-300">{contribution.time}</span>
                    </div>
                  </div>
                  <div className="mt-4 md:mt-0 md:ml-6">
                    <span className="bg-blue-500/20 text-blue-300 px-4 py-2 rounded-full text-sm font-medium">
                      {contribution.participants}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Preparation Timeline */}
        <section className="mb-16">
          <h2 className="text-4xl font-bold text-blue-400 mb-12 text-center">Preparation Timeline</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {preparations.map((prep, index) => (
              <div 
                key={index}
                className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-blue-500/20 text-center relative"
              >
                <div className="w-12 h-12 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold text-lg mx-auto mb-4">
                  {index + 1}
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{prep.phase}</h3>
                <p className="text-blue-300 text-sm mb-4 font-medium">{prep.duration}</p>
                <div className="space-y-1">
                  {prep.activities.map((activity, actIndex) => (
                    <p key={actIndex} className="text-gray-300 text-xs">• {activity}</p>
                  ))}
                </div>
                {index < preparations.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-3 w-6 h-0.5 bg-blue-400"></div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Past Convocations */}
        <section className="mb-16">
          <h2 className="text-4xl font-bold text-blue-400 mb-12 text-center">Past Convocations</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {pastHighlights.map((past, index) => (
              <div 
                key={index}
                className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-blue-500/20 hover:bg-gray-700/50 transition-all duration-300"
              >
                <div className="text-center">
                  <Award className="w-12 h-12 text-blue-400 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-white mb-4">Convocation {past.year}</h3>
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <p className="text-blue-300 font-bold text-lg">{past.graduates}</p>
                      <p className="text-gray-400">Graduates</p>
                    </div>
                    <div>
                      <p className="text-blue-300 font-bold text-lg">{past.performances}</p>
                      <p className="text-gray-400">Performances</p>
                    </div>
                    <div>
                      <p className="text-blue-300 font-bold text-lg">{past.duration}</p>
                      <p className="text-gray-400">Duration</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Volunteer Roles */}
        <section className="mb-16">
          <h2 className="text-4xl font-bold text-blue-400 mb-12 text-center">Volunteer Opportunities</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {roles.map((role, index) => (
              <div 
                key={index}
                className="bg-gradient-to-br from-blue-800/30 to-indigo-800/30 rounded-xl p-6 border border-blue-500/20 hover:border-blue-400/50 transform hover:scale-105 transition-all duration-300 text-center"
              >
                <div className="text-4xl mb-4">{role.icon}</div>
                <h3 className="text-xl font-bold text-white mb-2">{role.title}</h3>
                <p className="text-blue-200 text-sm">{role.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Participation CTA */}
        <section className="text-center">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-8">
            <h2 className="text-3xl font-bold text-white mb-4">Be Part of This Prestigious Event</h2>
            <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
              Join us in making the convocation ceremony a truly memorable experience for our graduating students. 
              Your artistic contribution will add grace and beauty to this important milestone in their academic journey.
            </p>
            <button className="bg-white text-blue-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-50 transform hover:scale-105 transition-all duration-300 shadow-lg">
              Volunteer for Convocation
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};

export default ConvocationEvent;