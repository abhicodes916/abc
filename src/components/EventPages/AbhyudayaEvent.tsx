import React from 'react';
import { ArrowLeft, Calendar, MapPin, Users, Trophy, Star, Clock, Ticket } from 'lucide-react';

interface AbhyudayaEventProps {
  onBack: () => void;
}

const AbhyudayaEvent: React.FC<AbhyudayaEventProps> = ({ onBack }) => {
  const competitions = [
    { name: "Solo Dance", category: "Dance", prize: "₹15,000", participants: "100+" },
    { name: "Group Dance", category: "Dance", prize: "₹25,000", participants: "50+" },
    { name: "Street Play", category: "Drama", prize: "₹20,000", participants: "30+" },
    { name: "Mono Acting", category: "Drama", prize: "₹10,000", participants: "80+" },
    { name: "Painting", category: "Fine Arts", prize: "₹12,000", participants: "60+" },
    { name: "Digital Art", category: "Fine Arts", prize: "₹8,000", participants: "40+" },
    { name: "Solo Singing", category: "Music", prize: "₹15,000", participants: "120+" },
    { name: "Band Performance", category: "Music", prize: "₹30,000", participants: "25+" }
  ];

  const schedule = [
    { day: "Day 1", date: "April 15, 2025", events: ["Opening Ceremony", "Solo Dance", "Mono Acting", "Painting"] },
    { day: "Day 2", date: "April 16, 2025", events: ["Group Dance", "Street Play", "Solo Singing", "Digital Art"] },
    { day: "Day 3", date: "April 17, 2025", events: ["Band Performance", "Cultural Night", "Prize Distribution", "Closing Ceremony"] }
  ];

  const highlights = [
    { title: "Celebrity Performances", description: "Renowned artists and performers grace our stage" },
    { title: "Inter-College Competition", description: "Students from 50+ colleges participate" },
    { title: "Cultural Workshops", description: "Learn from industry professionals" },
    { title: "Food Festival", description: "Diverse culinary experiences from across India" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-gray-900 to-pink-900">
      {/* Header */}
      <div className="relative h-96 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-purple-900/90 to-pink-900/90" />
        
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
              <span className="text-purple-400">Abhyudaya</span> 2025
            </h1>
            <p className="text-2xl text-purple-200 mb-6">
              The Grand Cultural Festival of MMMUT
            </p>
            <div className="flex justify-center space-x-4 mb-6">
              <div className="bg-white/20 backdrop-blur-sm rounded-full px-6 py-2">
                <span className="text-white font-medium">April 15-17, 2025</span>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-full px-6 py-2">
                <span className="text-white font-medium">3 Days of Culture</span>
              </div>
            </div>
            <button className="bg-purple-500 text-white px-8 py-3 rounded-xl font-bold hover:bg-purple-400 transform hover:scale-105 transition-all duration-300 shadow-lg">
              Register for Events
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* About Abhyudaya */}
        <section className="mb-16">
          <h2 className="text-4xl font-bold text-purple-400 mb-8 text-center">About Abhyudaya</h2>
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-purple-500/20">
            <p className="text-gray-300 text-lg leading-relaxed text-center max-w-4xl mx-auto">
              Abhyudaya is the crown jewel of MMMUT's cultural calendar - a spectacular three-day festival that transforms 
              our campus into a vibrant hub of artistic expression. This annual celebration brings together thousands of 
              students from across the region to compete, perform, and celebrate the rich tapestry of Indian culture. 
              From electrifying dance battles to soul-stirring musical performances, from thought-provoking dramas to 
              stunning visual art displays, Abhyudaya showcases the incredible talent and creativity of our student community.
            </p>
          </div>
        </section>

        {/* Event Highlights */}
        <section className="mb-16">
          <h2 className="text-4xl font-bold text-purple-400 mb-12 text-center">Festival Highlights</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map((highlight, index) => (
              <div 
                key={index}
                className="bg-gradient-to-br from-purple-800/30 to-pink-800/30 rounded-xl p-6 border border-purple-500/20 hover:border-purple-400/50 transform hover:scale-105 transition-all duration-300"
              >
                <Star className="w-8 h-8 text-purple-400 mb-4" />
                <h3 className="text-xl font-bold text-white mb-2">{highlight.title}</h3>
                <p className="text-purple-200 text-sm">{highlight.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Competitions */}
        <section className="mb-16">
          <h2 className="text-4xl font-bold text-purple-400 mb-12 text-center">Competitions & Prizes</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {competitions.map((comp, index) => (
              <div 
                key={index}
                className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-purple-500/20 hover:bg-gray-700/50 transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-4">
                  <Trophy className="w-6 h-6 text-purple-400" />
                  <span className="bg-purple-500/20 text-purple-300 px-2 py-1 rounded-full text-xs">
                    {comp.category}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{comp.name}</h3>
                <div className="space-y-1 text-sm">
                  <p className="text-purple-300 font-semibold">Prize: {comp.prize}</p>
                  <p className="text-gray-400">Participants: {comp.participants}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Schedule */}
        <section className="mb-16">
          <h2 className="text-4xl font-bold text-purple-400 mb-12 text-center">Event Schedule</h2>
          <div className="space-y-6">
            {schedule.map((day, index) => (
              <div 
                key={index}
                className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-purple-500/20"
              >
                <div className="flex items-center mb-4">
                  <Calendar className="w-8 h-8 text-purple-400 mr-4" />
                  <div>
                    <h3 className="text-2xl font-bold text-white">{day.day}</h3>
                    <p className="text-purple-300">{day.date}</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {day.events.map((event, eventIndex) => (
                    <div 
                      key={eventIndex}
                      className="bg-purple-500/10 rounded-lg p-3 text-center"
                    >
                      <p className="text-white font-medium text-sm">{event}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Registration CTA */}
        <section className="text-center">
          <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-8">
            <h2 className="text-3xl font-bold text-white mb-4">Ready to Shine at Abhyudaya?</h2>
            <p className="text-purple-100 mb-6 max-w-2xl mx-auto">
              Join thousands of talented students in the most anticipated cultural festival of the year. 
              Showcase your skills, win exciting prizes, and create memories that will last a lifetime.
            </p>
            <button className="bg-white text-purple-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-purple-50 transform hover:scale-105 transition-all duration-300 shadow-lg">
              Register for Abhyudaya
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};

export default AbhyudayaEvent;