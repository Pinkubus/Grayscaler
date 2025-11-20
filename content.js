// YouTube Thumbnail Grayscaler Content Script

class YouTubeThumbnailGrayscaler {
  constructor() {
    this.init();
  }

  init() {
    // Apply grayscale to existing thumbnails
    this.applyGrayscaleToThumbnails();
    
    // Set up observer for dynamically loaded content
    this.setupObserver();
    
    console.log('YouTube Thumbnail Grayscaler initialized');
  }

  applyGrayscaleToThumbnails() {
    // Comprehensive list of thumbnail selectors for all YouTube page types
    const thumbnailSelectors = [
      // Main video thumbnails (home page, search, channel pages)
      'ytd-thumbnail img',
      'ytd-video-preview img',
      'ytd-moving-thumbnail-renderer img',
      
      // YouTube Shorts thumbnails
      'ytd-reel-item-renderer img',
      'ytd-rich-item-renderer img',
      'ytd-rich-item-renderer ytd-thumbnail img',
      'ytd-rich-item-renderer .ytd-thumbnail img',
      'ytd-rich-item-renderer [id*="thumbnail"] img',
      'ytd-shorts-shelf-renderer img',
      'ytd-reel-shelf-renderer img',
      
      // Sidebar and suggested video thumbnails
      'ytd-compact-video-renderer img',
      'ytd-video-meta-block img',
      
      // Grid view thumbnails (channel pages, playlists)
      'ytd-grid-video-renderer img',
      'ytd-grid-playlist-renderer img',
      
      // Playlist thumbnails
      'ytd-playlist-thumbnail img',
      'ytd-playlist-panel-video-renderer img',
      
      // Search result thumbnails
      'ytd-video-renderer img',
      'ytd-channel-renderer img',
      
      // Watch page suggestions
      'ytd-compact-autoplay-renderer img',
      'ytd-watch-next-secondary-results-renderer img',
      
      // Mobile and responsive thumbnails
      'ytm-thumbnail img',
      'ytm-video-with-context-renderer img',
      
      // Browse page thumbnails (trending, subscriptions, etc.)
      'ytd-rich-grid-renderer img',
      'ytd-rich-grid-renderer ytd-rich-item-renderer img',
      'ytd-rich-item-renderer img',
      'ytd-rich-item-renderer ytd-thumbnail img',
      'ytd-rich-item-renderer .ytd-thumbnail img',
      'ytd-rich-item-renderer [id*="thumbnail"] img',
      'ytd-rich-shelf-renderer img',
      'ytd-rich-shelf-renderer ytd-rich-item-renderer img',
      
      // Live stream thumbnails
      'ytd-video-owner-renderer img',
      
      // Community posts
      'ytd-backstage-post-renderer img',
      
      // Channel page thumbnails
      'ytd-channel-video-player-renderer img',
      'ytd-channel-featured-content-renderer img',
      
      // Notification thumbnails
      'ytd-notification-renderer img',
      
      // General fallback selectors
      '[class*="thumbnail"] img',
      '[class*="video-thumbnail"] img',
      '[id*="thumbnail"] img'
    ];

    console.log('Applying grayscale to thumbnails on:', window.location.pathname);

    thumbnailSelectors.forEach(selector => {
      const thumbnails = document.querySelectorAll(selector);
      thumbnails.forEach(thumbnail => {
        this.processImage(thumbnail);
      });
    });
  }

  processImage(img) {
    // Skip if already processed
    if (img.hasAttribute('data-grayscaler-processed')) {
      return;
    }

    // Skip if it's part of a playing video
    if (this.isPartOfPlayingVideo(img)) {
      return;
    }

    // Check if this is within a rich item renderer for debugging
    const richItemRenderer = img.closest('ytd-rich-item-renderer');
    if (richItemRenderer) {
      console.log('Processing thumbnail in ytd-rich-item-renderer:', img);
    }

    // Apply grayscale class
    img.classList.add('grayscale-thumbnail');
    img.setAttribute('data-grayscaler-processed', 'true');
  }

  isPartOfPlayingVideo(img) {
    // Check if the image is part of a currently playing video
    const videoContainer = img.closest('ytd-player, .html5-video-container, .video-stream');
    if (videoContainer) {
      const video = videoContainer.querySelector('video');
      if (video && !video.paused) {
        return true;
      }
    }

    // Check if it's a video preview that's currently playing
    const previewContainer = img.closest('ytd-video-preview');
    if (previewContainer) {
      const video = previewContainer.querySelector('video');
      if (video && !video.paused) {
        return true;
      }
    }

    return false;
  }

