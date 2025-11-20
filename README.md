# YouTube Thumbnail Grayscaler

A Chrome extension that automatically grayscales YouTube video thumbnails and YouTube Shorts thumbnails while keeping playing videos in full color.

## Features

- ✅ Grayscales all YouTube video thumbnails
- ✅ Grayscales YouTube Shorts thumbnails
- ✅ Preserves full color for currently playing videos
- ✅ Smooth hover effect to preview thumbnails in color
- ✅ Works with dynamically loaded content (infinite scroll)
- ✅ Handles YouTube's single-page application navigation

## Installation

### From Source (Development)

1. Clone or download this repository
2. Open Chrome and navigate to `chrome://extensions/`
3. Enable "Developer mode" in the top right
4. Click "Load unpacked" and select the extension directory
5. Navigate to YouTube and enjoy grayscaled thumbnails!

### From Chrome Web Store

*Coming soon...*

## How It Works

The extension uses:
- **Content Scripts**: Injects JavaScript and CSS into YouTube pages
- **MutationObserver**: Monitors for dynamically loaded content
- **CSS Filters**: Applies grayscale effect to thumbnail images
- **Smart Detection**: Identifies playing videos to exclude from grayscaling

## Supported YouTube Elements

- Main video thumbnails
- YouTube Shorts thumbnails
- Sidebar suggested videos
- Search result thumbnails
- Playlist thumbnails
- Grid view thumbnails
- Video preview thumbnails

## Technical Details

- **Manifest Version**: 3 (latest Chrome extension standard)
- **Permissions**: Only requires `activeTab` for YouTube access
- **Performance**: Lightweight with minimal impact on page load
- **Compatibility**: Works with all YouTube layouts and themes

## Files Structure

```
├── manifest.json      # Extension configuration
├── content.js         # Main logic for detecting and grayscaling thumbnails
├── styles.css         # CSS for grayscale effects and transitions
├── icons/             # Extension icons (16px, 48px, 128px)
└── README.md          # This file
```

## Contributing

Feel free to submit issues and enhancement requests!

## License

MIT License - feel free to use and modify as needed.