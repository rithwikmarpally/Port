# How to Extract Frames from Video

## Using FFmpeg (Recommended)

1. Install FFmpeg: https://ffmpeg.org/download.html

2. Run this command to extract frames from your video:

```bash
ffmpeg -i your_video.mp4 -vf "fps=30" frame_%04d.jpg
```

This extracts 30 frames per second. For a 4-second video, you'll get 120 frames.

## Options:

### Extract specific number of frames (e.g., 120 frames from any length video):
```bash
ffmpeg -i your_video.mp4 -vf "select='not(mod(n,floor(N/120)))',setpts=N/FRAME_RATE/TB" -vframes 120 frame_%04d.jpg
```

### Extract at lower quality (smaller files):
```bash
ffmpeg -i your_video.mp4 -vf "fps=30,scale=1920:-1" -q:v 3 frame_%04d.jpg
```

### Extract at specific resolution:
```bash
ffmpeg -i your_video.mp4 -vf "fps=30,scale=1280:720" frame_%04d.jpg
```

## File Naming Convention

Files should be named:
- frame_0001.jpg
- frame_0002.jpg
- frame_0003.jpg
- ... etc.

Place all frames in the `/public/frames/` folder.

## Adjusting Frame Count

In `page.tsx`, update the `frameCount` prop to match your actual number of frames:

```tsx
<ScrollFrames 
  frameCount={120}  // Change this to your actual frame count
  framePath="/frames/frame" 
  frameExtension="jpg"
/>
```

## Tips

- **Frame count**: 60-150 frames works well for smooth scrolling
- **Resolution**: 1920x1080 or 1280x720 recommended
- **Format**: JPG for photos/realistic content, PNG for graphics with transparency
- **File size**: Aim for 50-150KB per frame for fast loading
