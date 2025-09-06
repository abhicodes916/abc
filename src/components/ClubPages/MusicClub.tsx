import React from 'react';
import { Music, Award, Calendar, ArrowLeft, Headphones, Mic, Volume2 } from 'lucide-react';

interface MusicClubProps {
  onBack: () => void;
}

const MusicClub: React.FC<MusicClubProps> = ({ onBack }) => {
  const musicGenres = [
    { name: "Classical", description: "Traditional Indian and Western classical", icon: "🎼" },
    { name: "Contemporary", description: "Modern pop, rock, and fusion", icon: "🎸" },
    { name: "Folk", description: "Regional and cultural folk music", icon: "🪕" },
    { name: "Instrumental", description: "Piano, guitar, drums, and more", icon: "🎹" }
  ];

  const performances = [
    { title: "Harmony Night", date: "Jan 2024", audience: "800+", type: "Concert" },
    { title: "Fusion Fest", date: "Oct 2023", audience: "600+", type: "Competition" },
    { title: "Classical Evening", date: "Aug 2023", audience: "500+", type: "Recital" }
  ];

  const sessions = [
    { name: "Vocal Training Session", date: "March 14, 2025", instructor: "Ms. Kavya" },
    { name: "Guitar Masterclass", date: "March 30, 2025", instructor: "Mr. Arjun" },
    { name: "Music Production Workshop", date: "April 12, 2025", instructor: "DJ Rohit" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-gray-900 to-cyan-900">
      {/* Header */}
      <div className="relative h-96 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 to-cyan-900/80" />
        
        <button
          onClick={onBack}
          className="absolute top-8 left-8 flex items-center text-white hover:text-blue-300 transition-colors duration-300 z-10"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to Home
        </button>

        <div className="relative z-10 h-full flex items-center justify-center text-center px-4">
          <div>
            <h1 className="text-6xl font-bold text-white mb-4">
              Music <span className="text-blue-400">Club</span>
            </h1>
            <p className="text-2xl text-blue-200 mb-6">
              Harmonizing Hearts and Souls
            </p>
            <div className="flex justify-center space-x-4">
              <div className="bg-white/20 backdrop-blur-sm rounded-full px-6 py-2">
                <span className="text-white font-medium">60+ Musicians</span>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-full px-6 py-2">
                <span className="text-white font-medium">20+ Instruments</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* About Section */}
        <section className="mb-16">
          <h2 className="text-4xl font-bold text-blue-400 mb-8 text-center">About Our Music Club</h2>
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-blue-500/20">
            <p className="text-gray-300 text-lg leading-relaxed text-center max-w-4xl mx-auto">
              The Music Club is the melodic soul of Cultural Synod, where voices harmonize and instruments create magic. 
              We celebrate all forms of music - from soul-stirring classical ragas to energetic contemporary beats, 
              from traditional folk melodies to modern fusion experiments. Our members are vocalists, instrumentalists, 
              composers, and music producers who come together to create unforgettable musical experiences that resonate 
              throughout the MMMUT campus and beyond.
            </p>
          </div>
        </section>

        {/* Music Genres */}
        <section className="mb-16">
          <h2 className="text-4xl font-bold text-blue-400 mb-12 text-center">Musical Genres We Master</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {musicGenres.map((genre, index) => (
              <div 
                key={index}
                className="bg-gradient-to-br from-blue-800/30 to-cyan-800/30 rounded-xl p-6 border border-blue-500/20 hover:border-blue-400/50 transform hover:scale-105 transition-all duration-300"
              >
                <div className="text-4xl mb-4 text-center">{genre.icon}</div>
                <h3 className="text-xl font-bold text-white mb-2 text-center">{genre.name}</h3>
                <p className="text-blue-200 text-center text-sm">{genre.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Recent Performances */}
        <section className="mb-16">
          <h2 className="text-4xl font-bold text-blue-400 mb-12 text-center">Recent Performances</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {performances.map((performance, index) => (
              <div 
                key={index}
                className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-blue-500/20 hover:bg-gray-700/50 transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-4">
                  <Volume2 className="w-8 h-8 text-blue-400" />
                  <span className="bg-blue-500/20 text-blue-300 px-3 py-1 rounded-full text-sm">
                    {performance.type}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{performance.title}</h3>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-400">{performance.date}</span>
                  <span className="text-blue-300 font-medium">{performance.audience} audience</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Music Sessions */}
        <section className="mb-16">
          <h2 className="text-4xl font-bold text-blue-400 mb-12 text-center">Upcoming Sessions</h2>
          <div className="space-y-4">
            {sessions.map((session, index) => (
              <div 
                key={index}
                className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-blue-500/20 flex items-center justify-between hover:bg-gray-700/50 transition-all duration-300"
              >
                <div className="flex items-center">
                  <Headphones className="w-8 h-8 text-blue-400 mr-4" />
                  <div>
                    <h3 className="text-xl font-bold text-white">{session.name}</h3>
                    <p className="text-gray-400">Instructor: {session.instructor}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-blue-300 font-medium">{session.date}</p>
                  <p className="text-gray-400 text-sm">Open to all members</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Join CTA */}
        <section className="text-center">
          <div className="bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl p-8">
            <h2 className="text-3xl font-bold text-white mb-4">Ready to Make Music?</h2>
            <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
              Join our musical family and let your voice be heard. Whether you sing, play instruments, or create beats, 
              we have a place for every musical soul in our harmonious community.
            </p>
            <button className="bg-white text-blue-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-50 transform hover:scale-105 transition-all duration-300 shadow-lg">
              Join the Band
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};

export default MusicClub;