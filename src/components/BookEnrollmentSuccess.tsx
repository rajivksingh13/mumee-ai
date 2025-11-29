import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { enrollmentService } from '../services/enrollmentService';

const BOOK_ID = 'interactive-book';

const BookEnrollmentSuccess: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const handleStartLearning = async () => {
    // Verify enrollment from database
    if (user) {
      try {
        const enrolled = await enrollmentService.isUserEnrolled(user.uid, BOOK_ID);
        if (enrolled) {
          // Store book enrollment status in localStorage for backward compatibility
          localStorage.setItem('book_enrolled', 'true');
        }
      } catch (error) {
        console.error('Error verifying enrollment:', error);
        // Still proceed with localStorage as fallback
        localStorage.setItem('book_enrolled', 'true');
      }
    } else {
      // Fallback to localStorage if user not available
      localStorage.setItem('book_enrolled', 'true');
    }
    
    // Navigate to interactive book page
    navigate('/interactive-book');
  };

  return (
    <div className="bg-gradient-to-br from-[#e3e7ef] via-[#d1e3f8] to-[#b6c6e3] min-h-screen py-12 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <div className="bg-white/70 border border-green-100 rounded-2xl shadow-2xl p-8 backdrop-blur-2xl">
          <div className="text-6xl mb-6">🎉</div>
          <h1 className="text-3xl font-bold text-green-600 mb-4">Enrollment Successful!</h1>
          <p className="text-gray-700 mb-6">
            You've successfully enrolled in the GenAI Made Simple Interactive Book. Check your email for book details and access instructions.
          </p>
          <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
            <p className="text-green-800 font-semibold">Book Access: Paid</p>
            <p className="text-green-700">You can start learning immediately!</p>
          </div>
          <button
            onClick={handleStartLearning}
            className="bg-gradient-to-r from-blue-500 via-purple-500 to-teal-400 hover:from-blue-600 hover:to-teal-500 text-white font-semibold px-6 py-3 rounded-lg shadow transition"
          >
            Start Learning
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookEnrollmentSuccess;


