// Client-Side Video Rendering & Export Engine
// Uses native HTML5 Canvas + MediaRecorder API to record and download real WebM / MP4 videos

// Keyframe Interpolation helper for frame rendering
function interpolateKeyframes(item, time) {
  if (!item || !item.keyframes || item.keyframes.length === 0) {
    return {
      x: item?.x ?? 50,
      y: item?.y ?? 50,
      scale: item?.scale ?? 1,
      rotation: item?.rotation ?? 0,
      opacity: item?.opacity ?? 1
    };
  }

  const sorted = [...item.keyframes].sort((a, b) => a.time - b.time);
  if (sorted.length === 1 || time <= sorted[0].time) {
    const k = sorted[0];
    return {
      x: k.x ?? item.x ?? 50,
      y: k.y ?? item.y ?? 50,
      scale: k.scale ?? item.scale ?? 1,
      rotation: k.rotation ?? item.rotation ?? 0,
      opacity: k.opacity ?? item.opacity ?? 1
    };
  }

  if (time >= sorted[sorted.length - 1].time) {
    const k = sorted[sorted.length - 1];
    return {
      x: k.x ?? item.x ?? 50,
      y: k.y ?? item.y ?? 50,
      scale: k.scale ?? item.scale ?? 1,
      rotation: k.rotation ?? item.rotation ?? 0,
      opacity: k.opacity ?? item.opacity ?? 1
    };
  }

  let kfA = sorted[0];
  let kfB = sorted[1];
  for (let i = 0; i < sorted.length - 1; i++) {
    if (time >= sorted[i].time && time <= sorted[i + 1].time) {
      kfA = sorted[i];
      kfB = sorted[i + 1];
      break;
    }
  }

  const dt = kfB.time - kfA.time;
  const rawT = dt > 0 ? (time - kfA.time) / dt : 0;
  const t = rawT < 0.5 ? 4 * rawT * rawT * rawT : 1 - Math.pow(-2 * rawT + 2, 3) / 2;
  const lerp = (v1, v2) => v1 + (v2 - v1) * t;

  return {
    x: lerp(kfA.x ?? item.x ?? 50, kfB.x ?? item.x ?? 50),
    y: lerp(kfA.y ?? item.y ?? 50, kfB.y ?? item.y ?? 50),
    scale: lerp(kfA.scale ?? item.scale ?? 1, kfB.scale ?? item.scale ?? 1),
    rotation: lerp(kfA.rotation ?? item.rotation ?? 0, kfB.rotation ?? item.rotation ?? 0),
    opacity: lerp(kfA.opacity ?? item.opacity ?? 1, kfB.opacity ?? item.opacity ?? 1)
  };
}

