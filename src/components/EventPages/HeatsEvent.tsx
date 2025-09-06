import React from 'react';
import { ArrowLeft, Calendar, Users, Flame, Target, Gift, Clock, CheckCircle } from 'lucide-react';

interface HeatsEventProps {
  onBack: () => void;
}

const HeatsEvent: React.FC<HeatsEventProps> = ({ onBack }) => {
  const inductionSteps = [
    { step: "1", title: "Registration", description: "Fill out the club registration form", status: "Open" },
    { step: "2", title: "Auditions", description: "Showcase your talent in your chosen club", status: "Upcoming" },
    { step: "3", title: "Selection", description: "Club coordinators review performances", status: "Pending" },
    { step: "4", title: "Welcome", description: "Official induction into Cultural Synod", status: "Final" }
  ];

  const clubAuditions = [
    { 
      club: "Dance Club", 
      date: "March 20, 2025", 
      time: "2:00 PM - 5:00 PM", 
      venue: "Main Auditorium",
      requirements: "Prepare a 2-minute solo performance in any dance style"
    },
    { 
      club: "Drama Club", 
      date: "March 22, 2025", 
      time: "3:00 PM - 6:00 PM", 
      venue: "Drama Hall",
      requirements: "Perform a 3-minute monologue or dialogue"
    },
    { 
      club: "Fine Arts Club", 
      date: "March 24, 2025", 
      time: "10:00 AM - 4:00 PM", 
      venue: "Art Studio",
      requirements: "Create an artwork on the spot (materials provided)"
    },
    { 
      club: "Music Club", 
      date: "March 26, 2025", 
      time: "1:00 PM - 5:00 PM", 
      venue: "Music Room",
      requirements: "Perform a song (vocal or instrumental) for 3 minutes"
    }
  ];

  const benefits = [
    { title: "Skill Development", description: "Professional training and workshops", icon: "🎯" },
    { title: "Performance Opportunities", description: "Regular shows and competitions", icon: "🎭" },
    { title: "Networking", description: "Connect with like-minded creatives", icon: "🤝" },
    { title: "Recognition", description: "Certificates and awards for excellence", icon: "🏆" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-900 via-gray-900 to-red-900">
      {/* Header */}
      <div className="relative h-96 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/1540406/pexels-photo-1540406.jpeg)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-orange-900/80 to-red-900/80" />
        
        <button
          onClick={onBack}
          className="absolute top-8 left-8 flex items-center text-white hover:text-orange-300 transition-colors duration-300 z-10"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to Home
        </button>

        <div className="relative z-10 h-full flex items-center justify-center text-center px-4">
          <div>
            <div className="flex justify-center mb-4">
              <Flame className="w-16 h-16 text-orange-400 animate-pulse" />
            </div>
            <h1 className="text-6xl font-bold text-white mb-4">
              <span className="text-orange-400">Heats</span> 2025
            </h1>
            <p className="text-2xl text-orange-200 mb-6">
              Your Gateway to Cultural Synod
            </p>
            <div className="flex justify-center space-x-4">
              <div className="bg-white/20 backdrop-blur-sm rounded-full px-6 py-2">
                <span className="text-white font-medium">March 20-26, 2025</span>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-full px-6 py-2">
                <span className="text-white font-medium">Open to All Years</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* About Heats */}
        <section className="mb-16">
          <h2 className="text-4xl font-bold text-orange-400 mb-8 text-center">About Heats</h2>
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-orange-500/20">
            <p className="text-gray-300 text-lg leading-relaxed text-center max-w-4xl mx-auto">
              Heats is the most exciting induction event of Cultural Synod, especially beloved by first-year students 
              eager to showcase their talents and join our creative family. This week-long series of auditions and 
              performances gives aspiring artists the opportunity to demonstrate their skills and passion across all 
              four clubs. It's not just an audition - it's a celebration of fresh talent, new beginnings, and the 
              start of incredible artistic journeys that will define your university experience.
            </p>
          </div>
        </section>

        {/* Induction Process */}
        <section className="mb-16">
          <h2 className="text-4xl font-bold text-orange-400 mb-12 text-center">Induction Process</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {inductionSteps.map((step, index) => (
              <div 
                key={index}
                className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-orange-500/20 text-center relative"
              >
                <div className="w-12 h-12 bg-orange-500 text-white rounded-full flex items-center justify-center font-bold text-lg mx-auto mb-4">
                  {step.step}
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                <p className="text-gray-300 text-sm mb-4">{step.description}</p>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  step.status === 'Open' ? 'bg-green-500/20 text-green-300' :
                  step.status === 'Upcoming' ? 'bg-orange-500/20 text-orange-300' :
                  'bg-gray-500/20 text-gray-300'
                }`}>
                  {step.status}
                </span>
                {index < inductionSteps.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-3 w-6 h-0.5 bg-orange-400"></div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Club Auditions */}
        <section className="mb-16">
          <h2 className="text-4xl font-bold text-orange-400 mb-12 text-center">Audition Schedule</h2>
          <div className="space-y-6">
            {clubAuditions.map((audition, index) => (
              <div 
                key={index}
                className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-6 border border-orange-500/20 hover:bg-gray-700/50 transition-all duration-300"
              >
                <div className="flex flex-col md:flex-row md:items-center justify-between">
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-white mb-2">{audition.club}</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                      <div className="flex items-center">
                        <Calendar className="w-4 h-4 text-orange-400 mr-2" />
                        <span className="text-gray-300">{audition.date}</span>
                      </div>
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 text-orange-400 mr-2" />
                        <span className="text-gray-300">{audition.time}</span>
                      </div>
                      <div className="flex items-center">
                        <MapPin className="w-4 h-4 text-orange-400 mr-2" />
                        <span className="text-gray-300">{audition.venue}</span>
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 md:mt-0 md:ml-6">
                    <button className="bg-orange-500 text-white px-6 py-2 rounded-lg font-medium hover:bg-orange-400 transition-colors duration-300">
                      Register
                    </button>
                  </div>
                </div>
                <div className="mt-4 p-4 bg-orange-500/10 rounded-lg">
                  <p className="text-orange-200 text-sm">
                    <strong>Requirements:</strong> {audition.requirements}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Benefits */}
        <section className="mb-16">
          <h2 className="text-4xl font-bold text-orange-400 mb-12 text-center">Why Join Cultural Synod?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <div 
                key={index}
                className="bg-gradient-to-br from-orange-800/30 to-red-800/30 rounded-xl p-6 border border-orange-500/20 hover:border-orange-400/50 transform hover:scale-105 transition-all duration-300 text-center"
              >
                <div className="text-4xl mb-4">{benefit.icon}</div>
                <h3 className="text-xl font-bold text-white mb-2">{benefit.title}</h3>
                <p className="text-orange-200 text-sm">{benefit.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Join CTA */}
        <section className="text-center">
          <div className="bg-gradient-to-r from-orange-600 to-red-600 rounded-2xl p-8">
            <h2 className="text-3xl font-bold text-white mb-4">Ready to Ignite Your Passion?</h2>
            <p className="text-orange-100 mb-6 max-w-2xl mx-auto">
              Don't miss this opportunity to become part of MMMUT's most vibrant cultural community. 
              Register now and take the first step towards an incredible artistic journey.
            </p>
            <button className="bg-white text-orange-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-orange-50 transform hover:scale-105 transition-all duration-300 shadow-lg">
              Start Your Journey
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};

export default HeatsEvent;