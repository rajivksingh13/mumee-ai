import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { paymentService } from '../services/paymentService';
import { buildApiUrl, API_CONFIG } from '../config/api';
import { enrollmentService } from '../services/enrollmentService';
import { databaseService } from '../services/databaseService';

const basePath = import.meta.env.BASE_URL || '/';
const normalizedBase = basePath.endsWith('/') ? basePath.slice(0, -1) : basePath;
const INTERACTIVE_BUNDLE_SRC = `${normalizedBase}/interactive-book-bundle/index.html`;

const BOOK_ID = 'interactive-book';
const BOOK_PRICE = 499; // ₹499

const InteractiveBookExperience: React.FC = () => {
  const [isReady, setIsReady] = React.useState(false);
  const [isProcessingPayment, setIsProcessingPayment] = React.useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();
  const iframeRef = React.useRef<HTMLIFrameElement>(null);

  // Check book enrollment status from database
  const [isBookEnrolled, setIsBookEnrolled] = React.useState(false);

  // Check enrollment status from database
  React.useEffect(() => {
    const checkEnrollment = async () => {
      if (!user) {
        setIsBookEnrolled(false);
        return;
      }

      try {
        const enrolled = await enrollmentService.isUserEnrolled(user.uid, BOOK_ID);
        setIsBookEnrolled(enrolled);
        
        // Also sync with localStorage for backward compatibility
        if (enrolled) {
          localStorage.setItem('book_enrolled', 'true');
        } else {
          localStorage.removeItem('book_enrolled');
        }
      } catch (error) {
        console.error('Error checking book enrollment:', error);
        // Fallback to localStorage check if database check fails
        const localEnrolled = localStorage.getItem('book_enrolled') === 'true';
        setIsBookEnrolled(localEnrolled);
      }
    };

    checkEnrollment();
  }, [user]);

  // Send authentication and enrollment status to iframe when it loads or status changes
  React.useEffect(() => {
    if (isReady && iframeRef.current?.contentWindow) {
      const isAuthenticated = !!user;
      const message = { 
        type: 'AUTH_STATUS', 
        isAuthenticated,
        isBookEnrolled: isBookEnrolled || false
      };
      
      try {
        iframeRef.current.contentWindow.postMessage(message, window.location.origin);
        console.log('📤 Sent enrollment status to iframe:', message);
      } catch (error) {
        console.warn('⚠️ Could not send message to iframe:', error);
      }
    }
  }, [isReady, user, isBookEnrolled]);

  // Also send status update when iframe becomes ready (in case enrollment check completes after iframe loads)
  React.useEffect(() => {
    if (isReady && iframeRef.current?.contentWindow && user) {
      // Small delay to ensure iframe is fully loaded
      const timeoutId = setTimeout(() => {
        if (iframeRef.current?.contentWindow) {
          const message = { 
            type: 'AUTH_STATUS', 
            isAuthenticated: true,
            isBookEnrolled: isBookEnrolled || false
          };
          try {
            iframeRef.current.contentWindow.postMessage(message, window.location.origin);
            console.log('📤 Sent enrollment status update to iframe (delayed):', message);
          } catch (error) {
            console.warn('⚠️ Could not send delayed message to iframe:', error);
          }
        }
      }, 1000);

      return () => clearTimeout(timeoutId);
    }
  }, [isReady, user, isBookEnrolled]);

  // Handle payment for book
  const handleBookPayment = React.useCallback(async () => {
    if (!user) {
      // If user is not logged in, send them to signup/login and then bring them back here
      const redirectUrl = `/signup?redirect=${encodeURIComponent('/interactive-book')}`;
      window.location.href = redirectUrl;
      return;
    }

    if (isBookEnrolled) {
      // Already enrolled, just refresh the page
      window.location.reload();
      return;
    }

    try {
      // Set processing state immediately to prevent page flash
      setIsProcessingPayment(true);
      
      console.log('💳 Processing book payment through Razorpay...');
      
      // Process payment through Razorpay
      const paymentResult = await paymentService.processPayment({
        amount: BOOK_PRICE, // Amount in rupees (will be converted to paise in paymentService)
        currency: 'INR',
        courseId: BOOK_ID,
        courseTitle: 'GenAI Made Simple Interactive Book',
        userName: user.displayName || 'User',
        userEmail: user.email || '',
        userId: user.uid,
        userCountryCode: 'IN',
      });

      console.log('📊 Payment result:', paymentResult);

      if (!paymentResult.success) {
        console.error('❌ Payment failed:', paymentResult.error);
        alert(paymentResult.error || 'Payment failed. Please try again.');
        return;
      }

      console.log('✅ Payment successful, creating enrollment in database...');

      // Get or create the interactive book workshop in database
      let workshop = await databaseService.getWorkshop(BOOK_ID);
      if (!workshop) {
        // Create the workshop entry if it doesn't exist
        console.log('📚 Creating interactive book workshop entry in database...');
        try {
          const workshopId = await databaseService.createWorkshop({
            id: BOOK_ID,
            title: 'GenAI Made Simple Interactive Book',
            description: 'Interactive workbook for GenAI Made Simple - Complete with drag-and-drop challenges, micro-quizzes, unlockable chapters, and hands-on prompt engineering drills.',
            level: 'beginner',
            price: BOOK_PRICE,
            currency: 'INR',
            duration: 0, // Self-paced
            format: 'Interactive Book',
            certificate: true,
            status: 'active',
            featured: true,
            slug: 'interactive-book',
            overview: {
              duration: 0,
              level: 'All Levels',
              format: 'Interactive Book',
              certificate: true,
              description: 'Interactive workbook for GenAI Made Simple',
            },
            curriculum: {
              overview: '7 Chapters packed with interactive metaphors and exercises, plus a final assessment to unlock certification.',
              modules: [],
            },
            thumbnail: '/interactive-book-bundle/assets/book-cover.png',
            banner: '/interactive-book-bundle/assets/book-cover.png',
            metaTitle: 'GenAI Made Simple Interactive Book',
            metaDescription: 'Interactive workbook for GenAI Made Simple',
            keywords: ['genai', 'interactive', 'book', 'workbook'],
          });
          console.log('✅ Workshop created with ID:', workshopId);
          
          // Wait a moment for Firestore to propagate
          await new Promise(resolve => setTimeout(resolve, 500));
          
          // Retrieve the workshop
          workshop = await databaseService.getWorkshop(BOOK_ID);
        } catch (workshopError: any) {
          console.error('❌ Error creating workshop:', workshopError);
          // If workshop creation fails, try to get it again (might have been created by another process)
          workshop = await databaseService.getWorkshop(BOOK_ID);
          if (!workshop) {
            throw new Error(`Failed to create workshop: ${workshopError?.message || 'Unknown error'}`);
          }
        }
      }

      if (!workshop) {
        throw new Error('Failed to create or retrieve workshop');
      }
      
      console.log('✅ Workshop retrieved:', {
        id: workshop.id,
        title: workshop.title,
        price: workshop.price,
        status: workshop.status
      });

      // Enroll user in the book using enrollment service
      try {
        console.log('📝 Enrolling user in interactive book...');
        console.log('📝 Enrollment data:', {
          userId: user.uid,
          workshopId: BOOK_ID,
          workshopExists: !!workshop,
          workshopPrice: workshop?.price,
          workshopStatus: workshop?.status,
          paymentData: {
            amount: BOOK_PRICE,
            currency: 'INR',
            status: 'completed',
            paymentMethod: 'razorpay',
            paymentId: paymentResult.paymentId,
            orderId: paymentResult.orderId,
          }
        });
        
        // Ensure paymentId and orderId are not empty
        if (!paymentResult.paymentId || !paymentResult.orderId) {
          throw new Error('Payment ID or Order ID is missing from payment result');
        }
        
        const enrollmentResult = await enrollmentService.enrollUser(
          user.uid,
          BOOK_ID,
          workshop,
          {
            amount: BOOK_PRICE,
            currency: 'INR',
            status: 'completed' as const,
            paymentMethod: 'razorpay' as const,
            paymentId: paymentResult.paymentId,
            orderId: paymentResult.orderId,
          }
        );
        console.log('✅ Enrollment created:', enrollmentResult);

        // Update local state immediately
        setIsBookEnrolled(true);
        
        // Also store in localStorage for backward compatibility
        localStorage.setItem('book_enrolled', 'true');
        localStorage.setItem('book_payment_id', paymentResult.paymentId || '');
        localStorage.setItem('book_order_id', paymentResult.orderId || '');

        // Notify iframe about enrollment status update (if still loaded) - non-blocking
        if (iframeRef.current?.contentWindow) {
          try {
            iframeRef.current.contentWindow.postMessage(
              { 
                type: 'AUTH_STATUS', 
                isAuthenticated: true,
                isBookEnrolled: true
              },
              window.location.origin
            );
            console.log('✅ Sent enrollment status update to iframe');
          } catch (iframeError) {
            console.warn('⚠️ Could not send message to iframe:', iframeError);
          }
        }

        // Navigate to success page immediately using window.location for instant redirect
        // This prevents any React re-rendering that might cause a flash
        window.location.href = '/book-enrollment-success';

        // Verify enrollment and send email in the background (non-blocking)
        Promise.all([
          // Verify enrollment (non-blocking)
          (async () => {
            try {
              const enrollmentVerified = await enrollmentService.isUserEnrolled(user.uid, BOOK_ID);
              if (!enrollmentVerified) {
                console.warn('⚠️ Enrollment created but verification failed, retrying...');
                await new Promise(resolve => setTimeout(resolve, 1000));
                const retryCheck = await enrollmentService.isUserEnrolled(user.uid, BOOK_ID);
                if (!retryCheck) {
                  console.error('❌ Enrollment verification failed after retry');
                }
              }
            } catch (verifyError) {
              console.error('❌ Error verifying enrollment:', verifyError);
            }
          })(),
          // Send enrollment email (non-blocking)
          (async () => {
            try {
              console.log('📧 Sending enrollment email...');
              const emailResponse = await fetch(buildApiUrl(API_CONFIG.ENDPOINTS.EMAIL.ENROLLMENT), {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  email: user?.email || '',
                  courseTitle: 'GenAI Made Simple Interactive Book',
                  coursePrice: BOOK_PRICE,
                  paymentId: paymentResult.paymentId || '',
                  orderId: paymentResult.orderId || '',
                  userName: user?.displayName || 'User',
                }),
              });
              if (emailResponse.ok) {
                console.log('✅ Enrollment email sent successfully');
              }
            } catch (emailError) {
              console.error('❌ Error sending enrollment email:', emailError);
            }
          })()
        ]).catch(error => {
          console.error('❌ Error in background tasks:', error);
        });
      } catch (enrollmentError: any) {
        setIsProcessingPayment(false);
        console.error('❌ Error creating enrollment:', enrollmentError);
        console.error('❌ Error details:', {
          message: enrollmentError?.message,
          stack: enrollmentError?.stack,
          code: enrollmentError?.code,
          name: enrollmentError?.name
        });
        
        // Provide more specific error message
        const errorMessage = enrollmentError?.message || 'Unknown enrollment error';
        throw new Error(`Payment successful but enrollment failed: ${errorMessage}. Please contact support.`);
      }
      
    } catch (error) {
      setIsProcessingPayment(false);
      console.error('❌ Payment processing failed:', error);
      alert(error instanceof Error ? error.message : 'Payment processing failed. Please try again.');
    }
  }, [user, navigate, isBookEnrolled]);

  // Listen for messages from iframe
  React.useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.origin !== window.location.origin) return;
      
      if (event.data.type === 'REDIRECT_TO_SIGNUP') {
        // When the interactive book asks for signup, preserve return path
        const redirectUrl = `/signup?redirect=${encodeURIComponent('/interactive-book')}`;
        window.location.href = redirectUrl;
      } else if (event.data.type === 'OPEN_BOOK_PAYMENT') {
        handleBookPayment();
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [handleBookPayment]);

  // Show loading overlay if processing payment to prevent page flash
  if (isProcessingPayment) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white pt-20 pb-10 flex items-center justify-center">
        <div className="text-center space-y-4">
          <svg
            className="w-12 h-12 text-emerald-400 animate-spin mx-auto"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
          </svg>
          <div className="text-lg font-semibold text-gray-700">Processing your enrollment...</div>
          <p className="text-sm text-gray-500">Please wait while we complete your purchase.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white pt-20 pb-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative bg-white border border-slate-100 rounded-3xl shadow-xl overflow-hidden">
          {!isReady && (
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-gray-500 space-y-3 bg-white z-10">
              <svg
                className="w-10 h-10 text-emerald-400 animate-spin"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
              </svg>
              <div className="text-base font-semibold text-gray-600">Loading the interactive experience...</div>
              <p className="text-sm text-gray-500 max-w-sm">
                This page contains rich media, games, and micro-interactions. It might take a couple of seconds to prepare everything for you.
              </p>
            </div>
          )}
          <iframe
            ref={iframeRef}
            src={INTERACTIVE_BUNDLE_SRC}
            title="GenAI Made Simple interactive workbook"
            className="w-full border-0"
            style={{ minHeight: '1200px', opacity: isReady ? 1 : 0, transition: 'opacity 0.3s ease' }}
            onLoad={() => setIsReady(true)}
            loading="eager"
          />
        </div>
      </div>
    </div>
  );
};

export default InteractiveBookExperience;

