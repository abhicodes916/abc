import React from 'react';
import { ArrowLeft, Calendar, Users, Heart, Award, Camera, Music, Utensils } from 'lucide-react';

interface AlumniMeetEventProps {
  onBack: () => void;
}

const AlumniMeetEvent: React.FC<AlumniMeetEventProps> = ({ onBack }) => {
  const culturalPrograms = [
    { name: "Nostalgic Musical Evening", description: "Alumni and current students perform together", time: "7:00 PM - 9:00 PM" },
    { name: "Memory Lane Dance", description: "Recreating iconic performances from past years", time: "9:00 PM - 10:00 PM" },
    { name: "Drama Showcase", description: "Short plays featuring alumni stories", time: "6:00 PM - 7:00 PM" },
    { name: "Art Exhibition", description: "Displaying works from alumni and current artists", time: "All Day" }
  ];

  const highlights = [
    { title: "Reunion Performances", description: "Alumni showcase their continued artistic journey", icon: "🎭" },
    { title: "Mentorship Sessions", description: "Career guidance from successful alumni", icon: "🎓" },
    { title: "Cultural Networking", description: "Connect with industry professionals", icon: "🤝" },
    { title: "Memory Sharing", description: "Stories and experiences from the past", icon: "📸" }
  ];

  const alumniSpotlight = [
    { name: "Priya Sharma", batch: "2018", achievement: "Bollywood Choreographer", club: "Dance" },
    { name: "Rajesh Kumar", batch: "2017", achievement: "Theater Director", club: "Drama" },
    { name: "Anita Singh", batch: "2019", achievement: "Digital Artist", club: "Fine Arts" },
    { name: "Vikram Joshi", batch: "2016", achievement: "Music Producer", club: "Music" }
  ];

  const schedule = [
    { time: "10:00 AM", event: "Registration & Welcome Coffee" },
    { time: "11:00 AM", event: "Campus Tour & Photo Session" },
    { time: "1:00 PM", event: "Alumni Lunch & Networking" },
    { time: "3:00 PM", event: "Panel Discussion: 'Art After University'" },
    { time: "5:00 PM", event: "Cultural Programs Begin" },
    { time: "10:30 PM", event: "Closing Ceremony & Group Photo" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-900 via-gray-900 to-teal-900">
      {/* Header */}
      <div className="relative h-96 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/1047930/pexels-photo-1047930.jpeg)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-900/80 to-teal-900/80" />
        
        <button
          onClick={onBack}
          className="absolute top-8 left-8 flex items-center text-white hover:text-emerald-300 transition-colors duration-300 z-10"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to Home
        </button>

        <div className="relative z-10 h-full flex items-center justify-center text-center px-4">
          <div>
            <h1 className="text-6xl font-bold text-white mb-4">
              Alumni <span className="text-emerald-400">Meet</span> 2025
            </h1>
            <p className="text-2xl text-emerald-200 mb-6">
              Reconnecting Hearts, Reliving Memories
            </p>
            <div className="flex justify-center space-x-4">
              <div className="bg-white/20 backdrop-blur-sm rounded-full px-6 py-2">
                <span className="text-white font-medium">April 5, 2025</span>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-full px-6 py-2">
                <span className="text-white font-medium">200+ Alumni Expected</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* About Alumni Meet */}
        <section className="mb-16">
          <h2 className="text-4xl font-bold text-emerald-400 mb-8 text-center">About Alumni Meet</h2>
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-emerald-500/20">
            <p className="text-gray-300 text-lg leading-relaxed text-center max-w-4xl mx-auto">
              The Alumni Meet is a heartwarming celebration that bridges generations of Cultural Synod members. 
              This special event brings together our accomplished alumni with current students, creating a unique 
              platform for sharing experiences, mentorship, and artistic collaboration. We organize memorable 
              cultural programs that showcase the continued creative journey of our graduates while inspiring 
              current members to pursue their artistic dreams with passion and dedication.
            </p>
          </div>
        </section>

        {/* Event Highlights */}
        <section className="mb-16">
          <h2 className="text-4xl font-bold text-emerald-400 mb-12 text-center">Event Highlights</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map((highlight, index) => (
              <div 
                key={index}
                className="bg-gradient-to-br from-emerald-800/30 to-teal-800/30 rounded-xl p-6 border border-emerald-500/20 hover:border-emerald-400/50 transform hover:scale-105 transition-all duration-300"
              >
                <div className="text-4xl mb-4 text-center">{highlight.icon}</div>
                <h3 className="text-xl font-bold text-white mb-2 text-center">{highlight.title}</h3>
                <p className="text-emerald-200 text-center text-sm">{highlight.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Cultural Programs */}
        <section className="mb-16">
          <h2 className="text-4xl font-bold text-emerald-400 mb-12 text-center">Cultural Programs</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {culturalPrograms.map((program, index) => (
              <div 
                key={index}
                className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-emerald-500/20 hover:bg-gray-700/50 transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-4">
                  <Music className="w-8 h-8 text-emerald-400" />
                  <span className="bg-emerald-500/20 text-emerald-300 px-3 py-1 rounded-full text-sm">
                    {program.time}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{program.name}</h3>
                <p className="text-emerald-200 text-sm">{program.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Alumni Spotlight */}
        <section className="mb-16">
          <h2 className="text-4xl font-bold text-emerald-400 mb-12 text-center">Alumni Spotlight</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {alumniSpotlight.map((alumni, index) => (
              <div 
                key={index}
                className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-emerald-500/20 text-center hover:bg-gray-700/50 transition-all duration-300"
              >
                <div className="w-16 h-16 bg-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-bold text-white mb-1">{alumni.name}</h3>
                <p className="text-emerald-300 text-sm mb-2">Batch of {alumni.batch}</p>
                <p className="text-gray-300 text-sm mb-2">{alumni.achievement}</p>
                <span className="bg-emerald-500/20 text-emerald-300 px-3 py-1 rounded-full text-xs">
                  {alumni.club}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Event Schedule */}
        <section className="mb-16">
          <h2 className="text-4xl font-bold text-emerald-400 mb-12 text-center">Event Schedule</h2>
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-8 border border-emerald-500/20">
            <div className="space-y-4">
              {schedule.map((item, index) => (
                <div 
                  key={index}
                  className="flex items-center justify-between p-4 bg-emerald-500/10 rounded-lg hover:bg-emerald-500/20 transition-colors duration-300"
                >
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-emerald-500 rounded-full flex items-center justify-center mr-4">
                      <Clock className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-emerald-300 font-bold">{item.time}</p>
                      <p className="text-white">{item.event}</p>
                    </div>
                  </div>
                  <CheckCircle className="w-6 h-6 text-emerald-400" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Registration CTA */}
        <section className="text-center">
          <div className="bg-gradient-to-r from-emerald-600 to-teal-600 rounded-2xl p-8">
            <h2 className="text-3xl font-bold text-white mb-4">Join Us for This Special Reunion</h2>
            <p className="text-emerald-100 mb-6 max-w-2xl mx-auto">
              Whether you're an alumnus looking to reconnect or a current student eager to meet inspiring graduates, 
              this event promises to be a memorable celebration of our shared cultural heritage.
            </p>
            <div className="flex justify-center space-x-4">
              <button className="bg-white text-emerald-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-emerald-50 transform hover:scale-105 transition-all duration-300 shadow-lg">
                Alumni Registration
              </button>
              <button className="bg-emerald-800 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-emerald-700 transform hover:scale-105 transition-all duration-300 shadow-lg">
                Student Participation
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default AlumniMeetEvent;