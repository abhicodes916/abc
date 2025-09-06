import React from 'react';
import { Drama, Award, Calendar, ArrowLeft, Users, Star, Mic } from 'lucide-react';

interface DramaClubProps {
  onBack: () => void;
}

const DramaClub: React.FC<DramaClubProps> = ({ onBack }) => {
  const productions = [
    { title: "Romeo and Juliet", year: "2024", type: "Classic", audience: "500+" },
    { title: "The Social Network", year: "2023", type: "Contemporary", audience: "800+" },
    { title: "Mughal-E-Azam", year: "2023", type: "Historical", audience: "1000+" }
  ];

  const skills = [
    { name: "Acting", description: "Character development and performance", icon: "🎭" },
    { name: "Direction", description: "Creative vision and leadership", icon: "🎬" },
    { name: "Scriptwriting", description: "Storytelling and dialogue", icon: "✍️" },
    { name: "Stage Design", description: "Visual storytelling elements", icon: "🎨" }
  ];

  const workshops = [
    { name: "Method Acting Workshop", date: "March 10, 2025", instructor: "Prof. Sharma" },
    { name: "Voice Modulation Training", date: "March 25, 2025", instructor: "Ms. Priya" },
    { name: "Stage Presence Masterclass", date: "April 8, 2025", instructor: "Mr. Rajesh" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-900 via-gray-900 to-orange-900">
      {/* Header */}
      <div className="relative h-96 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/1047930/pexels-photo-1047930.jpeg)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-red-900/80 to-orange-900/80" />
        
        <button
          onClick={onBack}
          className="absolute top-8 left-8 flex items-center text-white hover:text-red-300 transition-colors duration-300 z-10"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to Home
        </button>

        <div className="relative z-10 h-full flex items-center justify-center text-center px-4">
          <div>
            <h1 className="text-6xl font-bold text-white mb-4">
              Drama <span className="text-red-400">Club</span>
            </h1>
            <p className="text-2xl text-red-200 mb-6">
              Where Stories Come to Life
            </p>
            <div className="flex justify-center space-x-4">
              <div className="bg-white/20 backdrop-blur-sm rounded-full px-6 py-2">
                <span className="text-white font-medium">35+ Actors</span>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-full px-6 py-2">
                <span className="text-white font-medium">15+ Productions</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* About Section */}
        <section className="mb-16">
          <h2 className="text-4xl font-bold text-red-400 mb-8 text-center">About Our Drama Club</h2>
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-red-500/20">
            <p className="text-gray-300 text-lg leading-relaxed text-center max-w-4xl mx-auto">
              The Drama Club is the theatrical heart of Cultural Synod, where students transform into characters, 
              stories unfold on stage, and audiences are transported to different worlds. We specialize in both 
              classical and contemporary theater, nurturing actors, directors, scriptwriters, and stage designers. 
              From Shakespearean classics to modern social dramas, we bring powerful narratives to life through 
              passionate performances that resonate with our university community.
            </p>
          </div>
        </section>

        {/* Skills Development */}
        <section className="mb-16">
          <h2 className="text-4xl font-bold text-red-400 mb-12 text-center">Skills We Develop</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skills.map((skill, index) => (
              <div 
                key={index}
                className="bg-gradient-to-br from-red-800/30 to-orange-800/30 rounded-xl p-6 border border-red-500/20 hover:border-red-400/50 transform hover:scale-105 transition-all duration-300"
              >
                <div className="text-4xl mb-4 text-center">{skill.icon}</div>
                <h3 className="text-xl font-bold text-white mb-2 text-center">{skill.name}</h3>
                <p className="text-red-200 text-center text-sm">{skill.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Recent Productions */}
        <section className="mb-16">
          <h2 className="text-4xl font-bold text-red-400 mb-12 text-center">Recent Productions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {productions.map((production, index) => (
              <div 
                key={index}
                className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-red-500/20 hover:bg-gray-700/50 transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-4">
                  <Drama className="w-8 h-8 text-red-400" />
                  <span className="bg-red-500/20 text-red-300 px-3 py-1 rounded-full text-sm">
                    {production.type}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{production.title}</h3>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-400">{production.year}</span>
                  <span className="text-red-300 font-medium">{production.audience} audience</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Workshops */}
        <section className="mb-16">
          <h2 className="text-4xl font-bold text-red-400 mb-12 text-center">Upcoming Workshops</h2>
          <div className="space-y-4">
            {workshops.map((workshop, index) => (
              <div 
                key={index}
                className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-red-500/20 flex items-center justify-between hover:bg-gray-700/50 transition-all duration-300"
              >
                <div className="flex items-center">
                  <Mic className="w-8 h-8 text-red-400 mr-4" />
                  <div>
                    <h3 className="text-xl font-bold text-white">{workshop.name}</h3>
                    <p className="text-gray-400">Instructor: {workshop.instructor}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-red-300 font-medium">{workshop.date}</p>
                  <p className="text-gray-400 text-sm">Free for members</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Join CTA */}
        <section className="text-center">
          <div className="bg-gradient-to-r from-red-600 to-orange-600 rounded-2xl p-8">
            <h2 className="text-3xl font-bold text-white mb-4">Ready to Take the Stage?</h2>
            <p className="text-red-100 mb-6 max-w-2xl mx-auto">
              Join our drama family and discover the actor within you. From your first audition to standing ovations, 
              we'll guide you through an incredible journey of theatrical excellence.
            </p>
            <button className="bg-white text-red-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-red-50 transform hover:scale-105 transition-all duration-300 shadow-lg">
              Audition Now
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};

export default DramaClub;