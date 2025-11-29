import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { enrollmentService } from '../services/enrollmentService';

const BOOK_ID = 'interactive-book';

const basePath = import.meta.env.BASE_URL || '/';
const normalizedBase = basePath.endsWith('/') ? basePath.slice(0, -1) : basePath;
const INTERACTIVE_BUNDLE_SRC = `${normalizedBase}/interactive-book-bundle/index.html`;

const InteractiveBookStandalone: React.FC = () => {
  const [isReady, setIsReady] = React.useState(false);
  const [htmlContent, setHtmlContent] = React.useState<string>('');
  const { user } = useAuth();
  const contentRef = React.useRef<HTMLDivElement>(null);

  // Load HTML content directly
  React.useEffect(() => {
    fetch(INTERACTIVE_BUNDLE_SRC)
      .then((response) => response.text())
      .then((html) => {
        setHtmlContent(html);
        setIsReady(true);
      })
      .catch((error) => {
        console.error('Error loading interactive book:', error);
        setIsReady(true);
      });
  }, []);

  // Check book enrollment status from database
  const [isBookEnrolled, setIsBookEnrolled] = React.useState(false);
  const [isCheckingEnrollment, setIsCheckingEnrollment] = React.useState(true);

  // Check enrollment status from database
  React.useEffect(() => {
    const checkEnrollment = async () => {
      if (!user) {
        setIsBookEnrolled(false);
        setIsCheckingEnrollment(false);
        return;
      }

      try {
        setIsCheckingEnrollment(true);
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
      } finally {
        setIsCheckingEnrollment(false);
      }
    };

    checkEnrollment();
  }, [user]);

  // Apply authentication restrictions and execute scripts after content loads
  React.useEffect(() => {
    if (isReady && contentRef.current) {
      const isAuthenticated = !!user;

      // Check if previous chapters are completed for a given chapter
      const checkPreviousChaptersComplete = (chapterNum: number): boolean => {
        for (let i = 1; i < chapterNum; i++) {
          if (!localStorage.getItem(`c${i}_complete`)) {
            return false;
          }
        }
        return true;
      };

      // Apply chapter access restrictions
      const applyChapterAccess = () => {
        const chaptersToLock = [
          { selector: 'a[href="/interactive-book-bundle/chapter4.html"], a[href="chapter4.html"]', badgeId: 'badge-c4', chapterNum: 4 },
          { selector: 'a[href="/interactive-book-bundle/chapter5.html"], a[href="chapter5.html"]', badgeId: 'badge-c5', chapterNum: 5 },
          { selector: 'a[href="/interactive-book-bundle/chapter6.html"], a[href="chapter6.html"]', badgeId: 'badge-c6', chapterNum: 6 },
          { selector: 'a[href="/interactive-book-bundle/chapter7.html"], a[href="chapter7.html"]', badgeId: 'badge-c7', chapterNum: 7 },
          { selector: 'a[href="/interactive-book-bundle/assessment.html"], a[href="assessment.html"]', badgeId: 'badge-assessment', chapterNum: 8 }
        ];

        chaptersToLock.forEach(({ selector, badgeId, chapterNum }) => {
          // Try both path formats (updated and original)
          const selectors = selector.split(', ');
          let chapterCard = null;
          for (const sel of selectors) {
            chapterCard = contentRef.current?.querySelector(sel.trim());
            if (chapterCard) break;
          }
          const badge = contentRef.current?.querySelector(`#${badgeId}`);

          if (chapterCard && badge) {
            // If book is enrolled, enable all chapters
            if (isBookEnrolled) {
              if (badge.classList.contains('completed')) {
                // Already completed, keep as is
                return;
              }
              // Unlock chapter for book enrolled users
              chapterCard.classList.remove('disabled');
              (chapterCard as HTMLElement).style.pointerEvents = 'auto';
              (chapterCard as HTMLElement).style.cursor = 'pointer';
              if (chapterNum === 8) {
                // Assessment stays locked until all chapters complete
                const allComplete =
                  !!localStorage.getItem('c1_complete') &&
                  !!localStorage.getItem('c2_complete') &&
                  !!localStorage.getItem('c3_complete') &&
                  !!localStorage.getItem('c4_complete') &&
                  !!localStorage.getItem('c5_complete') &&
                  !!localStorage.getItem('c6_complete') &&
                  !!localStorage.getItem('c7_complete');
                if (!allComplete) {
                  badge.textContent = 'Locked';
                  chapterCard.classList.add('disabled');
                  (chapterCard as HTMLElement).style.pointerEvents = 'none';
                  (chapterCard as HTMLElement).style.cursor = 'not-allowed';
                  badge.classList.add('locked');
                  (badge as HTMLElement).style.background = '#f3f4f6';
                  (badge as HTMLElement).style.color = '#9ca3af';
                } else {
                  badge.textContent = 'Take Assessment';
                  badge.classList.remove('locked');
                  (badge as HTMLElement).style.background = '';
                  (badge as HTMLElement).style.color = '';
                }
              } else {
                badge.textContent = 'Start Learning';
                badge.classList.remove('locked');
                (badge as HTMLElement).style.background = '';
                (badge as HTMLElement).style.color = '';
              }
              return;
            }
            
            if (!isAuthenticated) {
              chapterCard.classList.add('disabled');
              (chapterCard as HTMLElement).style.pointerEvents = 'none';
              (chapterCard as HTMLElement).style.cursor = 'not-allowed';
              badge.textContent = 'Sign Up & Unlock';
              badge.classList.remove('completed');
              badge.classList.add('locked');
              (badge as HTMLElement).style.background = '#f3f4f6';
              (badge as HTMLElement).style.color = '#9ca3af';
            } else {
              // For authenticated users, check if chapter is completed or can be unlocked
              if (badge.classList.contains('completed')) {
                // Already completed, keep as is
                return;
              }
              
              // Check if previous chapters are completed
              let canUnlock = false;
              if (chapterNum === 8) {
                // Assessment requires all chapters
                canUnlock =
                  !!localStorage.getItem('c1_complete') &&
                  !!localStorage.getItem('c2_complete') &&
                  !!localStorage.getItem('c3_complete') &&
                  !!localStorage.getItem('c4_complete') &&
                  !!localStorage.getItem('c5_complete') &&
                  !!localStorage.getItem('c6_complete') &&
                  !!localStorage.getItem('c7_complete');
              } else {
                // Regular chapters require previous chapters to be complete
                canUnlock = checkPreviousChaptersComplete(chapterNum);
              }
              
              if (canUnlock) {
                // Unlock chapter for authenticated users
                chapterCard.classList.remove('disabled');
                (chapterCard as HTMLElement).style.pointerEvents = 'auto';
                (chapterCard as HTMLElement).style.cursor = 'pointer';
                if (chapterNum === 8) {
                  badge.textContent = 'Take Assessment';
                } else {
                  badge.textContent = 'Start Learning';
                }
                badge.classList.remove('locked');
                (badge as HTMLElement).style.background = '';
                (badge as HTMLElement).style.color = '';
              } else {
                // Lock chapter - previous chapters not complete
                chapterCard.classList.add('disabled');
                (chapterCard as HTMLElement).style.pointerEvents = 'none';
                (chapterCard as HTMLElement).style.cursor = 'not-allowed';
                badge.textContent = 'Locked';
                badge.classList.remove('completed');
                badge.classList.add('locked');
                (badge as HTMLElement).style.background = '#f3f4f6';
                (badge as HTMLElement).style.color = '#9ca3af';
              }
            }
          }
        });

        // Add click handlers for locked chapters
        const lockedChapters = [
          'a[href="/interactive-book-bundle/chapter4.html"], a[href="chapter4.html"]',
          'a[href="/interactive-book-bundle/chapter5.html"], a[href="chapter5.html"]',
          'a[href="/interactive-book-bundle/chapter6.html"], a[href="chapter6.html"]',
          'a[href="/interactive-book-bundle/chapter7.html"], a[href="chapter7.html"]',
          'a[href="/interactive-book-bundle/assessment.html"], a[href="assessment.html"]'
        ];

        lockedChapters.forEach((selector) => {
          // Try both path formats (updated and original)
          const selectors = selector.split(', ');
          let chapterCard = null;
          for (const sel of selectors) {
            chapterCard = contentRef.current?.querySelector(sel.trim());
            if (chapterCard) break;
          }
          if (chapterCard) {
            chapterCard.addEventListener('click', (e) => {
              if (chapterCard.classList.contains('disabled')) {
                e.preventDefault();
                if (!isAuthenticated) {
                  if (window.confirm('Please sign up or log in to access this chapter. Chapters 1-3 are available for free!')) {
                    // Preserve interactive book return path after signup/login
                    const redirectUrl = `/signup?redirect=${encodeURIComponent('/interactive-book')}`;
                    window.location.href = redirectUrl;
                  }
                } else {
                  // Logged in but chapter is locked - show message about completing previous chapters
                  alert('Please complete the previous chapters to unlock this chapter.');
                }
              }
            });
          }
        });
      };

      // Update relative paths in links
      const updateLinks = () => {
        const links = contentRef.current?.querySelectorAll('a[href^="chapter"], a[href^="assessment"]');
        links?.forEach((link) => {
          const href = link.getAttribute('href');
          if (href) {
            link.setAttribute('href', `/interactive-book-bundle/${href}`);
          }
        });
      };

      // Update image sources (backup in case any were missed)
      const updateImages = () => {
        const images = contentRef.current?.querySelectorAll('img');
        images?.forEach((img) => {
          const src = img.getAttribute('src');
          if (src) {
            // Handle relative paths (assets/..., ./assets/..., etc.)
            if (src.startsWith('assets/') || src.startsWith('./assets/')) {
              const cleanSrc = src.replace(/^\.\//, '');
              img.setAttribute('src', `/interactive-book-bundle/${cleanSrc}`);
            } else if (!src.startsWith('http') && !src.startsWith('/')) {
              // Handle other relative paths
              img.setAttribute('src', `/interactive-book-bundle/${src}`);
            }
          }
        });
      };

      // Execute scripts from the loaded HTML
      const scripts = contentRef.current?.querySelectorAll('script');
      scripts?.forEach((oldScript) => {
        const newScript = document.createElement('script');
        Array.from(oldScript.attributes).forEach((attr) => {
          newScript.setAttribute(attr.name, attr.value);
        });
        newScript.textContent = oldScript.textContent;
        oldScript.parentNode?.replaceChild(newScript, oldScript);
      });

      // Update paths immediately, then apply restrictions
      updateLinks();
      updateImages();
      
      // Apply restrictions after a short delay to ensure DOM is ready
      setTimeout(() => {
        applyChapterAccess();
        // Re-update images in case any were missed
        updateImages();
      }, 100);
    }
  }, [isReady, user, isBookEnrolled, isCheckingEnrollment]);

  // Extract and inject CSS
  React.useEffect(() => {
    if (htmlContent) {
      const parser = new DOMParser();
      const doc = parser.parseFromString(htmlContent, 'text/html');
      const linkTags = doc.querySelectorAll('link[rel="stylesheet"]');
      linkTags.forEach((link) => {
        const href = link.getAttribute('href');
        if (href && !document.querySelector(`link[href="${href}"]`)) {
          const newLink = document.createElement('link');
          newLink.rel = 'stylesheet';
          newLink.href = `/interactive-book-bundle/${href}`;
          document.head.appendChild(newLink);
        }
      });
    }
  }, [htmlContent]);

  // Extract body content and fix paths
  const getBodyContent = () => {
    if (!htmlContent) return '';
    
    // Fix paths in HTML string before parsing
    let processedHtml = htmlContent;
    
    // Fix image paths - replace src="assets/..." with src="/interactive-book-bundle/assets/..."
    processedHtml = processedHtml.replace(
      /src=["'](assets\/[^"']+)["']/g,
      'src="/interactive-book-bundle/$1"'
    );
    processedHtml = processedHtml.replace(
      /src=["'](\.\/assets\/[^"']+)["']/g,
      'src="/interactive-book-bundle/$1"'
    );
    
    // Remove onerror handlers that show placeholder
    processedHtml = processedHtml.replace(
      /\s+onerror="[^"]*"/g,
      ''
    );
    
    // Fix chapter links
    processedHtml = processedHtml.replace(
      /href=["'](chapter\d+\.html)["']/g,
      'href="/interactive-book-bundle/$1"'
    );
    processedHtml = processedHtml.replace(
      /href=["'](assessment\.html)["']/g,
      'href="/interactive-book-bundle/$1"'
    );
    
    const parser = new DOMParser();
    const doc = parser.parseFromString(processedHtml, 'text/html');
    
    return doc.body.innerHTML;
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      {!isReady && (
        <div className="flex flex-col items-center justify-center text-center text-gray-500 space-y-3 bg-white py-20">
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
      <div
        ref={contentRef}
        className="interactive-book-content"
        style={{
          opacity: isReady ? 1 : 0,
          transition: 'opacity 0.3s ease',
          minHeight: '100vh',
          overflow: 'visible'
        }}
        dangerouslySetInnerHTML={{ __html: getBodyContent() }}
      />
      <style>{`
        .interactive-book-content {
          width: 100%;
          overflow-x: hidden;
        }
        .interactive-book-content iframe {
          display: none;
        }
        .interactive-book-content header {
          margin-top: 0;
        }
        .interactive-book-content .container {
          max-width: 1100px;
          margin: 0 auto;
          padding: 2rem 1.5rem 3rem 1.5rem;
        }
      `}</style>
    </div>
  );
};

export default InteractiveBookStandalone;

