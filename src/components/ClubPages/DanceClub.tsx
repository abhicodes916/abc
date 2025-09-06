import React from 'react';
import { Users, Award, Calendar, ArrowLeft, Play, Star, Clock } from 'lucide-react';

interface DanceClubProps {
  onBack: () => void;
}

const DanceClub: React.FC<DanceClubProps> = ({ onBack }) => {
  const achievements = [
    { title: "Inter-University Championship", year: "2024", position: "1st Place" },
    { title: "Regional Dance Competition", year: "2023", position: "2nd Place" },
    { title: "State Cultural Festival", year: "2023", position: "Winner" }
  ];

  const danceStyles = [
    { name: "Classical", description: "Traditional Indian dance forms", icon: "🎭" },
    { name: "Contemporary", description: "Modern expressive movements", icon: "💃" },
    { name: "Hip-Hop", description: "Urban street dance styles", icon: "🕺" },
    { name: "Folk", description: "Regional cultural dances", icon: "🎪" }
  ];

  const upcomingEvents = [
    { name: "Dance Workshop", date: "March 15, 2025", type: "Training" },
    { name: "Inter-College Battle", date: "April 2, 2025", type: "Competition" },
    { name: "Cultural Night", date: "April 20, 2025", type: "Performance" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-gray-900 to-pink-900">
      {/* Header */}
      <div className="relative h-96 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/1540406/pexels-photo-1540406.jpeg)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-purple-900/80 to-pink-900/80" />
        
        <button
          onClick={onBack}
          className="absolute top-8 left-8 flex items-center text-white hover:text-purple-300 transition-colors duration-300 z-10"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to Home
        </button>

        <div className="relative z-10 h-full flex items-center justify-center text-center px-4">
          <div>
            <h1 className="text-6xl font-bold text-white mb-4">
              Dance <span className="text-purple-400">Club</span>
            </h1>
            <p className="text-2xl text-purple-200 mb-6">
              Where Movement Meets Emotion
            </p>
            <div className="flex justify-center space-x-4">
              <div className="bg-white/20 backdrop-blur-sm rounded-full px-6 py-2">
                <span className="text-white font-medium">50+ Active Members</span>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-full px-6 py-2">
                <span className="text-white font-medium">Est. 2010</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* About Section */}
        <section className="mb-16">
          <h2 className="text-4xl font-bold text-purple-400 mb-8 text-center">About Our Dance Club</h2>
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-purple-500/20">
            <p className="text-gray-300 text-lg leading-relaxed text-center max-w-4xl mx-auto">
              The Dance Club of Cultural Synod is where passion meets precision, and creativity flows through every movement. 
              We embrace all forms of dance - from classical Indian traditions to contemporary expressions, from energetic hip-hop 
              to graceful folk dances. Our members learn to tell stories through movement, express emotions through rhythm, 
              and create magic on stage that captivates audiences across the university and beyond.
            </p>
          </div>
        </section>

        {/* Dance Styles */}
        <section className="mb-16">
          <h2 className="text-4xl font-bold text-purple-400 mb-12 text-center">Dance Styles We Master</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {danceStyles.map((style, index) => (
              <div 
                key={index}
                className="bg-gradient-to-br from-purple-800/30 to-pink-800/30 rounded-xl p-6 border border-purple-500/20 hover:border-purple-400/50 transform hover:scale-105 transition-all duration-300"
              >
                <div className="text-4xl mb-4 text-center">{style.icon}</div>
                <h3 className="text-xl font-bold text-white mb-2 text-center">{style.name}</h3>
                <p className="text-purple-200 text-center text-sm">{style.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Achievements */}
        <section className="mb-16">
          <h2 className="text-4xl font-bold text-purple-400 mb-12 text-center">Our Achievements</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {achievements.map((achievement, index) => (
              <div 
                key={index}
                className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-purple-500/20 text-center hover:bg-gray-700/50 transition-all duration-300"
              >
                <Award className="w-12 h-12 text-purple-400 mx-auto mb-4" />
                <h3 className="text-lg font-bold text-white mb-2">{achievement.title}</h3>
                <p className="text-purple-300 font-semibold">{achievement.position}</p>
                <p className="text-gray-400 text-sm">{achievement.year}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Upcoming Events */}
        <section className="mb-16">
          <h2 className="text-4xl font-bold text-purple-400 mb-12 text-center">Upcoming Events</h2>
          <div className="space-y-4">
            {upcomingEvents.map((event, index) => (
              <div 
                key={index}
                className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-purple-500/20 flex items-center justify-between hover:bg-gray-700/50 transition-all duration-300"
              >
                <div className="flex items-center">
                  <Calendar className="w-8 h-8 text-purple-400 mr-4" />
                  <div>
                    <h3 className="text-xl font-bold text-white">{event.name}</h3>
                    <p className="text-gray-400">{event.date}</p>
                  </div>
                </div>
                <span className="bg-purple-500/20 text-purple-300 px-4 py-2 rounded-full text-sm font-medium">
                  {event.type}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Join CTA */}
        <section className="text-center">
          <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-8">
            <h2 className="text-3xl font-bold text-white mb-4">Ready to Dance with Us?</h2>
            <p className="text-purple-100 mb-6 max-w-2xl mx-auto">
              Join our vibrant dance community and discover your rhythm. Whether you're a beginner or experienced dancer, 
              we welcome all who share the passion for movement and expression.
            </p>
            <button className="bg-white text-purple-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-purple-50 transform hover:scale-105 transition-all duration-300 shadow-lg">
              Register Now
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};

export default DanceClub;