export async function renderAndExportVideo({
  scenes = [],
  preset = { width: 1280, height: 720 },
  fps = 30,
  onProgress = () => {},
  resolvedSvgMap = new Map()
}) {
  return new Promise(async (resolve, reject) => {
    try {
      const width = preset.width || 1280;
      const height = preset.height || 720;

      // Calculate total duration across all scenes
      const totalSeconds = scenes.reduce((acc, s) => acc + (s.duration || 4.0), 0);
      const totalFrames = Math.max(30, Math.round(totalSeconds * fps));

      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Could not get 2D canvas context');

      // Check supported MIME type for video recording
      let mimeType = 'video/webm;codecs=vp9';
      if (!MediaRecorder.isTypeSupported(mimeType)) {
        mimeType = 'video/webm';
        if (!MediaRecorder.isTypeSupported(mimeType)) {
          mimeType = 'video/mp4';
        }
      }

      const stream = canvas.captureStream(fps);
      const recorder = new MediaRecorder(stream, {
        mimeType: MediaRecorder.isTypeSupported(mimeType) ? mimeType : undefined,
        videoBitsPerSecond: 6000000 // 6 Mbps high quality
      });

      const chunks = [];
      recorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) chunks.push(e.data);
      };

      recorder.onstop = () => {
        const blob = new Blob(chunks, { type: mimeType });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `Vectorderry_Canva_Video_${width}x${height}.webm`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        setTimeout(() => URL.revokeObjectURL(url), 5000);
        resolve(blob);
      };

      recorder.start();

      // Preload image caches for SVG icons and drawings
      const imgCache = new Map();
      const getCachedImage = async (svgStr) => {
        if (imgCache.has(svgStr)) return imgCache.get(svgStr);
        return new Promise((res) => {
          const img = new Image();
          const blob = new Blob([svgStr], { type: 'image/svg+xml;charset=utf-8' });
          const url = URL.createObjectURL(blob);
          img.onload = () => {
            imgCache.set(svgStr, img);
            URL.revokeObjectURL(url);
            res(img);
          };
          img.onerror = () => {
            URL.revokeObjectURL(url);
            res(null);
          };
          img.src = url;
        });
      };

      // Scene timeline ranges
      let currentOffset = 0;
      const sceneRanges = scenes.map((s, idx) => {
        const dur = s.duration || 4.0;
        const start = currentOffset;
        const end = currentOffset + dur;
        currentOffset = end;
        return { scene: s, index: idx, start, end, dur };
      });

      // Frame-by-frame rendering loop
      let frameIndex = 0;
      const frameInterval = 1000 / fps;

      const renderNextFrame = async () => {
        if (frameIndex >= totalFrames) {
          setTimeout(() => recorder.stop(), 300);
          return;
        }

        const globalTime = (frameIndex / fps);
        // Find which scene is active at globalTime
        const activeRange = sceneRanges.find(r => globalTime >= r.start && globalTime < r.end) || sceneRanges[sceneRanges.length - 1];
        const scene = activeRange.scene;
        const sceneLocalTime = globalTime - activeRange.start;

        onProgress({
          frame: frameIndex + 1,
          totalFrames,
          percent: Math.round(((frameIndex + 1) / totalFrames) * 100),
          sceneIndex: activeRange.index + 1,
          totalScenes: scenes.length
        });

        // 1. Draw Scene Background
        ctx.save();
        if (scene.bgType === 'solid') {
          ctx.fillStyle = scene.bgColor || '#0b0f19';
          ctx.fillRect(0, 0, width, height);
        } else if (scene.bgType === 'transparent') {
          ctx.clearRect(0, 0, width, height);
        } else {
          // Gradient
          const gradObj = scene.bgGradient || { from: '#0f172a', to: '#1e1b4b', angle: 135 };
          const angleRad = ((gradObj.angle || 135) * Math.PI) / 180;
          const x2 = width * Math.cos(angleRad);
          const y2 = height * Math.sin(angleRad);
          const grad = ctx.createLinearGradient(0, 0, Math.abs(x2), Math.abs(y2));
          grad.addColorStop(0, gradObj.from || '#0f172a');
          grad.addColorStop(1, gradObj.to || '#1e1b4b');
          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, width, height);
        }

        // Spotlight
        if (scene.ambientSpotlight && scene.bgType !== 'transparent') {
          const rx = width / 2;
          const ry = height / 2;
          const radius = Math.max(width, height) * 0.45;
          const radial = ctx.createRadialGradient(rx, ry, 0, rx, ry, radius);
          radial.addColorStop(0, scene.spotlightColor || 'rgba(56,189,248,0.4)');
          radial.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = radial;
          ctx.beginPath();
          ctx.arc(rx, ry, radius, 0, Math.PI * 2);
          ctx.fill();
        }

        // Scene Entrance Transition (Fade, Slide, Zoom)
        const transitionDuration = 0.5; // seconds
        if (sceneLocalTime < transitionDuration && activeRange.index > 0) {
          const progress = sceneLocalTime / transitionDuration;
          if (scene.transition === 'fade') {
            ctx.globalAlpha = Math.min(1, progress);
          } else if (scene.transition === 'slide-left') {
            const shift = (1 - progress) * width;
            ctx.translate(shift, 0);
          } else if (scene.transition === 'zoom') {
            const zoomScale = 0.8 + progress * 0.2;
            ctx.translate(width / 2, height / 2);
            ctx.scale(zoomScale, zoomScale);
            ctx.translate(-width / 2, -height / 2);
          }
        }

        // 2. Render Scene Elements
        const items = scene.items || [];
        for (const item of items) {
          if (item.hidden) continue;

          // Clip time range check: Only render if playhead is within clip range
          const itemStart = item.startTime !== undefined ? item.startTime : 0;
          const itemDur = item.duration !== undefined ? item.duration : (scene.duration || 4.0);
          const itemEnd = itemStart + itemDur;
          if (sceneLocalTime < itemStart || sceneLocalTime > itemEnd) {
            continue;
          }

          const kfState = interpolateKeyframes(item, sceneLocalTime);
          const cx = (kfState.x / 100) * width;
          const cy = (kfState.y / 100) * height;
          const scale = kfState.scale || 1;
          const rot = (kfState.rotation || 0) * (Math.PI / 180);

          // Calculate animation motion
          let animOffsetX = 0;
          let animOffsetY = 0;
          let animRot = 0;
          let animScale = 1;

          if (item.animPreset && item.animPreset !== 'none') {
            const speed = item.animSpeed || 2.2;
            const phase = sceneLocalTime * speed * Math.PI;
            const h = item.animHeight || 16;
            if (item.animPreset === 'float') animOffsetY = -Math.sin(phase) * h;
            else if (item.animPreset === 'bounce') animOffsetY = -Math.abs(Math.sin(phase)) * h * 1.5;
            else if (item.animPreset === 'pulse') animScale = 1 + Math.sin(phase) * 0.1;
            else if (item.animPreset === 'spin360') animRot = ((sceneLocalTime * speed * 90) % 360) * (Math.PI / 180);
            else if (item.animPreset === 'wobble') {
              animRot = Math.sin(phase) * 0.12;
              animOffsetY = Math.cos(phase) * 6;
            }
          }

          ctx.save();
          ctx.translate(cx + animOffsetX, cy + animOffsetY);
          ctx.rotate(rot + animRot);
          ctx.scale(scale * animScale * (item.flipH ? -1 : 1), scale * animScale * (item.flipV ? -1 : 1));
          ctx.globalAlpha = kfState.opacity !== undefined ? kfState.opacity : 1;

          // Render Text Item
          if (item.type === 'text') {
            ctx.font = `${item.isBold ? 'bold ' : ''}${item.fontSize || 48}px '${item.fontFamily || 'Bangers'}', sans-serif`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';

            // Background pill
            if (item.bgPill) {
              const textMetrics = ctx.measureText(item.text);
              const pillW = textMetrics.width + 36;
              const pillH = (item.fontSize || 48) + 20;
              ctx.fillStyle = item.bgPillColor || '#dc2626';
              ctx.beginPath();
              ctx.roundRect(-pillW / 2, -pillH / 2, pillW, pillH, 12);
              ctx.fill();
            }

            // Glow / Shadow
            if (item.shadowBlur) {
              ctx.shadowColor = item.shadowColor || 'rgba(0,0,0,0.5)';
              ctx.shadowBlur = item.shadowBlur;
              ctx.shadowOffsetY = item.shadowOffsetY || 4;
            }

            if (item.strokeWidth && item.strokeWidth > 0) {
              ctx.strokeStyle = item.strokeColor || '#000000';
              ctx.lineWidth = item.strokeWidth;
              ctx.strokeText(item.text, 0, 0);
            }

            ctx.fillStyle = item.textColor || '#facc15';
            ctx.fillText(item.text, 0, 0);
          }

          // Render Shape / Icon Item
          if (item.type === 'shape' || item.type === 'stickman' || item.type === 'icon') {
            let svgStr = item.svgCode;
            if (!svgStr && item.targetId) svgStr = resolvedSvgMap.get(item.targetId);
            if (!svgStr && item.pathD) {
              svgStr = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path d="${item.pathD}" fill="${item.fillColor || '#38bdf8'}"/></svg>`;
            }

            if (svgStr) {
              const img = await getCachedImage(svgStr);
              if (img) {
                const drawSize = 100;
                ctx.drawImage(img, -drawSize / 2, -drawSize / 2, drawSize, drawSize);
              }
            }
          }

          ctx.restore();
        }

        ctx.restore();

        frameIndex++;
        setTimeout(renderNextFrame, frameInterval);
      };

      renderNextFrame();
    } catch (err) {
      reject(err);
    }
  });
}
