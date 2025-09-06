import React, { useState } from 'react';
import { Upload, User, Mail, Phone, GraduationCap, Calendar, MapPin, Heart, FileAudio, FileVideo, CheckCircle, AlertCircle } from 'lucide-react';

interface FormData {
  fullName: string;
  email: string;
  phone: string;
  studentId: string;
  year: string;
  branch: string;
  club: string;
  experience: string;
  motivation: string;
  portfolioFile: File | null;
}

const RegistrationForm: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    fullName: '',
    email: '',
    phone: '',
    studentId: '',
    year: '',
    branch: '',
    club: '',
    experience: 'beginner',
    motivation: '',
    portfolioFile: null
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setFormData(prev => ({
      ...prev,
      portfolioFile: file
    }));
  };

  const requiresPortfolio = ['dance', 'drama', 'music'].includes(formData.club);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');
    setErrorMessage('');

    try {
      const submitData = new FormData();
      
      // Append all form fields
      Object.entries(formData).forEach(([key, value]) => {
        if (key !== 'portfolioFile' && value) {
          submitData.append(key, value);
        }
      });

      // Append file if required and provided
      if (requiresPortfolio && formData.portfolioFile) {
        submitData.append('portfolioFile', formData.portfolioFile);
      }

      const response = await fetch('/api/registrations', {
        method: 'POST',
        body: submitData
      });

      const result = await response.json();

      if (response.ok) {
        setSubmitStatus('success');
        // Reset form
        setFormData({
          fullName: '',
          email: '',
          phone: '',
          studentId: '',
          year: '',
          branch: '',
          club: '',
          experience: 'beginner',
          motivation: '',
          portfolioFile: null
        });
      } else {
        setSubmitStatus('error');
        setErrorMessage(result.error || 'Registration failed');
      }
    } catch (error) {
      setSubmitStatus('error');
      setErrorMessage('Network error. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-amber-400 mb-4">
            Join Cultural Synod
          </h1>
          <p className="text-xl text-gray-300">
            Register for your preferred club and become part of MMMUT's creative community
          </p>
        </div>

        {submitStatus === 'success' && (
          <div className="mb-8 p-4 bg-green-900/50 border border-green-500 rounded-lg flex items-center">
            <CheckCircle className="w-5 h-5 text-green-400 mr-3" />
            <span className="text-green-300">Registration submitted successfully! We'll contact you soon.</span>
          </div>
        )}

        {submitStatus === 'error' && (
          <div className="mb-8 p-4 bg-red-900/50 border border-red-500 rounded-lg flex items-center">
            <AlertCircle className="w-5 h-5 text-red-400 mr-3" />
            <span className="text-red-300">{errorMessage}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="bg-gray-800 rounded-xl p-8 shadow-2xl border border-gray-700">
          {/* Personal Information */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
              <User className="w-6 h-6 text-amber-400 mr-3" />
              Personal Information
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-gray-300 text-sm font-medium mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent transition-all duration-300"
                  placeholder="Enter your full name"
                />
              </div>

              <div>
                <label className="block text-gray-300 text-sm font-medium mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent transition-all duration-300"
                  placeholder="your.email@mmmut.ac.in"
                />
              </div>

              <div>
                <label className="block text-gray-300 text-sm font-medium mb-2">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent transition-all duration-300"
                  placeholder="+91 XXXXX XXXXX"
                />
              </div>

              <div>
                <label className="block text-gray-300 text-sm font-medium mb-2">
                  Student ID *
                </label>
                <input
                  type="text"
                  name="studentId"
                  value={formData.studentId}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent transition-all duration-300"
                  placeholder="Enter your student ID"
                />
              </div>
            </div>
          </div>

          {/* Academic Information */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
              <GraduationCap className="w-6 h-6 text-amber-400 mr-3" />
              Academic Information
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-gray-300 text-sm font-medium mb-2">
                  Year of Study *
                </label>
                <select
                  name="year"
                  value={formData.year}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent transition-all duration-300"
                >
                  <option value="">Select your year</option>
                  <option value="1st">1st Year</option>
                  <option value="2nd">2nd Year</option>
                  <option value="3rd">3rd Year</option>
                  <option value="4th">4th Year</option>
                </select>
              </div>

              <div>
                <label className="block text-gray-300 text-sm font-medium mb-2">
                  Branch/Department *
                </label>
                <input
                  type="text"
                  name="branch"
                  value={formData.branch}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent transition-all duration-300"
                  placeholder="e.g., Computer Science, Mechanical, etc."
                />
              </div>
            </div>
          </div>

          {/* Club Selection */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
              <Heart className="w-6 h-6 text-amber-400 mr-3" />
              Club Preferences
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-gray-300 text-sm font-medium mb-2">
                  Preferred Club *
                </label>
                <select
                  name="club"
                  value={formData.club}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent transition-all duration-300"
                >
                  <option value="">Select a club</option>
                  <option value="dance">Dance Club</option>
                  <option value="drama">Drama Club</option>
                  <option value="fine-arts">Fine Arts Club</option>
                  <option value="music">Music Club</option>
                </select>
              </div>

              <div>
                <label className="block text-gray-300 text-sm font-medium mb-2">
                  Experience Level
                </label>
                <select
                  name="experience"
                  value={formData.experience}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent transition-all duration-300"
                >
                  <option value="beginner">Beginner</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="advanced">Advanced</option>
                </select>
              </div>
            </div>
          </div>

          {/* Portfolio Upload */}
          {requiresPortfolio && (
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
                <Upload className="w-6 h-6 text-amber-400 mr-3" />
                Portfolio Submission
              </h2>
              
              <div className="bg-gray-700/50 rounded-lg p-6 border-2 border-dashed border-gray-600">
                <div className="text-center">
                  <div className="flex justify-center mb-4">
                    {formData.club === 'music' ? (
                      <FileAudio className="w-12 h-12 text-amber-400" />
                    ) : (
                      <FileVideo className="w-12 h-12 text-amber-400" />
                    )}
                  </div>
                  <label className="cursor-pointer">
                    <span className="text-amber-400 hover:text-amber-300 font-medium">
                      Upload your {formData.club === 'music' ? 'audio' : 'video'} portfolio
                    </span>
                    <input
                      type="file"
                      onChange={handleFileChange}
                      accept={formData.club === 'music' ? 'audio/*' : 'video/*'}
                      className="hidden"
                      required={requiresPortfolio}
                    />
                  </label>
                  <p className="text-gray-400 text-sm mt-2">
                    {formData.club === 'music' 
                      ? 'Upload an audio file (MP3, WAV, etc.) showcasing your musical talent'
                      : 'Upload a video file (MP4, MOV, etc.) showcasing your performance'
                    }
                  </p>
                  <p className="text-gray-500 text-xs mt-1">Max file size: 50MB</p>
                  
                  {formData.portfolioFile && (
                    <div className="mt-4 p-3 bg-gray-600 rounded-lg">
                      <p className="text-green-400 text-sm">
                        Selected: {formData.portfolioFile.name}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Motivation */}
          <div className="mb-8">
            <label className="block text-gray-300 text-sm font-medium mb-2">
              Why do you want to join this club? *
            </label>
            <textarea
              name="motivation"
              value={formData.motivation}
              onChange={handleInputChange}
              required
              rows={4}
              maxLength={500}
              className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent transition-all duration-300 resize-none"
              placeholder="Share your passion and motivation for joining this club..."
            />
            <p className="text-gray-500 text-xs mt-1">
              {formData.motivation.length}/500 characters
            </p>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-amber-500 text-gray-900 py-4 px-6 rounded-lg font-bold text-lg hover:bg-amber-400 disabled:bg-gray-600 disabled:text-gray-400 transform hover:scale-105 transition-all duration-300 shadow-lg disabled:transform-none disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <span className="flex items-center justify-center">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-gray-900 mr-3"></div>
                Submitting Registration...
              </span>
            ) : (
              'Submit Registration'
            )}
          </button>
        </form>

        {/* Information Cards */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <Calendar className="w-8 h-8 text-amber-400 mb-3" />
            <h3 className="text-lg font-semibold text-white mb-2">Registration Period</h3>
            <p className="text-gray-300 text-sm">Open throughout the academic year</p>
          </div>
          
          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <MapPin className="w-8 h-8 text-amber-400 mb-3" />
            <h3 className="text-lg font-semibold text-white mb-2">Location</h3>
            <p className="text-gray-300 text-sm">MMMUT Campus, Gorakhpur</p>
          </div>
          
          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <Mail className="w-8 h-8 text-amber-400 mb-3" />
            <h3 className="text-lg font-semibold text-white mb-2">Contact</h3>
            <p className="text-gray-300 text-sm">culturalsynod@mmmut.ac.in</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegistrationForm;