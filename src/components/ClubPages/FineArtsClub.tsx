import React from 'react';
import { Palette, Award, Calendar, ArrowLeft, Brush, Image, Sparkles } from 'lucide-react';

interface FineArtsClubProps {
  onBack: () => void;
}

const FineArtsClub: React.FC<FineArtsClubProps> = ({ onBack }) => {
  const artForms = [
    { name: "Painting", description: "Oil, acrylic, and watercolor masterpieces", icon: "🎨" },
    { name: "Sketching", description: "Pencil, charcoal, and digital illustrations", icon: "✏️" },
    { name: "Digital Art", description: "Modern digital creations and designs", icon: "💻" },
    { name: "Sculpture", description: "3D artistic expressions and installations", icon: "🗿" }
  ];

  const exhibitions = [
    { title: "Colors of Campus", date: "Feb 2024", artworks: "45", visitors: "1200+" },
    { title: "Digital Dreams", date: "Nov 2023", artworks: "30", visitors: "800+" },
    { title: "Heritage Reimagined", date: "Aug 2023", artworks: "60", visitors: "1500+" }
  ];

  const workshops = [
    { name: "Portrait Drawing Masterclass", date: "March 12, 2025", level: "Intermediate" },
    { name: "Digital Art Fundamentals", date: "March 28, 2025", level: "Beginner" },
    { name: "Abstract Painting Workshop", date: "April 15, 2025", level: "All Levels" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-gray-900 to-teal-900">
      {/* Header */}
      <div className="relative h-96 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/1047442/pexels-photo-1047442.jpeg)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-900/80 to-teal-900/80" />
        
        <button
          onClick={onBack}
          className="absolute top-8 left-8 flex items-center text-white hover:text-indigo-300 transition-colors duration-300 z-10"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to Home
        </button>

        <div className="relative z-10 h-full flex items-center justify-center text-center px-4">
          <div>
            <h1 className="text-6xl font-bold text-white mb-4">
              Fine Arts <span className="text-indigo-400">Club</span>
            </h1>
            <p className="text-2xl text-indigo-200 mb-6">
              Creating Visual Poetry
            </p>
            <div className="flex justify-center space-x-4">
              <div className="bg-white/20 backdrop-blur-sm rounded-full px-6 py-2">
                <span className="text-white font-medium">40+ Artists</span>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-full px-6 py-2">
                <span className="text-white font-medium">100+ Artworks</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* About Section */}
        <section className="mb-16">
          <h2 className="text-4xl font-bold text-indigo-400 mb-8 text-center">About Our Fine Arts Club</h2>
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-indigo-500/20">
            <p className="text-gray-300 text-lg leading-relaxed text-center max-w-4xl mx-auto">
              The Fine Arts Club is where imagination takes visual form and creativity knows no boundaries. 
              We are a community of artists who express themselves through colors, lines, textures, and digital mediums. 
              From traditional painting and sketching to cutting-edge digital art and sculpture, our members explore 
              every facet of visual arts. We believe that art has the power to inspire, provoke thought, and bring 
              beauty into the world, one masterpiece at a time.
            </p>
          </div>
        </section>

        {/* Art Forms */}
        <section className="mb-16">
          <h2 className="text-4xl font-bold text-indigo-400 mb-12 text-center">Art Forms We Explore</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {artForms.map((form, index) => (
              <div 
                key={index}
                className="bg-gradient-to-br from-indigo-800/30 to-teal-800/30 rounded-xl p-6 border border-indigo-500/20 hover:border-indigo-400/50 transform hover:scale-105 transition-all duration-300"
              >
                <div className="text-4xl mb-4 text-center">{form.icon}</div>
                <h3 className="text-xl font-bold text-white mb-2 text-center">{form.name}</h3>
                <p className="text-indigo-200 text-center text-sm">{form.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Recent Exhibitions */}
        <section className="mb-16">
          <h2 className="text-4xl font-bold text-indigo-400 mb-12 text-center">Recent Exhibitions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {exhibitions.map((exhibition, index) => (
              <div 
                key={index}
                className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-indigo-500/20 hover:bg-gray-700/50 transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-4">
                  <Image className="w-8 h-8 text-indigo-400" />
                  <span className="text-indigo-300 text-sm font-medium">{exhibition.date}</span>
                </div>
                <h3 className="text-xl font-bold text-white mb-4">{exhibition.title}</h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="text-center">
                    <p className="text-indigo-300 font-bold text-lg">{exhibition.artworks}</p>
                    <p className="text-gray-400">Artworks</p>
                  </div>
                  <div className="text-center">
                    <p className="text-indigo-300 font-bold text-lg">{exhibition.visitors}</p>
                    <p className="text-gray-400">Visitors</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Workshops */}
        <section className="mb-16">
          <h2 className="text-4xl font-bold text-indigo-400 mb-12 text-center">Art Workshops</h2>
          <div className="space-y-4">
            {workshops.map((workshop, index) => (
              <div 
                key={index}
                className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-indigo-500/20 flex items-center justify-between hover:bg-gray-700/50 transition-all duration-300"
              >
                <div className="flex items-center">
                  <Brush className="w-8 h-8 text-indigo-400 mr-4" />
                  <div>
                    <h3 className="text-xl font-bold text-white">{workshop.name}</h3>
                    <p className="text-gray-400">Instructor: {workshop.instructor}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-indigo-300 font-medium">{workshop.date}</p>
                  <span className="bg-indigo-500/20 text-indigo-300 px-3 py-1 rounded-full text-sm">
                    {workshop.level}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Gallery Preview */}
        <section className="mb-16">
          <h2 className="text-4xl font-bold text-indigo-400 mb-12 text-center">Featured Artworks</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              'https://images.pexels.com/photos/1047442/pexels-photo-1047442.jpeg',
              'https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg',
              'https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg'
            ].map((image, index) => (
              <div 
                key={index}
                className="relative overflow-hidden rounded-xl group cursor-pointer"
              >
                <img 
                  src={image} 
                  alt={`Artwork ${index + 1}`}
                  className="w-full h-64 object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                  <div className="p-4">
                    <p className="text-white font-medium">Student Artwork {index + 1}</p>
                    <p className="text-indigo-300 text-sm">Mixed Media</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Join CTA */}
        <section className="text-center">
          <div className="bg-gradient-to-r from-indigo-600 to-teal-600 rounded-2xl p-8">
            <h2 className="text-3xl font-bold text-white mb-4">Ready to Create Art?</h2>
            <p className="text-indigo-100 mb-6 max-w-2xl mx-auto">
              Join our artistic community and let your creativity flourish. Whether you're a seasoned artist or just 
              starting your creative journey, we provide the space, tools, and guidance to help you grow.
            </p>
            <button className="bg-white text-indigo-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-indigo-50 transform hover:scale-105 transition-all duration-300 shadow-lg">
              Start Creating
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};

export default FineArtsClub;