  setupObserver() {
    // Create a MutationObserver to handle dynamically loaded content
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        mutation.addedNodes.forEach((node) => {
          if (node.nodeType === Node.ELEMENT_NODE) {
            // Process new thumbnails in the added node
            this.processNewNode(node);
          }
        });
      });
    });

    // Start observing
    observer.observe(document.body, {
      childList: true,
      subtree: true
    });

    // Also listen for page navigation changes (YouTube is a SPA)
    let lastUrl = location.href;
    const urlChangeHandler = () => {
      const url = location.href;
      if (url !== lastUrl) {
        lastUrl = url;
        console.log('YouTube navigation detected:', url);
        
        // Different delays based on page type for better performance
        const getDelay = () => {
          if (url.includes('/watch')) return 300;           // Watch pages load faster
          if (url.includes('/shorts')) return 500;          // Shorts need more time
          if (url.includes('/channel') || url.includes('/@')) return 800;  // Channel pages
          if (url.includes('/results')) return 400;         // Search results
          if (url.includes('/playlist')) return 600;        // Playlists
          return 500; // Default delay
        };
        
        setTimeout(() => {
          this.applyGrayscaleToThumbnails();
        }, getDelay());
      }
    };
    
    new MutationObserver(urlChangeHandler).observe(document, { subtree: true, childList: true });
    
    // Also listen for YouTube's custom navigation events
    window.addEventListener('yt-navigate-finish', () => {
      console.log('YouTube yt-navigate-finish event detected');
      setTimeout(() => {
        this.applyGrayscaleToThumbnails();
      }, 200);
    });
    
    // Listen for popstate events (back/forward navigation)
    window.addEventListener('popstate', () => {
      console.log('Browser navigation detected');
      setTimeout(() => {
        this.applyGrayscaleToThumbnails();
      }, 300);
    });
  }

  processNewNode(node) {
    // Find thumbnail images in the new node using the same comprehensive selectors
    const thumbnailSelectors = [
      'ytd-thumbnail img',
      'ytd-video-preview img',
      'ytd-moving-thumbnail-renderer img',
      'ytd-reel-item-renderer img',
      'ytd-rich-item-renderer img',
      'ytd-rich-item-renderer ytd-thumbnail img',
      'ytd-rich-item-renderer .ytd-thumbnail img',
      'ytd-rich-item-renderer [id*="thumbnail"] img',
      'ytd-shorts-shelf-renderer img',
      'ytd-reel-shelf-renderer img',
      'ytd-compact-video-renderer img',
      'ytd-video-meta-block img',
      'ytd-grid-video-renderer img',
      'ytd-grid-playlist-renderer img',
      'ytd-playlist-thumbnail img',
      'ytd-playlist-panel-video-renderer img',
      'ytd-video-renderer img',
      'ytd-channel-renderer img',
      'ytd-compact-autoplay-renderer img',
      'ytd-watch-next-secondary-results-renderer img',
      'ytm-thumbnail img',
      'ytm-video-with-context-renderer img',
      'ytd-rich-grid-renderer img',
      'ytd-rich-grid-renderer ytd-rich-item-renderer img',
      'ytd-rich-item-renderer img',
      'ytd-rich-item-renderer ytd-thumbnail img',
      'ytd-rich-item-renderer .ytd-thumbnail img',
      'ytd-rich-item-renderer [id*="thumbnail"] img',
      'ytd-rich-shelf-renderer img',
      'ytd-rich-shelf-renderer ytd-rich-item-renderer img',
      'ytd-video-owner-renderer img',
      'ytd-backstage-post-renderer img',
      'ytd-channel-video-player-renderer img',
      'ytd-channel-featured-content-renderer img',
      'ytd-notification-renderer img',
      '[class*="thumbnail"] img',
      '[class*="video-thumbnail"] img',
      '[id*="thumbnail"] img'
    ];

    thumbnailSelectors.forEach(selector => {
      // Check if the node itself matches
      if (node.matches && node.matches(selector)) {
        this.processImage(node);
      }
      
      // Check child nodes
      const thumbnails = node.querySelectorAll(selector);
      thumbnails.forEach(thumbnail => {
        this.processImage(thumbnail);
      });
    });
  }

  // Method to temporarily disable grayscale (e.g., on hover)
  enableColorPreview(img) {
    img.classList.remove('grayscale-thumbnail');
  }

  // Method to re-enable grayscale
  disableColorPreview(img) {
    if (!this.isPartOfPlayingVideo(img)) {
      img.classList.add('grayscale-thumbnail');
    }
  }
}

// Initialize the grayscaler when the page loads
const initializeGrayscaler = () => {
  console.log('Initializing YouTube Thumbnail Grayscaler on:', window.location.href);
  new YouTubeThumbnailGrayscaler();
};

// Handle different loading states
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeGrayscaler);
} else {
  initializeGrayscaler();
}

// Handle YouTube's single-page application navigation
window.addEventListener('yt-navigate-finish', () => {
  console.log('YouTube navigation complete, re-initializing');
  setTimeout(initializeGrayscaler, 100);
});

// Additional initialization for dynamically loaded YouTube content
setTimeout(() => {
  if (!window.youtubeGrayscalerInitialized) {
    console.log('Fallback initialization for YouTube Thumbnail Grayscaler');
    initializeGrayscaler();
    window.youtubeGrayscalerInitialized = true;
  }
}, 1000);