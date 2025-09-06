import React from 'react';
import { ArrowLeft, Calendar, Star, Music, Drama, Palette, Users, Clock, Ticket, Trophy } from 'lucide-react';

interface CulturalNightEventProps {
  onBack: () => void;
}

const CulturalNightEvent: React.FC<CulturalNightEventProps> = ({ onBack }) => {
  const performances = [
    { 
      time: "6:00 PM", 
      title: "Opening Act", 
      description: "Welcome performance by all clubs",
      club: "All Clubs",
      duration: "15 min"
    },
    { 
      time: "6:15 PM", 
      title: "Classical Fusion", 
      description: "Traditional meets contemporary dance",
      club: "Dance Club",
      duration: "20 min"
    },
    { 
      time: "6:35 PM", 
      title: "Musical Journey", 
      description: "From folk to modern hits",
      club: "Music Club",
      duration: "25 min"
    },
    { 
      time: "7:00 PM", 
      title: "Drama Showcase", 
      description: "Short plays and monologues",
      club: "Drama Club",
      duration: "30 min"
    },
    { 
      time: "7:30 PM", 
      title: "Art Live", 
      description: "Live painting and digital art creation",
      club: "Fine Arts",
      duration: "20 min"
    },
    { 
      time: "8:00 PM", 
      title: "Grand Finale", 
      description: "Collaborative performance by all clubs",
      club: "All Clubs",
      duration: "25 min"
    }
  ];

  const features = [
    { title: "Live Performances", description: "Non-stop entertainment for 3+ hours", icon: "🎪" },
    { title: "Interactive Sessions", description: "Audience participation and games", icon: "🎮" },
    { title: "Food Stalls", description: "Delicious snacks and beverages", icon: "🍿" },
    { title: "Photo Booth", description: "Capture memories with friends", icon: "📸" }
  ];

  const ticketInfo = [
    { type: "Student Pass", price: "₹100", benefits: ["Entry to all performances", "Snacks included", "Photo booth access"] },
    { type: "Faculty Pass", price: "₹200", benefits: ["Premium seating", "Dinner included", "Meet & greet with performers"] },
    { type: "Alumni Pass", price: "₹300", benefits: ["VIP seating", "Full meal", "Backstage tour", "Souvenir kit"] }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-900 via-gray-900 to-fuchsia-900">
      {/* Header */}
      <div className="relative h-96 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/1047442/pexels-photo-1047442.jpeg)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-violet-900/80 to-fuchsia-900/80" />
        
        <button
          onClick={onBack}
          className="absolute top-8 left-8 flex items-center text-white hover:text-violet-300 transition-colors duration-300 z-10"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to Home
        </button>

        <div className="relative z-10 h-full flex items-center justify-center text-center px-4">
          <div>
            <h1 className="text-6xl font-bold text-white mb-4">
              Cultural <span className="text-violet-400">Night</span> 2025
            </h1>
            <p className="text-2xl text-violet-200 mb-6">
              An Evening of Artistic Brilliance
            </p>
            <div className="flex justify-center space-x-4">
              <div className="bg-white/20 backdrop-blur-sm rounded-full px-6 py-2">
                <span className="text-white font-medium">March 30, 2025</span>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-full px-6 py-2">
                <span className="text-white font-medium">6:00 PM - 9:00 PM</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* About Cultural Night */}
        <section className="mb-16">
          <h2 className="text-4xl font-bold text-violet-400 mb-8 text-center">About Cultural Night</h2>
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-violet-500/20">
            <p className="text-gray-300 text-lg leading-relaxed text-center max-w-4xl mx-auto">
              Cultural Night is our monthly showcase event where all four clubs come together to present their finest 
              performances in an intimate, engaging setting. This evening celebration provides a platform for both 
              seasoned performers and newcomers to display their talents, experiment with new ideas, and connect with 
              the university community. It's a perfect blend of entertainment, artistry, and cultural appreciation 
              that brings the entire MMMUT family together for an unforgettable experience.
            </p>
          </div>
        </section>

        {/* Performance Schedule */}
        <section className="mb-16">
          <h2 className="text-4xl font-bold text-violet-400 mb-12 text-center">Performance Schedule</h2>
          <div className="space-y-4">
            {performances.map((performance, index) => (
              <div 
                key={index}
                className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-violet-500/20 hover:bg-gray-700/50 transition-all duration-300"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between">
                  <div className="flex items-center flex-1">
                    <div className="w-16 h-16 bg-violet-500 rounded-full flex items-center justify-center mr-4">
                      <Clock className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white">{performance.title}</h3>
                      <p className="text-gray-300 text-sm mb-1">{performance.description}</p>
                      <div className="flex items-center space-x-4 text-xs">
                        <span className="text-violet-300">{performance.time}</span>
                        <span className="text-gray-400">Duration: {performance.duration}</span>
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 md:mt-0">
                    <span className="bg-violet-500/20 text-violet-300 px-4 py-2 rounded-full text-sm">
                      {performance.club}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Event Features */}
        <section className="mb-16">
          <h2 className="text-4xl font-bold text-violet-400 mb-12 text-center">Event Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="bg-gradient-to-br from-violet-800/30 to-fuchsia-800/30 rounded-xl p-6 border border-violet-500/20 hover:border-violet-400/50 transform hover:scale-105 transition-all duration-300 text-center"
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                <p className="text-violet-200 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Ticket Information */}
        <section className="mb-16">
          <h2 className="text-4xl font-bold text-violet-400 mb-12 text-center">Ticket Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ticketInfo.map((ticket, index) => (
              <div 
                key={index}
                className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-violet-500/20 hover:bg-gray-700/50 transition-all duration-300"
              >
                <div className="text-center">
                  <Ticket className="w-12 h-12 text-violet-400 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-white mb-2">{ticket.type}</h3>
                  <p className="text-3xl font-bold text-violet-400 mb-4">{ticket.price}</p>
                  <div className="space-y-2">
                    {ticket.benefits.map((benefit, benefitIndex) => (
                      <p key={benefitIndex} className="text-gray-300 text-sm flex items-center">
                        <Star className="w-3 h-3 text-violet-400 mr-2" />
                        {benefit}
                      </p>
                    ))}
                  </div>
                  <button className="w-full mt-4 bg-violet-500 text-white px-4 py-2 rounded-lg font-medium hover:bg-violet-400 transition-colors duration-300">
                    Book Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Join CTA */}
        <section className="text-center">
          <div className="bg-gradient-to-r from-violet-600 to-fuchsia-600 rounded-2xl p-8">
            <h2 className="text-3xl font-bold text-white mb-4">Experience the Magic of Cultural Night</h2>
            <p className="text-violet-100 mb-6 max-w-2xl mx-auto">
              Join us for an evening filled with spectacular performances, artistic excellence, and cultural celebration. 
              Whether you're performing or attending, Cultural Night promises to be an unforgettable experience.
            </p>
            <div className="flex justify-center space-x-4">
              <button className="bg-white text-violet-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-violet-50 transform hover:scale-105 transition-all duration-300 shadow-lg">
                Get Tickets
              </button>
              <button className="bg-violet-800 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-violet-700 transform hover:scale-105 transition-all duration-300 shadow-lg">
                Perform with Us
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default CulturalNightEvent;