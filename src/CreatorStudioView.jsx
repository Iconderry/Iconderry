import React, { useState, useRef, useEffect, useMemo, useCallback } from 'react';
import {
  Download, ArrowLeft, Plus, Trash2, Copy, Layers, Move, RotateCw,
  Sparkles, Type, Shapes, Palette, Image as ImageIcon, Check,
  Share2, ZoomIn, ZoomOut, Maximize2, Shield, Eye, EyeOff, Lock,
  Unlock, ChevronRight, ChevronDown, AlignCenter, AlignLeft,
  AlignRight, Bold, Italic, Film, Sun, Moon, Wand2, RefreshCw,
  X, Search, CornerDownRight, HelpCircle, Undo2, Redo2,
  AlignHorizontalDistributeCenter, AlignVerticalDistributeCenter,
  Paintbrush, Sliders, Box, Droplets, Flame, Cpu, Gem,
  Play, Pause, RotateCcw, Scissors, Repeat, ChevronsUpDown,
  ChevronsDown, ChevronsUp, Monitor, SlidersHorizontal, Settings2,
  Upload, Music, Volume2, VolumeX, Clapperboard, Video, PlusCircle,
  Smartphone, Laptop, Globe
} from 'lucide-react';
import { GOOGLE_FONTS_LIST, TEXT_PRESETS, SHAPES_PRESETS } from './canvasProElements';
import { STYLE_RENDER_MODES, transformSvgStyle } from './styleTransformer';
import { videoAudio, BGM_TRACKS } from './audioEngine';
import { renderAndExportVideo } from './videoExporter';

export const GRADIENT_PRESETS = [
  { id: 'dark_nebula', name: 'Dark Nebula', from: '#0f172a', to: '#1e1b4b', angle: 135 },
  { id: 'cyber_neon', name: 'Cyber Neon', from: '#06b6d4', to: '#3b82f6', angle: 135 },
  { id: 'sunset_flare', name: 'Sunset Flare', from: '#f97316', to: '#ec4899', angle: 45 },
  { id: 'electric_violet', name: 'Electric Violet', from: '#8b5cf6', to: '#d946ef', angle: 90 },
  { id: 'deep_ocean', name: 'Deep Ocean', from: '#0ea5e9', to: '#1e3a8a', angle: 180 },
  { id: 'royal_gold', name: 'Royal Gold', from: '#f59e0b', to: '#ca8a04', angle: 45 },
  { id: 'neon_emerald', name: 'Neon Emerald', from: '#10b981', to: '#059669', angle: 135 },
  { id: 'cotton_candy', name: 'Cotton Candy', from: '#f472b6', to: '#38bdf8', angle: 45 },
  { id: 'coral_sun', name: 'Coral Sun', from: '#fb7185', to: '#f59e0b', angle: 90 },
  { id: 'aurora_borealis', name: 'Aurora Borealis', from: '#34d399', to: '#60a5fa', angle: 120 },
  { id: 'flaming_lava', name: 'Flaming Lava', from: '#ef4444', to: '#f59e0b', angle: 0 },
  { id: 'silver_chrome', name: 'Silver Chrome', from: '#cbd5e1', to: '#475569', angle: 180 },
];

export const QUICK_PALETTE_SWATCHES = [
  { name: 'White', hex: '#ffffff' },
  { name: 'Jet Black', hex: '#000000' },
  { name: 'Cyber Cyan', hex: '#38bdf8' },
  { name: 'Electric Violet', hex: '#a855f7' },
  { name: 'Indigo Dream', hex: '#818cf8' },
  { name: 'Neon Amber', hex: '#facc15' },
  { name: 'Crimson Flame', hex: '#f43f5e' },
  { name: 'Emerald', hex: '#10b981' },
  { name: 'Sunset Orange', hex: '#f97316' },
  { name: 'Royal Gold', hex: '#fbbf24' },
  { name: 'Hot Pink', hex: '#ec4899' },
  { name: 'Slate Gray', hex: '#64748b' }
];

// Aspect ratio presets tailored for creators
export const CANVAS_PRESETS = [
  {
    id: 'yt_thumb',
    name: 'YouTube Thumbnail',
    shortName: '16:9 YouTube',
    ratio: '16:9',
    width: 1280,
    height: 720,
    badge: '1280 × 720',
    icon: '🎬',
    desc: 'Optimal 16:9 for YouTube videos, shorts b-roll & explainers'
  },
  {
    id: 'insta_square',
    name: 'Square Post / Sticker',
    shortName: '1:1 Square',
    ratio: '1:1',
    width: 1080,
    height: 1080,
    badge: '1080 × 1080',
    icon: '📸',
    desc: 'Instagram, LinkedIn & community square posts'
  },
  {
    id: 'story_reel',
    name: 'Reel / Story / Shorts',
    shortName: '9:16 Shorts',
    ratio: '9:16',
    width: 1080,
    height: 1920,
    badge: '1080 × 1920',
    icon: '📱',
    desc: 'Vertical 9:16 for TikTok, Instagram Reels & YouTube Shorts'
  },
  {
    id: 'transparent_sticker',
    name: 'Transparent Sticker',
    shortName: '1:1 Sticker',
    ratio: '1:1',
    width: 800,
    height: 800,
    badge: '800 × 800 (Alpha)',
    icon: '🏷️',
    desc: 'Cutout sticker overlay for Premiere Pro, DaVinci & CapCut'
  },
  {
    id: 'social_banner',
    name: 'Header / Banner',
    shortName: '3:1 Banner',
    ratio: '3:1',
    width: 1200,
    height: 400,
    badge: '1200 × 400',
    icon: '🖥️',
    desc: 'Twitter / X, Discord & YouTube Channel header banner'
  },
  {
    id: 'insta_portrait',
    name: 'Portrait Post',
    shortName: '4:5 Portrait',
    ratio: '4:5',
    width: 1080,
    height: 1350,
    badge: '1080 × 1350',
    icon: '📷',
    desc: 'Instagram 4:5 vertical portrait feed post'
  },
  {
    id: 'custom',
    name: 'Custom Frame',
    shortName: 'Custom 📐',
    ratio: 'custom',
    width: 1920,
    height: 1080,
    badge: 'Custom W×H',
    icon: '📐',
    desc: 'Custom resolution & frame dimensions'
  }
];

export const TRANSITIONS_LIST = [
  { id: 'fade', name: 'Fade Dissolve', icon: '✨' },
  { id: 'slide-left', name: 'Slide Left', icon: '⬅️' },
  { id: 'slide-right', name: 'Slide Right', icon: '➡️' },
  { id: 'zoom', name: 'Zoom In', icon: '🔍' },
  { id: 'none', name: 'Instant Cut', icon: '✂️' }
];

export const ELEMENT_ANIMATIONS = [
  { id: 'pop', name: 'Pop Up', icon: '💥', desc: 'Canva elastic pop' },
  { id: 'slide_in', name: 'Slide In', icon: '🚀', desc: 'Smooth horizontal glide' },
  { id: 'fade_in', name: 'Fade In', icon: '🌫️', desc: 'Soft opacity transition' },
  { id: 'typewriter', name: 'Typewriter', icon: '✍️', desc: 'Reveals text character by character' },
  { id: 'breathe', name: 'Breathe', icon: '🫁', desc: 'Continuous slow zoom breathe' },
  { id: 'stamp', name: 'Stamp', icon: '🔨', desc: 'High-impact downward stamp' },
  { id: 'float', name: 'Levitate / Float', icon: '☁️', desc: 'Smooth floating oscillation' },
  { id: 'bounce', name: 'Bounce 3D', icon: '🏀', desc: 'Ground bounce with squash' },
  { id: 'pulse', name: 'Pulse', icon: '💓', desc: 'Rhythmic scale expansion' },
  { id: 'spin360', name: '360° Spin', icon: '🔄', desc: 'Continuous rotation spin' },
  { id: 'wobble', name: 'Wobble 3D', icon: '🎭', desc: 'Dual-axis dynamic tilt' },
  { id: 'heartbeat', name: 'Heartbeat', icon: '🫀', desc: 'Double-beat scale pulse' },
  { id: 'glitch', name: 'Glitch', icon: '👾', desc: 'Cyberpunk shift jumps' },
  { id: 'none', name: 'None (Static)', icon: '⏸️', desc: 'Still element' }
];

export const TEMPLATES = [
  {
    id: 'yt_explainer',
    name: 'YouTube Viral Explainer',
    presetId: 'yt_thumb',
    bgType: 'gradient',
    bgGradient: { id: 'dark_nebula', from: '#0f172a', to: '#1e1b4b', angle: 135 },
    ambientSpotlight: true,
    spotlightColor: '#ef4444',
    items: [
      {
        id: 't1_text_hook',
        type: 'text',
        text: 'SHOCKING TRUTH!',
        fontFamily: 'Bangers',
        fontSize: 78,
        x: 62,
        y: 28,
        scale: 1,
        rotation: -4,
        textColor: '#facc15',
        strokeColor: '#000000',
        strokeWidth: 4,
        isBold: true,
        letterSpacing: 3,
        shadowColor: '#ef4444',
        shadowBlur: 24,
        shadowOffsetY: 6
      },
      {
        id: 't1_text_sub',
        type: 'text',
        text: 'BEFORE YOU START EDITING',
        fontFamily: 'Bebas Neue',
        fontSize: 38,
        x: 62,
        y: 44,
        scale: 1,
        rotation: 0,
        textColor: '#ffffff',
        strokeColor: '#0f172a',
        strokeWidth: 2,
        letterSpacing: 2,
        bgPill: true,
        bgPillColor: '#dc2626'
      },
      {
        id: 't1_stickman',
        type: 'icon',
        targetId: 'stickman-scream-shock',
        title: 'Screaming in Shock',
        x: 22,
        y: 56,
        scale: 2.2,
        rotation: 4,
        colorMode: 'white-sticker',
        stickerBorderWidth: 4,
        stickerBorderColor: '#ffffff',
        shadowColor: 'rgba(0,0,0,0.8)',
        shadowBlur: 20,
        shadowOffsetY: 10
      },
      {
        id: 't1_arrow',
        type: 'shape',
        shapeId: 'arrow_right',
        pathD: 'M 5 40 L 60 40 L 60 20 L 95 50 L 60 80 L 60 60 L 5 60 Z',
        x: 46,
        y: 35,
        scale: 1.1,
        rotation: 160,
        fillColor: '#facc15',
        shapeStrokeColor: '#000000',
        shapeStrokeWidth: 2
      }
    ]
  },
  {
    id: 'coding_meme',
    name: 'Developer / Tech Meme',
    presetId: 'yt_thumb',
    bgType: 'gradient',
    bgGradient: { id: 'cyber_neon', from: '#090d16', to: '#0d2538', angle: 135 },
    ambientSpotlight: true,
    spotlightColor: '#06b6d4',
    items: [
      {
        id: 't2_text_main',
        type: 'text',
        text: 'PRODUCTION BUG',
        fontFamily: 'Orbitron',
        fontSize: 64,
        x: 58,
        y: 32,
        scale: 1,
        rotation: 0,
        textColor: '#38bdf8',
        strokeColor: '#0284c7',
        strokeWidth: 2,
        isBold: true,
        letterSpacing: 4,
        shadowColor: '#00f0ff',
        shadowBlur: 26
      },
      {
        id: 't2_text_sub',
        type: 'text',
        text: 'ON FRIDAY AT 5:00 PM',
        fontFamily: 'Space Grotesk',
        fontSize: 32,
        x: 58,
        y: 48,
        scale: 1,
        textColor: '#f43f5e',
        strokeColor: '#000000',
        strokeWidth: 1.5,
        isBold: true,
        letterSpacing: 2
      },
      {
        id: 't2_stickman',
        type: 'icon',
        targetId: 'stickman-tripping-fall',
        title: 'Tripping Forward',
        x: 20,
        y: 56,
        scale: 2.1,
        rotation: -12,
        colorMode: 'white-sticker',
        stickerBorderWidth: 4,
        stickerBorderColor: '#ffffff',
        shadowColor: 'rgba(0,0,0,0.85)',
        shadowBlur: 24,
        shadowOffsetY: 8
      }
    ]
  },
  {
    id: 'sticker_badge_cutout',
    name: 'Transparent Video Sticker',
    presetId: 'transparent_sticker',
    bgType: 'transparent',
    ambientSpotlight: false,
    items: [
      {
        id: 't3_stickman',
        type: 'icon',
        targetId: 'stickman-karate-kick',
        title: 'Karate High Kick',
        x: 50,
        y: 48,
        scale: 2.5,
        rotation: 0,
        colorMode: 'white-sticker',
        stickerBorderWidth: 5,
        stickerBorderColor: '#ffffff',
        shadowColor: 'rgba(0,0,0,0.7)',
        shadowBlur: 25,
        shadowOffsetY: 8
      },
      {
        id: 't3_text',
        type: 'text',
        text: 'LEVEL UP!',
        fontFamily: 'Bangers',
        fontSize: 54,
        x: 50,
        y: 84,
        scale: 1,
        rotation: -4,
        textColor: '#facc15',
        strokeColor: '#000000',
        strokeWidth: 3,
        letterSpacing: 2,
        shadowColor: '#000000',
        shadowBlur: 14,
        shadowOffsetY: 4
      }
    ]
  }
];

export default function CreatorStudioView({
  elements = [],
  appTheme = 'dark',
  onBack,
  onOpenStudio
}) {
  // Selected Canvas Preset & Dimensions
  const [selectedPresetId, setSelectedPresetId] = useState('yt_thumb');
  const [customWidth, setCustomWidth] = useState(1920);
  const [customHeight, setCustomHeight] = useState(1080);
  const [showCustomFrameModal, setShowCustomFrameModal] = useState(false);

  const currentPreset = useMemo(() => {
    if (selectedPresetId === 'custom') {
      const w = Math.max(100, Math.min(7680, parseInt(customWidth, 10) || 1920));
      const h = Math.max(100, Math.min(4320, parseInt(customHeight, 10) || 1080));
      return {
        id: 'custom',
        name: 'Custom Frame',
        shortName: `${w}×${h}`,
        ratio: `${w}:${h}`,
        width: w,
        height: h,
        badge: `${w} × ${h}`,
        icon: '📐',
        desc: `Custom frame resolution ${w} × ${h}`
      };
    }
    return CANVAS_PRESETS.find(p => p.id === selectedPresetId) || CANVAS_PRESETS[0];
  }, [selectedPresetId, customWidth, customHeight]);

  // Diffusion Studio Style Resizable Viewport & Timeline
  const [timelineHeight, setTimelineHeight] = useState(210); // default 210px
  const [timelineMinimized, setTimelineMinimized] = useState(false);
  const [isResizingTimeline, setIsResizingTimeline] = useState(false);

  // Interpolate element transform properties across keyframes (Position, Scale, Rotation, Opacity)
  const interpolateKeyframes = useCallback((item, time) => {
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
    // Smooth cubic easeInOut
    const t = rawT < 0.5 ? 4 * rawT * rawT * rawT : 1 - Math.pow(-2 * rawT + 2, 3) / 2;
    const lerp = (v1, v2) => v1 + (v2 - v1) * t;

    return {
      x: lerp(kfA.x ?? item.x ?? 50, kfB.x ?? item.x ?? 50),
      y: lerp(kfA.y ?? item.y ?? 50, kfB.y ?? item.y ?? 50),
      scale: lerp(kfA.scale ?? item.scale ?? 1, kfB.scale ?? item.scale ?? 1),
      rotation: lerp(kfA.rotation ?? item.rotation ?? 0, kfB.rotation ?? item.rotation ?? 0),
      opacity: lerp(kfA.opacity ?? item.opacity ?? 1, kfB.opacity ?? item.opacity ?? 1)
    };
  }, []);

  // Canva Multi-Scene Video State (Default 1 unified 12-second continuous project)
  const [scenes, setScenes] = useState(() => [
    {
      id: 'scene_1',
      name: 'Project Timeline',
      duration: 12.0,
      transition: 'fade',
      bgType: 'gradient',
      bgGradient: GRADIENT_PRESETS[0],
      bgColor: '#0b0f19',
      ambientSpotlight: true,
      spotlightColor: '#ef4444',
      items: TEMPLATES[0].items.map((it, i) => ({
        ...it,
        startTime: 0,
        duration: 12.0,
        keyframes: i === 0 ? [
          { id: 'kf_demo_1', time: 1.0, x: 50, y: 32, scale: 0.85, rotation: -4, opacity: 0.2 },
          { id: 'kf_demo_2', time: 3.5, x: 50, y: 38, scale: 1.05, rotation: 0, opacity: 1 }
        ] : []
      }))
    }
  ]);

  const [activeSceneIndex, setActiveSceneIndex] = useState(0);
  const currentScene = scenes[activeSceneIndex] || scenes[0];

  // Timeline Display Mode: 'storyboard' (Canva slide filmstrip) or 'layers' (Multi-track keyframes)
  const [timelineMode, setTimelineMode] = useState('storyboard');

  // Background Audio State (Canva style)
  const [currentBgm, setCurrentBgm] = useState('cyber_synth');
  const [bgmVolume, setBgmVolume] = useState(0.4);
  const [bgmMuted, setBgmMuted] = useState(false);

  // User Uploaded Media State (Canva style Uploads)
  const [uploadedMedia, setUploadedMedia] = useState([]);

  // Video Rendering / Export State
  const [isVideoExporting, setIsVideoExporting] = useState(false);
  const [renderProgress, setRenderProgress] = useState(null);

  // Active scene bindings
  const canvasItems = currentScene?.items || [];
  const setCanvasItems = useCallback((updater) => {
    setScenes(prev => {
      const next = [...prev];
      const cur = next[activeSceneIndex] || next[0];
      const newItems = typeof updater === 'function' ? updater(cur.items || []) : updater;
      next[activeSceneIndex] = { ...cur, items: newItems };
      return next;
    });
  }, [activeSceneIndex]);

  const bgType = currentScene?.bgType || 'gradient';
  const setBgType = (val) => setScenes(prev => prev.map((s, i) => i === activeSceneIndex ? { ...s, bgType: val } : s));

  const bgColor = currentScene?.bgColor || '#0b0f19';
  const setBgColor = (val) => setScenes(prev => prev.map((s, i) => i === activeSceneIndex ? { ...s, bgColor: val } : s));

  const bgGradient = currentScene?.bgGradient || GRADIENT_PRESETS[0];
  const setBgGradient = (val) => setScenes(prev => prev.map((s, i) => i === activeSceneIndex ? { ...s, bgGradient: val } : s));

  const ambientSpotlight = currentScene?.ambientSpotlight !== undefined ? currentScene.ambientSpotlight : true;
  const setAmbientSpotlight = (val) => setScenes(prev => prev.map((s, i) => i === activeSceneIndex ? { ...s, ambientSpotlight: val } : s));

  const spotlightColor = currentScene?.spotlightColor || '#38bdf8';
  const setSpotlightColor = (val) => setScenes(prev => prev.map((s, i) => i === activeSceneIndex ? { ...s, spotlightColor: val } : s));

  const [selectedItemId, setSelectedItemId] = useState('t1_text_hook');

  // 3D Device Mockup State (Derry Shots Style: Phone, Laptop, Browser, Card)
  const [isMockupMode, setIsMockupMode] = useState(false);
  const [mockupDevice, setMockupDevice] = useState('phone'); // 'phone' | 'browser' | 'laptop' | 'card'
  const [mockupTiltX, setMockupTiltX] = useState(8);
  const [mockupTiltY, setMockupTiltY] = useState(-18);
  const [mockupElevation, setMockupElevation] = useState(45);
  const [mockupCornerRadius, setMockupCornerRadius] = useState(38);
  const [mockupGlassSheen, setMockupGlassSheen] = useState(true);
  const [mockupWatermark, setMockupWatermark] = useState(true);
  const [mockupWatermarkText, setMockupWatermarkText] = useState('Made with Derry');
  const [mockupScreenshotUrl, setMockupScreenshotUrl] = useState(null);

  const MOCKUP_LAYOUT_PRESETS = [
    { id: 'flat', name: 'Flat Centered', desc: 'Clean, direct front', tiltX: 0, tiltY: 0, elevation: 20 },
    { id: 'angled_right', name: '3D Angled Right', desc: 'Modern 3D tilt and elevation', tiltX: 8, tiltY: -18, elevation: 45 },
    { id: 'angled_left', name: '3D Angled Left', desc: 'Reverse 3D perspective', tiltX: 8, tiltY: 18, elevation: 45 },
    { id: 'isometric', name: 'Isometric Floating', desc: 'High elevation floating angle', tiltX: 22, tiltY: -26, elevation: 65 }
  ];

  const handleUploadMockupScreenshot = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (loadEvt) => {
      setMockupScreenshotUrl(loadEvt.target.result);
      setIsMockupMode(true);
      videoAudio.playSfx('pop');
      setExportNotice('Uploaded screenshot into 3D Mockup!');
      setTimeout(() => setExportNotice(''), 2000);
    };
    reader.readAsDataURL(file);
  };

  // Total duration of entire video
  const totalVideoDuration = useMemo(() => {
    return scenes.reduce((acc, s) => acc + (s.duration || 4.0), 0);
  }, [scenes]);

  // Aliases for state consistency across Canvas, Video & Storyboard
  const totalDuration = totalVideoDuration;
  const setTotalDuration = useCallback((val) => {
    setScenes(prev => prev.map((s, i) => i === activeSceneIndex ? { ...s, duration: Number(val) } : s));
  }, [activeSceneIndex]);
  const selectedBgmTrack = currentBgm;
  const setSelectedBgmTrack = setCurrentBgm;
  const isAudioMuted = bgmMuted;
  const setIsAudioMuted = setBgmMuted;
  const videoExportProgress = renderProgress?.percent !== undefined ? renderProgress.percent : 0;

  const sceneOffsets = useMemo(() => {
    let acc = 0;
    return scenes.map((s, i) => {
      const dur = s.duration || 4.0;
      const start = acc;
      const end = acc + dur;
      acc = end;
      return { index: i, id: s.id, start, end, duration: dur };
    });
  }, [scenes]);

  // Timeline Playback State
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0); // in seconds
  const [isLooping, setIsLooping] = useState(true);
  const [isScrubbing, setIsScrubbing] = useState(false);
  const rulerTrackRef = useRef(null);

  // Undo / Redo History Stack
  const [history, setHistory] = useState(() => [TEMPLATES[0].items]);
  const [historyIndex, setHistoryIndex] = useState(0);

  const pushHistory = useCallback((newItems) => {
    setHistory(prev => {
      const sliced = prev.slice(0, historyIndex + 1);
      return [...sliced.slice(-30), newItems];
    });
    setHistoryIndex(prev => Math.min(prev + 1, 30));
  }, [historyIndex]);

  // Selected Item reference
  const selectedItem = useMemo(() => {
    return canvasItems.find(it => it.id === selectedItemId) || null;
  }, [canvasItems, selectedItemId]);

  // Update a property of the active item
  const updateActiveItem = useCallback((updates, recordUndo = true) => {
    if (!selectedItemId) return;
    setCanvasItems(prev => {
      const next = prev.map(it => {
        if (it.id === selectedItemId) {
          return { ...it, ...updates };
        }
        return it;
      });
      if (recordUndo) {
        pushHistory(next);
      }
      return next;
    });
  }, [selectedItemId, setCanvasItems, pushHistory]);

  const handleUndo = useCallback(() => {
    if (historyIndex > 0) {
      const newIdx = historyIndex - 1;
      setHistoryIndex(newIdx);
      setCanvasItems(history[newIdx]);
    }
  }, [historyIndex, history]);

  const handleRedo = useCallback(() => {
    if (historyIndex < history.length - 1) {
      const newIdx = historyIndex + 1;
      setHistoryIndex(newIdx);
      setCanvasItems(history[newIdx]);
    }
  }, [historyIndex, history]);

  // Spacebar Play/Pause shortcut
  useEffect(() => {
    const handleKey = (e) => {
      if (e.code === 'Space' && !['INPUT', 'TEXTAREA'].includes(e.target?.tagName)) {
        e.preventDefault();
        setIsPlaying(p => !p);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  // Audio Playback synchronization (Canva style)
  useEffect(() => {
    if (isPlaying && !bgmMuted && currentBgm !== 'none') {
      videoAudio.setTrack(currentBgm);
      videoAudio.setVolume(bgmVolume);
      videoAudio.setMuted(bgmMuted);
      videoAudio.play();
    } else {
      videoAudio.stop();
    }
    return () => videoAudio.stop();
  }, [isPlaying, bgmMuted, currentBgm, bgmVolume]);

  // Global 60FPS Video Playback Loop (crosses all scenes seamlessly)
  useEffect(() => {
    if (!isPlaying) return;
    let lastTime = performance.now();
    let animId;

    const tick = (now) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;
      setCurrentTime(prev => {
        const next = prev + dt;
        if (next >= totalVideoDuration) {
          if (isLooping) return 0;
          setIsPlaying(false);
          return totalVideoDuration;
        }

        // Auto-switch active scene ONLY if in Storyboard mode and multiple scenes exist!
        if (timelineMode === 'storyboard' && scenes.length > 1) {
          const matching = sceneOffsets.find(so => next >= so.start && next < so.end);
          if (matching && matching.index !== activeSceneIndex) {
            setActiveSceneIndex(matching.index);
          }
        }

        return next;
      });
      animId = requestAnimationFrame(tick);
    };

    animId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animId);
  }, [isPlaying, totalVideoDuration, isLooping, sceneOffsets, activeSceneIndex]);

  // Canva Scene Management Actions
  const handleAddScene = () => {
    const newIdx = scenes.length + 1;
    const newScene = {
      id: `scene_${Date.now()}`,
      name: `Scene ${newIdx}`,
      duration: 4.0,
      transition: 'fade',
      bgType: 'gradient',
      bgGradient: GRADIENT_PRESETS[(newIdx - 1) % GRADIENT_PRESETS.length],
      bgColor: '#0b0f19',
      ambientSpotlight: true,
      spotlightColor: '#38bdf8',
      items: [
        {
          id: `txt_${Date.now()}`,
          type: 'text',
          text: `SCENE ${newIdx} HEADING`,
          fontFamily: 'Bebas Neue',
          fontSize: 64,
          x: 50,
          y: 45,
          scale: 1,
          textColor: '#ffffff',
          strokeColor: '#000000',
          strokeWidth: 3,
          isBold: true,
          animPreset: 'pulse'
        }
      ]
    };
    setScenes(prev => [...prev, newScene]);
    setActiveSceneIndex(scenes.length);
    videoAudio.playSfx('pop');
  };

  const handleDuplicateScene = (index) => {
    const target = scenes[index];
    if (!target) return;
    const dup = {
      ...target,
      id: `scene_${Date.now()}`,
      name: `${target.name} (Copy)`,
      items: target.items.map(it => ({ ...it, id: `${it.id}_copy_${Date.now()}` }))
    };
    const next = [...scenes];
    next.splice(index + 1, 0, dup);
    setScenes(next);
    setActiveSceneIndex(index + 1);
    videoAudio.playSfx('ding');
  };

  const handleDeleteScene = (index) => {
    if (scenes.length <= 1) return;
    const next = scenes.filter((_, i) => i !== index);
    setScenes(next);
    setActiveSceneIndex(Math.max(0, Math.min(next.length - 1, activeSceneIndex)));
  };

  const handleSetSceneDuration = (index, delta) => {
    setScenes(prev => prev.map((s, i) => {
      if (i !== index) return s;
      const newDur = Math.max(1.0, Math.min(30.0, Number(((s.duration || 4.0) + delta).toFixed(1))));
      return { ...s, duration: newDur };
    }));
  };

  const handleSetSceneTransition = (index, transition) => {
    setScenes(prev => prev.map((s, i) => i === index ? { ...s, transition } : s));
  };

  // Upload Media Handlers (Canva style)
  const handleUploadMedia = (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    files.forEach(file => {
      const reader = new FileReader();
      reader.onload = (loadEvt) => {
        const dataUrl = loadEvt.target.result;
        const newItem = {
          id: `upload_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
          title: file.name.slice(0, 16),
          dataUrl,
          type: file.type.includes('svg') ? 'svg' : 'image'
        };
        setUploadedMedia(prev => [newItem, ...prev]);
        videoAudio.playSfx('pop');
      };
      reader.readAsDataURL(file);
    });
  };

  const handleAddUploadedToCanvas = (item) => {
    const newItem = {
      id: `canvas_upload_${Date.now()}`,
      type: 'icon',
      title: item.title,
      svgCode: item.type === 'svg' ? '' : `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><image href="${item.dataUrl}" width="100" height="100" preserveAspectRatio="xMidYMid meet"/></svg>`,
      targetId: null,
      x: 50,
      y: 50,
      scale: 1.5,
      rotation: 0
    };
    setCanvasItems(prev => [...prev, newItem]);
    setSelectedItemId(newItem.id);
  };

  // Keyframe Motion Actions (◆)
  const hasKeyframeAtPlayhead = useMemo(() => {
    if (!selectedItem || !selectedItem.keyframes) return false;
    return selectedItem.keyframes.some(kf => Math.abs(kf.time - currentTime) < 0.08);
  }, [selectedItem, currentTime]);

  const handleToggleKeyframe = () => {
    if (!selectedItem) return;
    const curKfs = selectedItem.keyframes || [];
    const existingIdx = curKfs.findIndex(kf => Math.abs(kf.time - currentTime) < 0.08);

    if (existingIdx !== -1) {
      // Remove keyframe at playhead
      const updatedKfs = curKfs.filter((_, i) => i !== existingIdx);
      updateActiveItem({ keyframes: updatedKfs });
      videoAudio.playSfx('ding');
      setExportNotice(`Keyframe removed at ${currentTime.toFixed(2)}s`);
      setTimeout(() => setExportNotice(''), 2000);
    } else {
      // Add new keyframe at playhead with current interpolated transform values
      const curState = interpolateKeyframes(selectedItem, currentTime);
      const newKf = {
        id: `kf_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
        time: Number(currentTime.toFixed(2)),
        x: Number(curState.x.toFixed(1)),
        y: Number(curState.y.toFixed(1)),
        scale: Number(curState.scale.toFixed(2)),
        rotation: Number(curState.rotation.toFixed(1)),
        opacity: Number(curState.opacity.toFixed(2))
      };
      const updatedKfs = [...curKfs, newKf].sort((a, b) => a.time - b.time);
      updateActiveItem({ keyframes: updatedKfs });
      videoAudio.playSfx('pop');
      setExportNotice(`Keyframe added at ${currentTime.toFixed(2)}s ◆`);
      setTimeout(() => setExportNotice(''), 2000);
    }
  };

  const handlePrevKeyframe = () => {
    if (!selectedItem || !selectedItem.keyframes?.length) return;
    const prevKfs = selectedItem.keyframes
      .filter(kf => kf.time < currentTime - 0.05)
      .sort((a, b) => b.time - a.time);
    if (prevKfs.length > 0) {
      setCurrentTime(prevKfs[0].time);
      videoAudio.playSfx('whoosh');
    }
  };

  const handleNextKeyframe = () => {
    if (!selectedItem || !selectedItem.keyframes?.length) return;
    const nextKfs = selectedItem.keyframes
      .filter(kf => kf.time > currentTime + 0.05)
      .sort((a, b) => a.time - b.time);
    if (nextKfs.length > 0) {
      setCurrentTime(nextKfs[0].time);
      videoAudio.playSfx('whoosh');
    }
  };

  const handleDeleteKeyframe = (kfId) => {
    if (!selectedItem) return;
    const updatedKfs = (selectedItem.keyframes || []).filter(kf => kf.id !== kfId);
    updateActiveItem({ keyframes: updatedKfs });
  };

  const handleApplyKeyframePreset = (presetType) => {
    if (!selectedItem) return;
    const curX = selectedItem.x ?? 50;
    const curY = selectedItem.y ?? 50;
    const curScale = selectedItem.scale ?? 1;

    let newKfs = [];
    if (presetType === 'glide_right') {
      newKfs = [
        { id: `kf_1_${Date.now()}`, time: 0.5, x: 15, y: curY, scale: curScale, rotation: 0, opacity: 0 },
        { id: `kf_2_${Date.now()}`, time: 2.5, x: curX, y: curY, scale: curScale, rotation: 0, opacity: 1 }
      ];
    } else if (presetType === 'zoom_pop') {
      newKfs = [
        { id: `kf_1_${Date.now()}`, time: 0.5, x: curX, y: curY, scale: 0.2, rotation: 0, opacity: 0 },
        { id: `kf_2_${Date.now()}`, time: 1.8, x: curX, y: curY, scale: curScale * 1.25, rotation: 5, opacity: 1 },
        { id: `kf_3_${Date.now()}`, time: 2.2, x: curX, y: curY, scale: curScale, rotation: 0, opacity: 1 }
      ];
    } else if (presetType === 'spin_drop') {
      newKfs = [
        { id: `kf_1_${Date.now()}`, time: 0.5, x: curX, y: 10, scale: curScale * 0.5, rotation: -180, opacity: 0 },
        { id: `kf_2_${Date.now()}`, time: 2.0, x: curX, y: curY, scale: curScale, rotation: 0, opacity: 1 }
      ];
    } else if (presetType === 'path_drift') {
      newKfs = [
        { id: `kf_1_${Date.now()}`, time: 0.5, x: curX - 25, y: curY - 15, scale: curScale, rotation: -8, opacity: 1 },
        { id: `kf_2_${Date.now()}`, time: 3.0, x: curX, y: curY, scale: curScale * 1.1, rotation: 0, opacity: 1 },
        { id: `kf_3_${Date.now()}`, time: 5.5, x: curX + 25, y: curY + 15, scale: curScale, rotation: 8, opacity: 1 }
      ];
    }

    updateActiveItem({ keyframes: newKfs });
    videoAudio.playSfx('pop');
    setExportNotice(`Applied keyframe preset!`);
    setTimeout(() => setExportNotice(''), 2500);
  };



  // Video Export Handler (client-side MediaRecorder)
  const handleStartVideoExport = async () => {
    try {
      setIsVideoExporting(true);
      setRenderProgress({ percent: 0, frame: 0, totalFrames: 100, sceneIndex: 1, totalScenes: scenes.length });
      await renderAndExportVideo({
        scenes,
        preset: currentPreset,
        fps: 30,
        onProgress: (p) => setRenderProgress(p),
        resolvedSvgMap
      });
      setIsVideoExporting(false);
      setRenderProgress(null);
      setExportNotice('Video exported & downloaded successfully!');
      setTimeout(() => setExportNotice(''), 4000);
      videoAudio.playSfx('ding');
    } catch (err) {
      console.error('Video export error', err);
      setIsVideoExporting(false);
      setRenderProgress(null);
      setExportNotice('Failed to export video: ' + (err.message || 'unknown error'));
      setTimeout(() => setExportNotice(''), 4000);
    }
  };

  // Viewport Splitter Drag Handler (Diffusion Studio style)
  const handleSplitterPointerDown = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const startY = e.clientY;
    const startH = timelineMinimized ? 38 : timelineHeight;
    setIsResizingTimeline(true);

    const onPointerMove = (ev) => {
      const delta = startY - ev.clientY;
      const newHeight = Math.max(38, Math.min(window.innerHeight * 0.75, startH + delta));
      if (newHeight <= 45) {
        setTimelineMinimized(true);
      } else {
        setTimelineMinimized(false);
        setTimelineHeight(newHeight);
      }
    };

    const onPointerUp = () => {
      setIsResizingTimeline(false);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
    };

    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
  };

  // Ruler Scrubbing
  const handleRulerPointerDown = (e) => {
    if (!rulerTrackRef.current) return;
    const rect = rulerTrackRef.current.getBoundingClientRect();
    const updateTime = (clientX) => {
      const pos = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
      const newTime = Number((pos * totalVideoDuration).toFixed(2));
      setCurrentTime(newTime);
      if (timelineMode === 'storyboard' && scenes.length > 1) {
        const match = sceneOffsets.find(so => newTime >= so.start && newTime < so.end);
        if (match) setActiveSceneIndex(match.index);
      }
    };
    updateTime(e.clientX);
    setIsScrubbing(true);

    const onMove = (ev) => updateTime(ev.clientX);
    const onUp = () => {
      setIsScrubbing(false);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  const handleToggleItemHidden = (id) => {
    setCanvasItems(prev => {
      const updated = prev.map(it => it.id === id ? { ...it, hidden: !it.hidden } : it);
      pushHistory(updated);
      return updated;
    });
  };

  const handleToggleItemLocked = (id) => {
    setCanvasItems(prev => {
      const updated = prev.map(it => it.id === id ? { ...it, locked: !it.locked } : it);
      pushHistory(updated);
      return updated;
    });
  };

  // Split Clip at Playhead
  const handleSplitClipAtPlayhead = () => {
    if (!selectedItem) return;
    const item = selectedItem;
    const start = item.startTime || 0;
    const dur = item.duration || totalDuration;
    if (currentTime <= start || currentTime >= start + dur) return;

    const firstDur = Number((currentTime - start).toFixed(2));
    const secondDur = Number((dur - firstDur).toFixed(2));

    const newItem = {
      ...item,
      id: `${item.type}_${Date.now()}`,
      startTime: currentTime,
      duration: secondDur,
      title: `${item.title || item.name || item.type} (Split)`
    };

    setCanvasItems(prev => {
      const updated = prev.map(it => it.id === item.id ? { ...it, duration: firstDur } : it).concat(newItem);
      pushHistory(updated);
      return updated;
    });
    setSelectedItemId(newItem.id);
  };


  // Clip Drag Timing
  const handleClipDragStart = (e, item) => {
    e.stopPropagation();
    const startX = e.clientX;
    const initialStart = item.startTime || 0;
    const trackWidth = rulerTrackRef.current ? rulerTrackRef.current.clientWidth : 600;

    const onMove = (ev) => {
      const dx = ev.clientX - startX;
      const dt = (dx / trackWidth) * totalDuration;
      const newStart = Math.max(0, Math.min(totalDuration - (item.duration || 1), initialStart + dt));
      setCanvasItems(items => items.map(it => it.id === item.id ? { ...it, startTime: Number(newStart.toFixed(2)) } : it));
    };
    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      setCanvasItems(latest => {
        pushHistory(latest);
        return latest;
      });
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  // Canvas Zoom & Pan
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });

  // Active Sidebar Tab: 'stickman', 'icons', 'text', 'shapes', 'shaders', 'draw', 'templates', 'canvas'
  const [activeSidebarTab, setActiveSidebarTab] = useState('stickman');
  const [stickmanSearch, setStickmanSearch] = useState('');
  const [iconsSearch, setIconsSearch] = useState('');
  const [shaderSearch, setShaderSearch] = useState('');

  // Freehand Drawing Tool State
  const [isDrawing, setIsDrawing] = useState(false);
  const [drawTool, setDrawTool] = useState('brush'); // 'brush', 'eraser'
  const [drawColor, setDrawColor] = useState('#38bdf8');
  const [drawSize, setDrawSize] = useState(6);
  const [currentDrawPoints, setCurrentDrawPoints] = useState([]);

  // Cache for raw SVGs so switching shaders doesn't destroy original geometry
  const itemOriginalSvgsRef = useRef({});

  // Export State
  const [isExporting, setIsExporting] = useState(false);
  const [exportNotice, setExportNotice] = useState('');
  const [copiedSuccess, setCopiedSuccess] = useState(false);

  // Canvas Pan / Dragging state
  const svgCanvasRef = useRef(null);
  const canvasViewportRef = useRef(null);
  const isDraggingItemRef = useRef(false);
  const dragStartPosRef = useRef({ x: 0, y: 0, itemX: 0, itemY: 0 });

  // ---------------------------------------------------------------------------
  // Viewport Size & Precision Frame Aspect Ratio Engine
  // Automatically fits all aspect ratios (16:9, 1:1, 9:16, 3:1, 4:5, custom)
  // without stretching, clipping, or distortion
  // ---------------------------------------------------------------------------
  const [viewportSize, setViewportSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    if (!canvasViewportRef.current) return;
    const updateSize = () => {
      if (canvasViewportRef.current) {
        const rect = canvasViewportRef.current.getBoundingClientRect();
        setViewportSize({ width: rect.width, height: rect.height });
      }
    };
    updateSize();
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        if (entry.contentRect) {
          setViewportSize({
            width: entry.contentRect.width,
            height: entry.contentRect.height
          });
        }
      }
    });
    observer.observe(canvasViewportRef.current);
    window.addEventListener('resize', updateSize);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updateSize);
    };
  }, []);

  // Compute exact pixel dimensions maintaining mathematically exact aspect ratio
  const stageDimensions = useMemo(() => {
    const pW = currentPreset?.width || 1280;
    const pH = currentPreset?.height || 720;
    const targetRatio = pW / pH;

    // Available viewport bounds with clean breathing room around docks
    const availW = Math.max(260, (viewportSize.width || 900) - 48);
    const availH = Math.max(180, (viewportSize.height || 540) - 80);

    let width = availW;
    let height = width / targetRatio;
    if (height > availH) {
      height = availH;
      width = height * targetRatio;
    }
    return {
      width: Math.round(width),
      height: Math.round(height),
      targetRatio
    };
  }, [viewportSize.width, viewportSize.height, currentPreset?.width, currentPreset?.height]);

  // 3D Mockup Interactive Drag / Tilt
  const isMockupDraggingRef = useRef(false);
  const mockupDragStartRef = useRef({ x: 0, y: 0, tiltX: 0, tiltY: 0 });

  const handleMockupPointerDown = (e) => {
    if (e.target.closest('button') || e.target.closest('.interactive-item')) return;
    isMockupDraggingRef.current = true;
    mockupDragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      tiltX: mockupTiltX,
      tiltY: mockupTiltY
    };
  };

  const handleMockupPointerMove = (e) => {
    if (!isMockupDraggingRef.current) return;
    const dx = e.clientX - mockupDragStartRef.current.x;
    const dy = e.clientY - mockupDragStartRef.current.y;
    const nextTiltY = Math.max(-45, Math.min(45, Math.round(mockupDragStartRef.current.tiltY + dx * 0.25)));
    const nextTiltX = Math.max(-45, Math.min(45, Math.round(mockupDragStartRef.current.tiltX - dy * 0.25)));
    setMockupTiltY(nextTiltY);
    setMockupTiltX(nextTiltX);
  };

  const handleMockupPointerUp = () => {
    isMockupDraggingRef.current = false;
  };

  // Filter stickmen specifically from elements
  const stickmenList = useMemo(() => {
    return elements.filter(el => {
      const isStick = el.category === 'Stickman' || el.pack === 'Stickman' || (el.tags && el.tags.toLowerCase().includes('stickman'));
      if (!isStick) return false;
      if (!stickmanSearch.trim()) return true;
      const q = stickmanSearch.toLowerCase().trim();
      return (el.title && el.title.toLowerCase().includes(q)) ||
             (el.tags && el.tags.toLowerCase().includes(q));
    });
  }, [elements, stickmanSearch]);

  // Filter general icons / elements
  const generalIconsList = useMemo(() => {
    const q = iconsSearch.toLowerCase().trim();
    if (!q) return elements.slice(0, 60);
    return elements.filter(el => {
      return (el.title && el.title.toLowerCase().includes(q)) ||
             (el.category && el.category.toLowerCase().includes(q)) ||
             (el.tags && el.tags.toLowerCase().includes(q));
    }).slice(0, 80);
  }, [elements, iconsSearch]);

  // Filter 29 Shaders
  const filteredShaders = useMemo(() => {
    const q = shaderSearch.toLowerCase().trim();
    if (!q) return STYLE_RENDER_MODES;
    return STYLE_RENDER_MODES.filter(s =>
      s.name.toLowerCase().includes(q) ||
      s.category.toLowerCase().includes(q) ||
      (s.desc && s.desc.toLowerCase().includes(q))
    );
  }, [shaderSearch]);

  // Resolve SVG code for icon elements
  const resolvedSvgMap = useMemo(() => {
    const map = new Map();
    elements.forEach(el => {
      map.set(el.id, el.svgCode || el.originalSvgCode || '');
    });
    return map;
  }, [elements]);

  // Calculate accurate bounds for selection ring and handles
  const getItemBounds = useCallback((item) => {
    if (!item) return { halfW: 50, halfH: 50 };
    if (item.type === 'text') {
      const textLen = (item.text || '').length;
      const fontSize = item.fontSize || 50;
      const estimatedW = Math.max(70, textLen * fontSize * 0.58 + (item.bgPill ? 36 : 16));
      const estimatedH = fontSize * 1.25 + (item.bgPill ? 24 : 10);
      return {
        halfW: estimatedW / 2,
        halfH: estimatedH / 2
      };
    }
    if (item.type === 'shape') {
      return { halfW: 50, halfH: 50 };
    }
    if (item.type === 'drawing') {
      return { halfW: 60, halfH: 40 };
    }
    if (item.type === 'icon') {
      const rawSvg = item.svgCode || resolvedSvgMap.get(item.targetId) || '';
      let vw = 100, vh = 100;
      const vbMatch = rawSvg.match(/viewBox=["']([^"']+)["']/i);
      if (vbMatch) {
        const parts = vbMatch[1].split(/\s+/).map(Number);
        if (parts[2]) vw = parts[2];
        if (parts[3]) vh = parts[3];
      }
      return {
        halfW: vw / 2,
        halfH: vh / 2
      };
    }
    return { halfW: 50, halfH: 50 };
  }, [resolvedSvgMap]);

  // Duplicate active item
  const handleDuplicateItem = () => {
    if (!selectedItem) return;
    const newItem = {
      ...selectedItem,
      id: `item_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
      x: Math.min(90, selectedItem.x + 5),
      y: Math.min(90, selectedItem.y + 5)
    };
    setCanvasItems(prev => {
      const next = [...prev, newItem];
      pushHistory(next);
      return next;
    });
    setSelectedItemId(newItem.id);
  };


  // Delete active item
  const handleDeleteItem = (idToDelete = selectedItemId) => {
    if (!idToDelete) return;
    setCanvasItems(prev => {
      const next = prev.filter(it => it.id !== idToDelete);
      pushHistory(next);
      return next;
    });
    if (selectedItemId === idToDelete) {
      setSelectedItemId(null);
    }
  };

  // Bring to front
  const handleBringToFront = () => {
    if (!selectedItemId) return;
    setCanvasItems(prev => {
      const item = prev.find(it => it.id === selectedItemId);
      if (!item) return prev;
      const next = [...prev.filter(it => it.id !== selectedItemId), item];
      pushHistory(next);
      return next;
    });
  };

  // Send to back
  const handleSendToBack = () => {
    if (!selectedItemId) return;
    setCanvasItems(prev => {
      const item = prev.find(it => it.id === selectedItemId);
      if (!item) return prev;
      const next = [item, ...prev.filter(it => it.id !== selectedItemId)];
      pushHistory(next);
      return next;
    });
  };

  // Align to Canvas Centers / Edges
  const handleAlign = (type) => {
    if (!selectedItem) return;
    if (type === 'center-h') updateActiveItem({ x: 50 });
    if (type === 'center-v') updateActiveItem({ y: 50 });
    if (type === 'left') updateActiveItem({ x: 20 });
    if (type === 'right') updateActiveItem({ x: 80 });
    if (type === 'top') updateActiveItem({ y: 20 });
    if (type === 'bottom') updateActiveItem({ y: 80 });
  };

  // Apply Quick Swatch to active item
  const handleApplyColorSwatch = (colorHex) => {
    if (!selectedItem) {
      if (activeSidebarTab === 'draw') {
        setDrawColor(colorHex);
      }
      return;
    }
    if (selectedItem.type === 'text') {
      updateActiveItem({ textColor: colorHex });
    } else if (selectedItem.type === 'shape') {
      updateActiveItem({ fillColor: colorHex });
    } else if (selectedItem.type === 'icon') {
      updateActiveItem({ customColor: colorHex, colorMode: 'custom' });
    } else if (selectedItem.type === 'drawing') {
      updateActiveItem({ strokeColor: colorHex });
    }
  };

  // Apply one of the 29 Shaders/Material Styles
  const handleApplyShader = (styleId) => {
    if (selectedItem) {
      if (selectedItem.type === 'icon') {
        const raw = itemOriginalSvgsRef.current[selectedItem.id] || selectedItem.svgCode || resolvedSvgMap.get(selectedItem.targetId) || '';
        if (!itemOriginalSvgsRef.current[selectedItem.id]) {
          itemOriginalSvgsRef.current[selectedItem.id] = raw;
        }
        const styledSvg = styleId === 'original' ? raw : transformSvgStyle(raw, styleId);
        updateActiveItem({ svgCode: styledSvg, activeShader: styleId });
      } else {
        const mode = STYLE_RENDER_MODES.find(m => m.id === styleId);
        if (mode && mode.adjustments) {
          updateActiveItem({
            activeShader: styleId,
            glowBlur: mode.adjustments.shadowBlur || 16,
            glowColor: mode.adjustments.shadowColor || '#38bdf8'
          });
        }
      }
      setExportNotice(`Applied ${styleId.replace(/_/g, ' ')} shader!`);
      setTimeout(() => setExportNotice(''), 2000);
    } else {
      // Global apply to all icons on the canvas
      setCanvasItems(prev => {
        const next = prev.map(it => {
          if (it.type === 'icon') {
            const raw = itemOriginalSvgsRef.current[it.id] || it.svgCode || resolvedSvgMap.get(it.targetId) || '';
            if (!itemOriginalSvgsRef.current[it.id]) {
              itemOriginalSvgsRef.current[it.id] = raw;
            }
            const styledSvg = styleId === 'original' ? raw : transformSvgStyle(raw, styleId);
            return { ...it, svgCode: styledSvg, activeShader: styleId };
          }
          return it;
        });
        pushHistory(next);
        return next;
      });
      setExportNotice(`Applied ${styleId.replace(/_/g, ' ')} across graphic!`);
      setTimeout(() => setExportNotice(''), 2000);
    }
  };

  // Add a Stickman or Icon to the canvas
  const handleAddIconToCanvas = (asset, dropPos = null) => {
    const rawSvg = asset.svgCode || asset.originalSvgCode || '';
    const newId = `icon_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`;
    itemOriginalSvgsRef.current[newId] = rawSvg;

    const newItem = {
      id: newId,
      type: 'icon',
      targetId: asset.id,
      title: asset.title,
      svgCode: rawSvg,
      x: dropPos ? dropPos.x : 50,
      y: dropPos ? dropPos.y : 50,
      scale: 1.8,
      rotation: 0,
      rotateX: 0,
      rotateY: 0,
      z: 0,
      flipH: false,
      flipV: false,
      opacity: 1,
      colorMode: 'white-sticker',
      customColor: '#ffffff',
      stickerBorder: true,
      stickerBorderWidth: 4,
      stickerBorderColor: '#ffffff',
      shadowColor: 'rgba(0,0,0,0.6)',
      shadowBlur: 16,
      shadowOffsetY: 6
    };
    setCanvasItems(prev => {
      const next = [...prev, newItem];
      pushHistory(next);
      return next;
    });
    setSelectedItemId(newItem.id);
  };


  // Add Text to canvas
  const handleAddTextToCanvas = (preset = null, dropPos = null) => {
    const p = preset || TEXT_PRESETS[0];
    const newItem = {
      id: `text_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
      type: 'text',
      text: preset ? preset.name : 'YOUR VIRAL HOOK',
      fontFamily: p.font || 'Bangers',
      fontSize: p.fontSize || 54,
      x: dropPos ? dropPos.x : 50,
      y: dropPos ? dropPos.y : 50,
      scale: 1,
      rotation: 0,
      rotateX: 0,
      rotateY: 0,
      z: 0,
      textColor: p.fill || '#facc15',
      strokeColor: p.stroke || '#000000',
      strokeWidth: p.strokeWidth || 3,
      isBold: p.isBold !== undefined ? p.isBold : true,
      isItalic: false,
      isUppercase: true,
      letterSpacing: p.letterSpacing || 2,
      shadowColor: p.glowColor || 'rgba(0,0,0,0.6)',
      shadowBlur: p.filterMode === 'glow' ? 24 : 12,
      shadowOffsetY: 4,
      bgPill: false,
      bgPillColor: '#dc2626'
    };
    setCanvasItems(prev => {
      const next = [...prev, newItem];
      pushHistory(next);
      return next;
    });
    setSelectedItemId(newItem.id);
  };


  // Add Shape to canvas
  const handleAddShapeToCanvas = (shape, dropPos = null) => {
    const newItem = {
      id: `shape_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
      type: 'shape',
      shapeId: shape.id,
      name: shape.name,
      pathD: shape.d,
      x: dropPos ? dropPos.x : 50,
      y: dropPos ? dropPos.y : 50,
      scale: 1.4,
      rotation: 0,
      rotateX: 0,
      rotateY: 0,
      z: 0,
      fillColor: '#facc15',
      shapeStrokeColor: '#000000',
      shapeStrokeWidth: 2,
      opacity: 1,
      shadowColor: 'rgba(0,0,0,0.4)',
      shadowBlur: 14,
      shadowOffsetY: 4
    };
    setCanvasItems(prev => {
      const next = [...prev, newItem];
      pushHistory(next);
      return next;
    });
    setSelectedItemId(newItem.id);
  };


  // Apply a Template
  const handleApplyTemplate = (tmpl) => {
    setSelectedPresetId(tmpl.presetId);
    setBgType(tmpl.bgType);
    if (tmpl.bgGradient) setBgGradient(tmpl.bgGradient);
    if (tmpl.bgColor) setBgColor(tmpl.bgColor);
    setAmbientSpotlight(Boolean(tmpl.ambientSpotlight));
    if (tmpl.spotlightColor) setSpotlightColor(tmpl.spotlightColor);
    const newItems = tmpl.items.map(it => ({ ...it, id: `${it.id}_${Date.now()}` }));
    setCanvasItems(newItems);
    pushHistory(newItems);
    setSelectedItemId(newItems[0]?.id || null);
  };

  // Pointer drag on canvas items
  const handlePointerDownItem = (e, item) => {
    if (activeSidebarTab === 'draw') return;
    e.stopPropagation();
    setSelectedItemId(item.id);
    if (item.locked) return;

    isDraggingItemRef.current = true;
    dragStartPosRef.current = {
      clientX: e.clientX,
      clientY: e.clientY,
      itemX: item.x,
      itemY: item.y
    };

    let rafId = null;
    let latestX = item.x;
    let latestY = item.y;

    const handlePointerMove = (moveEvent) => {
      if (!isDraggingItemRef.current) return;
      const svgRect = svgCanvasRef.current?.getBoundingClientRect();
      if (!svgRect) return;

      const deltaXPixels = moveEvent.clientX - dragStartPosRef.current.clientX;
      const deltaYPixels = moveEvent.clientY - dragStartPosRef.current.clientY;

      const deltaXPercent = (deltaXPixels / svgRect.width) * 100;
      const deltaYPercent = (deltaYPixels / svgRect.height) * 100;

      latestX = Math.max(-40, Math.min(140, dragStartPosRef.current.itemX + deltaXPercent));
      latestY = Math.max(-40, Math.min(140, dragStartPosRef.current.itemY + deltaYPercent));

      if (!rafId) {
        rafId = requestAnimationFrame(() => {
          rafId = null;
          setCanvasItems(prev => prev.map(it => {
            if (it.id === item.id) {
              return { ...it, x: Math.round(latestX * 10) / 10, y: Math.round(latestY * 10) / 10 };
            }
            return it;
          }));
        });
      }
    };

    const handlePointerUp = () => {
      isDraggingItemRef.current = false;
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      setCanvasItems(latest => {
        pushHistory(latest);
        return latest;
      });
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
  };

  // Interactive Scale via Corner Handles
  const handleScaleHandlePointerDown = (e, item) => {
    e.stopPropagation();
    e.preventDefault();
    const svgRect = svgCanvasRef.current?.getBoundingClientRect();
    if (!svgRect) return;

    const startClientX = e.clientX;
    const startClientY = e.clientY;
    const startScale = item.scale || 1;

    const itemCenterScreenX = svgRect.left + (item.x / 100) * svgRect.width;
    const itemCenterScreenY = svgRect.top + (item.y / 100) * svgRect.height;
    const startDist = Math.hypot(startClientX - itemCenterScreenX, startClientY - itemCenterScreenY) || 1;

    let rafId = null;
    let targetScale = startScale;

    const handleMove = (moveEvt) => {
      const curDist = Math.hypot(moveEvt.clientX - itemCenterScreenX, moveEvt.clientY - itemCenterScreenY);
      const ratio = curDist / startDist;
      targetScale = Math.max(0.2, Math.min(6.0, Number((startScale * ratio).toFixed(2))));

      if (!rafId) {
        rafId = requestAnimationFrame(() => {
          rafId = null;
          setCanvasItems(prev => prev.map(it => it.id === item.id ? { ...it, scale: targetScale } : it));
        });
      }
    };

    const handleUp = () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerup', handleUp);
      setCanvasItems(latest => {
        pushHistory(latest);
        return latest;
      });
    };

    window.addEventListener('pointermove', handleMove);
    window.addEventListener('pointerup', handleUp);
  };

  // Interactive Rotate via Top Rotate Handle
  const handleRotateHandlePointerDown = (e, item) => {
    e.stopPropagation();
    e.preventDefault();
    const svgRect = svgCanvasRef.current?.getBoundingClientRect();
    if (!svgRect) return;

    const itemCenterScreenX = svgRect.left + (item.x / 100) * svgRect.width;
    const itemCenterScreenY = svgRect.top + (item.y / 100) * svgRect.height;

    let rafId = null;
    let targetDeg = item.rotation || 0;

    const handleMove = (moveEvt) => {
      const dx = moveEvt.clientX - itemCenterScreenX;
      const dy = moveEvt.clientY - itemCenterScreenY;
      let deg = Math.round((Math.atan2(dy, dx) * 180) / Math.PI + 90);
      if (deg > 180) deg -= 360;
      if (deg < -180) deg += 360;
      if (moveEvt.shiftKey) {
        deg = Math.round(deg / 15) * 15;
      }
      targetDeg = deg;

      if (!rafId) {
        rafId = requestAnimationFrame(() => {
          rafId = null;
          setCanvasItems(prev => prev.map(it => it.id === item.id ? { ...it, rotation: targetDeg } : it));
        });
      }
    };

    const handleUp = () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerup', handleUp);
      setCanvasItems(latest => {
        pushHistory(latest);
        return latest;
      });
    };

    window.addEventListener('pointermove', handleMove);
    window.addEventListener('pointerup', handleUp);
  };

  // Live Freehand Drawing Handlers
  const handleDrawPointerDown = (e) => {
    if (activeSidebarTab !== 'draw') return;
    const svgRect = svgCanvasRef.current?.getBoundingClientRect();
    if (!svgRect) return;

    const x = ((e.clientX - svgRect.left) / svgRect.width) * currentPreset.width;
    const y = ((e.clientY - svgRect.top) / svgRect.height) * currentPreset.height;

    setIsDrawing(true);
    setCurrentDrawPoints([[x, y]]);
  };

  const handleDrawPointerMove = (e) => {
    if (!isDrawing || activeSidebarTab !== 'draw') return;
    const svgRect = svgCanvasRef.current?.getBoundingClientRect();
    if (!svgRect) return;

    const x = ((e.clientX - svgRect.left) / svgRect.width) * currentPreset.width;
    const y = ((e.clientY - svgRect.top) / svgRect.height) * currentPreset.height;

    setCurrentDrawPoints(prev => [...prev, [x, y]]);
  };

  const handleDrawPointerUp = () => {
    if (!isDrawing || activeSidebarTab !== 'draw') return;
    setIsDrawing(false);

    if (currentDrawPoints.length > 1) {
      let d = `M ${currentDrawPoints[0][0].toFixed(1)} ${currentDrawPoints[0][1].toFixed(1)}`;
      for (let i = 1; i < currentDrawPoints.length; i++) {
        const pt = currentDrawPoints[i];
        d += ` L ${pt[0].toFixed(1)} ${pt[1].toFixed(1)}`;
      }

      const newItem = {
        id: `draw_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
        type: 'drawing',
        title: drawTool === 'eraser' ? 'Eraser Mark' : 'Brush Stroke',
        pathD: d,
        strokeColor: drawTool === 'eraser' ? '#0b0f19' : drawColor,
        strokeWidth: drawSize,
        x: 0,
        y: 0,
        scale: 1,
        rotation: 0,
        opacity: 1
      };

      setCanvasItems(prev => {
        const next = [...prev, newItem];
        pushHistory(next);
        return next;
      });
      setSelectedItemId(newItem.id);
    }
    setCurrentDrawPoints([]);
  };

  // Drag and Drop from Left Sidebar onto Canvas
  const handleCanvasDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'copy';
  };

  const handleCanvasDrop = (e) => {
    e.preventDefault();
    const raw = e.dataTransfer.getData('application/json') || e.dataTransfer.getData('text/plain');
    if (!raw) return;

    try {
      const data = JSON.parse(raw);
      const svgRect = svgCanvasRef.current?.getBoundingClientRect();
      if (!svgRect) return;

      const dropX = Math.round(Math.max(5, Math.min(95, ((e.clientX - svgRect.left) / svgRect.width) * 100)));
      const dropY = Math.round(Math.max(5, Math.min(95, ((e.clientY - svgRect.top) / svgRect.height) * 100)));

      if (data.type === 'stickman' || data.type === 'icon') {
        const asset = elements.find(el => el.id === data.id);
        if (asset) handleAddIconToCanvas(asset, { x: dropX, y: dropY });
      } else if (data.type === 'shape') {
        const sh = SHAPES_PRESETS.find(s => s.id === data.id);
        if (sh) handleAddShapeToCanvas(sh, { x: dropX, y: dropY });
      } else if (data.type === 'text') {
        const preset = TEXT_PRESETS.find(t => t.id === data.id);
        handleAddTextToCanvas(preset, { x: dropX, y: dropY });
      }
    } catch (_) {}
  };

  // Keyboard shortcut listener
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (['INPUT', 'TEXTAREA'].includes(e.target.tagName)) return;
      if (e.key === 'Delete' || e.key === 'Backspace') {
        if (selectedItemId) {
          e.preventDefault();
          handleDeleteItem();
        }
      } else if (e.key === 'Escape') {
        setSelectedItemId(null);
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
        e.preventDefault();
        if (e.shiftKey) {
          handleRedo();
        } else {
          handleUndo();
        }
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'y') {
        e.preventDefault();
        handleRedo();
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'd') {
        e.preventDefault();
        handleDuplicateItem();
      } else if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
        if (!selectedItem || selectedItem.locked) return;
        e.preventDefault();
        const step = e.shiftKey ? 2 : 0.5;
        let dx = 0;
        let dy = 0;
        if (e.key === 'ArrowUp') dy = -step;
        if (e.key === 'ArrowDown') dy = step;
        if (e.key === 'ArrowLeft') dx = -step;
        if (e.key === 'ArrowRight') dx = step;
        updateActiveItem({
          x: Math.max(-30, Math.min(130, Number((selectedItem.x + dx).toFixed(1)))),
          y: Math.max(-30, Math.min(130, Number((selectedItem.y + dy).toFixed(1))))
        });
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedItemId, selectedItem, handleUndo, handleRedo]);

  // Generate SVG Code representing the full composite canvas
  const generateCompositeSvgCode = useCallback(() => {
    const w = currentPreset.width;
    const h = currentPreset.height;

    let bgMarkup = '';
    let defsMarkup = '';

    if (bgType === 'gradient') {
      const gradId = 'canvas_bg_grad';
      defsMarkup += `
        <linearGradient id="${gradId}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${bgGradient.from}" />
          <stop offset="100%" stop-color="${bgGradient.to}" />
        </linearGradient>
      `;
      bgMarkup = `<rect width="${w}" height="${h}" fill="url(#${gradId})" />`;
    } else if (bgType === 'solid') {
      bgMarkup = `<rect width="${w}" height="${h}" fill="${bgColor}" />`;
    }

    if (ambientSpotlight && bgType !== 'transparent') {
      const spotId = 'canvas_spotlight_radial';
      defsMarkup += `
        <radialGradient id="${spotId}" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="${spotlightColor}" stop-opacity="0.45" />
          <stop offset="100%" stop-color="${spotlightColor}" stop-opacity="0" />
        </radialGradient>
      `;
      bgMarkup += `<circle cx="${w / 2}" cy="${h / 2}" r="${Math.max(w, h) * 0.45}" fill="url(#${spotId})" />`;
    }

    const itemsMarkup = canvasItems.map((item) => {
      if (item.hidden) return '';
      const cx = (item.x / 100) * w;
      const cy = (item.y / 100) * h;
      const scale = item.scale || 1;
      const rot = item.rotation || 0;
      const flipX = item.flipH ? -1 : 1;
      const flipY = item.flipV ? -1 : 1;
      const opacity = item.opacity !== undefined ? item.opacity : 1;

      const has3D = (item.rotateX && item.rotateX !== 0) || (item.rotateY && item.rotateY !== 0) || (item.z && item.z !== 0);
      const z = item.z || 0;
      const rx = item.rotateX || 0;
      const ry = item.rotateY || 0;

      const transformStr = has3D
        ? `translate(${cx}, ${cy}) rotate(${rot}) scale(${scale * flipX}, ${scale * flipY})`
        : `translate(${cx}, ${cy}) rotate(${rot}) scale(${scale * flipX}, ${scale * flipY})`;

      const style3D = has3D
        ? `style="transform-box: fill-box; transform-origin: center; transform: perspective(800px) translate3d(${cx}px, ${cy}px, ${z}px) rotate(${rot}deg) rotateX(${rx}deg) rotateY(${ry}deg) scale(${scale * flipX}, ${scale * flipY});"`
        : '';

      const filterParts = [];
      if (item.glowBlur) filterParts.push(`drop-shadow(0 0 ${item.glowBlur}px ${item.glowColor || '#38bdf8'})`);
      if (item.filterBlur) filterParts.push(`blur(${item.filterBlur}px)`);
      if (item.brightness && item.brightness !== 100) filterParts.push(`brightness(${item.brightness}%)`);
      if (item.contrast && item.contrast !== 100) filterParts.push(`contrast(${item.contrast}%)`);
      if (item.saturation && item.saturation !== 100) filterParts.push(`saturate(${item.saturation}%)`);
      if (item.hueRotate) filterParts.push(`hue-rotate(${item.hueRotate}deg)`);

      const customFilterStyle = filterParts.length > 0 ? `filter: ${filterParts.join(' ')};` : '';

      if (item.type === 'drawing') {
        return `
          <path
            d="${item.pathD}"
            fill="none"
            stroke="${item.strokeColor || '#38bdf8'}"
            stroke-width="${item.strokeWidth || 6}"
            stroke-linecap="round"
            stroke-linejoin="round"
            opacity="${opacity}"
            style="${customFilterStyle}"
          />
        `;
      }

      if (item.type === 'text') {
        const font = item.fontFamily || 'Bangers';
        const fontSize = item.fontSize || 50;
        const fill = item.textColor || '#facc15';
        const stroke = item.strokeColor || '#000000';
        const strokeW = item.strokeWidth || 0;
        const letterSpacing = item.letterSpacing || 0;

        let pillMarkup = '';
        if (item.bgPill) {
          const estimatedW = (item.text.length * fontSize * 0.6) + 30;
          const estimatedH = fontSize + 20;
          pillMarkup = `<rect x="${-estimatedW / 2}" y="${-estimatedH / 2}" width="${estimatedW}" height="${estimatedH}" rx="12" fill="${item.bgPillColor || '#dc2626'}" />`;
        }

        const dropShadow = item.shadowBlur
          ? `filter: drop-shadow(0px ${item.shadowOffsetY || 4}px ${item.shadowBlur}px ${item.shadowColor || 'rgba(0,0,0,0.5)'});`
          : '';

        return `
          <g transform="${transformStr}" opacity="${opacity}" ${style3D}>
            ${pillMarkup}
            <text
              x="0"
              y="${fontSize * 0.35}"
              text-anchor="middle"
              font-family="'${font}', sans-serif"
              font-size="${fontSize}"
              font-weight="${item.isBold ? 'bold' : 'normal'}"
              font-style="${item.isItalic ? 'italic' : 'normal'}"
              letter-spacing="${letterSpacing}px"
              fill="${fill}"
              ${strokeW > 0 ? `stroke="${stroke}" stroke-width="${strokeW}" stroke-linejoin="round" paint-order="stroke fill"` : ''}
              style="${dropShadow} ${customFilterStyle}"
            >
              ${item.text}
            </text>
          </g>
        `;
      }

      if (item.type === 'shape') {
        const fill = item.fillColor || '#facc15';
        const stroke = item.shapeStrokeColor || '#000000';
        const strokeW = item.shapeStrokeWidth || 0;
        const dropShadow = item.shadowBlur
          ? `filter: drop-shadow(0px ${item.shadowOffsetY || 4}px ${item.shadowBlur}px ${item.shadowColor || 'rgba(0,0,0,0.5)'});`
          : '';

        return `
          <g transform="${transformStr}" opacity="${opacity}" ${style3D}>
            <path
              d="${item.pathD}"
              transform="translate(-50, -50)"
              fill="${fill}"
              ${strokeW > 0 ? `stroke="${stroke}" stroke-width="${strokeW}" stroke-linejoin="round"` : ''}
              style="${dropShadow} ${customFilterStyle}"
            />
          </g>
        `;
      }

      if (item.type === 'icon') {
        const rawSvg = item.svgCode || resolvedSvgMap.get(item.targetId) || '';
        let viewBox = '0 0 100 100';
        const vbMatch = rawSvg.match(/viewBox=["']([^"']+)["']/i);
        if (vbMatch) viewBox = vbMatch[1];
        const parts = viewBox.split(/\s+/).map(Number);
        const iconW = parts[2] || 100;
        const iconH = parts[3] || 100;

        let innerContent = rawSvg.replace(/<svg[^>]*>/i, '').replace(/<\/svg>/i, '');

        let filterAttr = '';
        if (item.colorMode === 'white-sticker') {
          filterAttr = `style="filter: drop-shadow(0 0 ${item.stickerBorderWidth || 4}px ${item.stickerBorderColor || '#ffffff'}) drop-shadow(0px 8px 18px ${item.shadowColor || 'rgba(0,0,0,0.7)'}) ${customFilterStyle};"`;
        } else if (item.colorMode === 'custom') {
          innerContent = innerContent.replace(/fill="[^"]*"/gi, `fill="${item.customColor || '#ffffff'}"`);
          if (customFilterStyle) filterAttr = `style="${customFilterStyle}"`;
        } else if (customFilterStyle) {
          filterAttr = `style="${customFilterStyle}"`;
        }

        return `
          <g transform="${transformStr}" opacity="${opacity}" ${style3D} ${filterAttr}>
            <g transform="translate(${-iconW / 2}, ${-iconH / 2})">
              ${innerContent}
            </g>
          </g>
        `;
      }

      return '';
    }).join('\n');

    return `
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 ${w} ${h}"
        width="${w}"
        height="${h}"
        overflow="visible"
        style="overflow: visible;"
      >
        <defs>
          ${defsMarkup}
        </defs>
        ${bgMarkup}
        ${itemsMarkup}
      </svg>
    `.trim();
  }, [currentPreset, bgType, bgGradient, bgColor, ambientSpotlight, spotlightColor, canvasItems, resolvedSvgMap]);

  // Export to PNG (1x, 2x, 4x)
  const handleExportPng = async (scaleMultiplier = 2) => {
    setIsExporting(true);
    setExportNotice(`Rendering Ultra High-Res PNG @ ${scaleMultiplier}x...`);
    try {
      const svgCode = generateCompositeSvgCode();
      const blob = new Blob([svgCode], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(blob);

      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = currentPreset.width * scaleMultiplier;
        canvas.height = currentPreset.height * scaleMultiplier;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = 'high';
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

          canvas.toBlob((pngBlob) => {
            if (pngBlob) {
              const a = document.createElement('a');
              a.download = `Vectorderry-${currentPreset.id}-${Date.now()}.png`;
              a.href = URL.createObjectURL(pngBlob);
              a.click();
              setExportNotice('Downloaded high-resolution graphic PNG!');
              setTimeout(() => setExportNotice(''), 3000);
            }
            setIsExporting(false);
            URL.revokeObjectURL(url);
          }, 'image/png');
        }
      };
      img.onerror = () => {
        setIsExporting(false);
        setExportNotice('Export failed. Please try again.');
        setTimeout(() => setExportNotice(''), 3000);
      };
      img.src = url;
    } catch (err) {
      console.error(err);
      setIsExporting(false);
      setExportNotice('Export error');
    }
  };

  // Export as Vector SVG
  const handleExportSvg = () => {
    const svgCode = generateCompositeSvgCode();
    const blob = new Blob([svgCode], { type: 'image/svg+xml;charset=utf-8' });
    const a = document.createElement('a');
    a.download = `Vectorderry-${currentPreset.id}-${Date.now()}.svg`;
    a.href = URL.createObjectURL(blob);
    a.click();
    setExportNotice('Downloaded vector SVG code!');
    setTimeout(() => setExportNotice(''), 3000);
  };

  // Copy PNG to Clipboard
  const handleCopyPngClipboard = async () => {
    try {
      const svgCode = generateCompositeSvgCode();
      const blob = new Blob([svgCode], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(blob);

      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = currentPreset.width;
        canvas.height = currentPreset.height;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0);
          canvas.toBlob(async (pngBlob) => {
            if (pngBlob && navigator.clipboard && window.ClipboardItem) {
              await navigator.clipboard.write([
                new ClipboardItem({ 'image/png': pngBlob })
              ]);
              setCopiedSuccess(true);
              setTimeout(() => setCopiedSuccess(false), 2500);
            }
            URL.revokeObjectURL(url);
          }, 'image/png');
        }
      };
      img.src = url;
    } catch (e) {
      console.warn('Clipboard write error', e);
    }
  };

  return (
    <div className={`w-full min-h-screen flex flex-col ${appTheme === 'dark' ? 'bg-[#0a0c10] text-slate-100' : 'bg-slate-50 text-slate-900'}`}>

      {/* ============================================================== */}
      {/* PRO TOP NAVIGATION & WORKSPACE TOOLBAR */}
      {/* ============================================================== */}
      <header className={`h-14 border-b flex items-center justify-between px-3 sm:px-5 gap-3 flex-shrink-0 z-30 ${
        appTheme === 'dark' ? 'bg-[#101218] border-[#22242c]' : 'bg-white border-slate-200 shadow-sm'
      }`}>
        {/* Left: Back & Breadcrumb */}
        <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
          <button
            type="button"
            onClick={onBack}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer bg-slate-800/80 hover:bg-slate-700 text-slate-300 whitespace-nowrap flex-shrink-0"
            title="Return to Gallery"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Gallery</span>
          </button>

          <div className="h-5 w-[1px] bg-slate-800 hidden sm:block flex-shrink-0" />

          {/* Undo / Redo Buttons */}
          <div className="flex items-center gap-1 flex-shrink-0">
            <button
              onClick={handleUndo}
              disabled={historyIndex <= 0}
              className="p-1.5 rounded-lg border border-slate-800 bg-slate-900 hover:bg-slate-800 disabled:opacity-30 disabled:pointer-events-none text-slate-300 transition flex-shrink-0"
              title="Undo (Ctrl + Z)"
            >
              <Undo2 className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={handleRedo}
              disabled={historyIndex >= history.length - 1}
              className="p-1.5 rounded-lg border border-slate-800 bg-slate-900 hover:bg-slate-800 disabled:opacity-30 disabled:pointer-events-none text-slate-300 transition flex-shrink-0"
              title="Redo (Ctrl + Y)"
            >
              <Redo2 className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="h-5 w-[1px] bg-slate-800 hidden sm:block flex-shrink-0" />

          <div className="flex items-center gap-2 whitespace-nowrap flex-shrink-0">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse flex-shrink-0" />
            <span className="font-extrabold text-sm tracking-tight text-white flex items-center gap-1.5 whitespace-nowrap">
              <span>Graphic Maker</span>
              <span className="text-[10px] px-2 py-0.5 rounded-full font-mono bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-bold uppercase whitespace-nowrap">
                Pro Studio
              </span>
            </span>
          </div>
        </div>

        {/* Center: Canvas Aspect Preset Selector & Frame Sizing */}
        <div className="hidden md:flex items-center gap-1 p-1 rounded-xl bg-slate-900/90 border border-slate-800 flex-shrink-0 overflow-x-auto">
          {CANVAS_PRESETS.map(preset => (
            <button
              key={preset.id}
              onClick={() => {
                setSelectedPresetId(preset.id);
                if (preset.id === 'custom') {
                  setShowCustomFrameModal(true);
                }
              }}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap flex-shrink-0 ${
                selectedPresetId === preset.id
                  ? 'bg-cyan-500 text-slate-950 shadow-sm'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
              }`}
              title={preset.desc}
            >
              <span>{preset.icon}</span>
              <span className="whitespace-nowrap">{preset.shortName || preset.name}</span>
            </button>
          ))}

          <div className="w-[1px] h-4 bg-slate-800 mx-0.5 flex-shrink-0" />

          {/* Quick Custom W×H Dimensions Trigger Button */}
          <button
            type="button"
            onClick={() => setShowCustomFrameModal(prev => !prev)}
            className="px-2.5 py-1.5 rounded-lg text-slate-300 hover:text-cyan-300 hover:bg-slate-800/90 border border-slate-800 transition flex items-center gap-1.5 text-xs font-mono font-bold cursor-pointer whitespace-nowrap flex-shrink-0"
            title="Configure Exact Canvas Frame Resolution (Width × Height)"
          >
            <Settings2 className="w-3.5 h-3.5 text-cyan-400" />
            <span>{currentPreset.width} × {currentPreset.height}</span>
          </button>

          <div className="w-[1px] h-4 bg-slate-800 mx-0.5 flex-shrink-0" />

          {/* 3D Mockup Quick Toggle (Derry Shots Style) */}
          <button
            type="button"
            onClick={() => {
              setIsMockupMode(prev => !prev);
              if (!isMockupMode) {
                setActiveSidebarTab('mockup');
              }
              videoAudio.playSfx('ding');
            }}
            className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap flex-shrink-0 ${
              isMockupMode
                ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-md shadow-pink-500/25 ring-1 ring-pink-400'
                : 'text-slate-400 hover:text-pink-300 hover:bg-slate-800/60 border border-slate-800'
            }`}
            title="Toggle 3D Device Mockup (Phone, Browser, Laptop, Card)"
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span>3D Mockup</span>
            {isMockupMode && <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />}
          </button>
        </div>

        {/* Right: Actions & Vector Studio Bridge */}
        <div className="flex items-center gap-2 flex-shrink-0">
          {/* Bridge: Edit in Vector Studio Button */}
          <button
            type="button"
            onClick={() => {
              const code = generateCompositeSvgCode();
              onOpenStudio(code, `Graphic - ${currentPreset.name}`);
            }}
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer bg-gradient-to-r from-purple-900/70 via-indigo-900/70 to-slate-900 hover:from-purple-800 hover:to-indigo-800 border-purple-500/50 text-purple-200 shadow-md shadow-purple-950/50 active:scale-95 whitespace-nowrap flex-shrink-0"
            title="Open complete graphic inside Vector Studio (Colors, 3D Shaders, Shaders Animation)"
          >
            <Wand2 className="w-3.5 h-3.5 text-purple-400 animate-pulse flex-shrink-0" />
            <span className="whitespace-nowrap">Edit in Studio</span>
          </button>

          <button
            type="button"
            onClick={handleCopyPngClipboard}
            className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer bg-slate-800/80 hover:bg-slate-700 border-slate-700 text-slate-200 whitespace-nowrap flex-shrink-0"
            title="Copy image directly to clipboard"
          >
            {copiedSuccess ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span className="whitespace-nowrap">{copiedSuccess ? 'Copied!' : 'Copy'}</span>
          </button>

          <button
            type="button"
            onClick={handleExportSvg}
            className="hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer bg-slate-800/80 hover:bg-slate-700 border-slate-700 text-cyan-300 whitespace-nowrap flex-shrink-0"
            title="Download pure SVG vector code"
          >
            <span className="whitespace-nowrap">.SVG</span>
          </button>

          <button
            type="button"
            onClick={() => handleExportPng(2)}
            disabled={isExporting}
            className="px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-slate-700 transition cursor-pointer flex items-center gap-1.5 active:scale-95 whitespace-nowrap flex-shrink-0"
          >
            <Download className="w-3.5 h-3.5 flex-shrink-0" />
            <span className="whitespace-nowrap">Export PNG</span>
          </button>

          <button
            type="button"
            onClick={handleStartVideoExport}
            disabled={isVideoExporting}
            className="px-3.5 py-1.5 rounded-xl text-xs font-bold bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 hover:from-pink-400 hover:to-cyan-400 text-white shadow-lg shadow-purple-500/25 transition cursor-pointer flex items-center gap-1.5 active:scale-95 whitespace-nowrap flex-shrink-0"
            title="Export Canva-Style Multi-Scene Video (.webm)"
          >
            <Video className="w-4 h-4 flex-shrink-0" />
            <span className="whitespace-nowrap font-extrabold">{isVideoExporting ? `Rendering (${videoExportProgress}%)` : 'Export Video'}</span>
          </button>
        </div>
      </header>

      {/* Canva Video Export Progress Modal */}
      {isVideoExporting && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-in fade-in">
          <div className="w-full max-w-sm rounded-2xl bg-[#121318] border border-purple-500/50 p-6 shadow-2xl flex flex-col items-center text-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-purple-500/20 border border-purple-500/40 flex items-center justify-center text-purple-400 animate-pulse">
              <Film className="w-7 h-7" />
            </div>
            <div>
              <h3 className="font-extrabold text-base text-white">Rendering Canva Video...</h3>
              <p className="text-xs text-slate-400 mt-1">Multi-scene animation & synthesized BGM soundtrack</p>
            </div>
            <div className="w-full bg-slate-800 rounded-full h-3 overflow-hidden border border-slate-700/60 p-0.5">
              <div
                className="bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 h-full rounded-full transition-all duration-300 shadow-lg shadow-purple-500/50"
                style={{ width: `${Math.max(5, videoExportProgress)}%` }}
              />
            </div>
            <div className="flex items-center justify-between w-full text-[11px] font-mono text-slate-400">
              <span>Progress: {videoExportProgress}%</span>
              <span className="text-purple-300 font-bold">Total Scenes: {scenes.length}</span>
            </div>
            <p className="text-[10px] text-slate-500">Video will automatically download to your computer once finished.</p>
          </div>
        </div>
      )}

      {/* Notification Toast */}
      {exportNotice && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-full bg-slate-900 border border-cyan-500/50 shadow-2xl text-xs font-bold text-cyan-300 animate-in fade-in slide-in-from-top-2">
          {exportNotice}
        </div>
      )}

      {/* Custom Frame Resolution Dialog (Diffusion Studio style) */}
      {showCustomFrameModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-md p-4 animate-in fade-in">
          <div className="w-full max-w-sm rounded-2xl bg-[#121318] border border-cyan-500/40 p-5 shadow-2xl flex flex-col gap-4 text-xs">
            <div className="flex items-center justify-between pb-2 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Monitor className="w-4 h-4 text-cyan-400" />
                <span className="font-extrabold text-sm text-white">Custom Canvas Frame Size</span>
              </div>
              <button
                type="button"
                onClick={() => setShowCustomFrameModal(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[11px] font-bold text-slate-300 block mb-1">Width (px):</label>
                <input
                  type="number"
                  min="100"
                  max="7680"
                  value={customWidth}
                  onChange={(e) => setCustomWidth(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white font-mono text-xs focus:outline-none focus:border-cyan-400"
                />
              </div>
              <div>
                <label className="text-[11px] font-bold text-slate-300 block mb-1">Height (px):</label>
                <input
                  type="number"
                  min="100"
                  max="4320"
                  value={customHeight}
                  onChange={(e) => setCustomHeight(Number(e.target.value))}
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white font-mono text-xs focus:outline-none focus:border-cyan-400"
                />
              </div>
            </div>

            <div>
              <span className="text-[11px] font-bold text-slate-400 block mb-1.5">Quick Resolutions:</span>
              <div className="grid grid-cols-2 gap-1.5">
                {[
                  { label: '1920 × 1080 (FHD 16:9)', w: 1920, h: 1080 },
                  { label: '1280 × 720 (HD 16:9)', w: 1280, h: 720 },
                  { label: '1080 × 1080 (Square 1:1)', w: 1080, h: 1080 },
                  { label: '1080 × 1920 (Shorts 9:16)', w: 1080, h: 1920 },
                  { label: '1080 × 1350 (Portrait 4:5)', w: 1080, h: 1350 },
                  { label: '3840 × 2160 (4K UHD)', w: 3840, h: 2160 },
                ].map(r => (
                  <button
                    key={r.label}
                    type="button"
                    onClick={() => {
                      setCustomWidth(r.w);
                      setCustomHeight(r.h);
                      setSelectedPresetId('custom');
                    }}
                    className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-[11px] text-slate-300 hover:text-cyan-300 border border-slate-800 hover:border-cyan-500/40 transition text-left font-mono cursor-pointer"
                  >
                    {r.label}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setSelectedPresetId('custom');
                setShowCustomFrameModal(false);
              }}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-slate-950 font-bold shadow-lg shadow-cyan-500/20 transition cursor-pointer active:scale-95"
            >
              Apply Frame Dimensions ({customWidth} × {customHeight})
            </button>
          </div>
        </div>
      )}

      {/* Main Studio Workspace: Left Sidebar + Central Live Canvas + Right Inspector */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden relative">

        {/* ============================================================== */}
        {/* LEFT TOOLBOX / ASSET DRAWER */}
        {/* ============================================================== */}
        <aside className={`w-full lg:w-80 lg:min-w-[320px] border-r flex flex-col flex-shrink-0 ${
          appTheme === 'dark' ? 'bg-[#121319] border-[#22242c]' : 'bg-white border-slate-200 shadow-sm'
        }`}>
          {/* Sidebar Top Nav Tabs (Canva Style) */}
          <div className="flex items-center justify-start p-2 border-b border-slate-800/60 overflow-x-auto text-xs font-semibold gap-1 flex-shrink-0">
            {[
              { id: 'mockup', label: '3D Mockup', icon: '📱' },
              { id: 'scenes', label: 'Scenes', icon: '🎞️' },
              { id: 'animate', label: 'Animate', icon: '✨' },
              { id: 'audio', label: 'Audio', icon: '🎵' },
              { id: 'uploads', label: 'Uploads', icon: '📁' },
              { id: 'stickman', label: 'Stickman', icon: '🏃' },
              { id: 'icons', label: 'Icons', icon: '⚡' },
              { id: 'shaders', label: 'Shaders', icon: '🔮' },
              { id: 'text', label: 'Text', icon: '✍️' },
              { id: 'shapes', label: 'Shapes', icon: '🔷' },
              { id: 'draw', label: 'Draw', icon: '🖌️' },
              { id: 'templates', label: 'Templates', icon: '🚀' },
              { id: 'canvas', label: 'Backdrop', icon: '🎨' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveSidebarTab(tab.id);
                  if (tab.id === 'mockup') setIsMockupMode(true);
                }}
                className={`px-2.5 py-1.5 rounded-lg transition whitespace-nowrap cursor-pointer flex items-center gap-1 text-[11px] font-bold ${
                  activeSidebarTab === tab.id
                    ? 'bg-gradient-to-r from-pink-500/20 to-cyan-500/20 text-white border border-pink-500/40'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/40'
                }`}
              >
                <span>{tab.icon}</span>
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          {/* ========================================================= */}
          {/* TAB: 3D DEVICE MOCKUP STUDIO (Derry Shots Style) */}
          {/* ========================================================= */}
          {activeSidebarTab === 'mockup' && (
            <div className="flex-1 p-3 overflow-y-auto flex flex-col space-y-4 text-xs">
              <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <Smartphone className="w-4 h-4 text-pink-400" />
                  <span className="font-extrabold text-white">3D Device Mockup</span>
                </div>
                <label className="flex items-center gap-1.5 cursor-pointer">
                  <span className="text-[10px] font-bold text-slate-300">Enable 3D:</span>
                  <input
                    type="checkbox"
                    checked={isMockupMode}
                    onChange={(e) => setIsMockupMode(e.target.checked)}
                    className="w-4 h-4 accent-pink-500 cursor-pointer"
                  />
                </label>
              </div>

              {/* Device Mockup Style Selector */}
              <div>
                <span className="text-[10px] font-bold text-slate-400 block mb-1.5 uppercase tracking-wider">
                  Device Mockup Style:
                </span>
                <div className="grid grid-cols-4 gap-1.5">
                  {[
                    { id: 'phone', name: 'Phone', icon: <Smartphone className="w-4 h-4" /> },
                    { id: 'browser', name: 'Browser', icon: <Globe className="w-4 h-4" /> },
                    { id: 'laptop', name: 'Laptop', icon: <Laptop className="w-4 h-4" /> },
                    { id: 'card', name: 'Card', icon: <Box className="w-4 h-4" /> }
                  ].map(dev => (
                    <button
                      key={dev.id}
                      type="button"
                      onClick={() => {
                        setMockupDevice(dev.id);
                        setIsMockupMode(true);
                        videoAudio.playSfx('ding');
                      }}
                      className={`py-2 px-1 rounded-xl border flex flex-col items-center gap-1 font-bold text-[10px] transition cursor-pointer ${
                        mockupDevice === dev.id && isMockupMode
                          ? 'bg-pink-500/20 text-pink-300 border-pink-500 shadow-md shadow-pink-500/20'
                          : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800'
                      }`}
                    >
                      <span>{dev.icon}</span>
                      <span>{dev.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Upload Screenshot / Media directly into Phone */}
              <div>
                <label className="w-full p-2.5 rounded-xl border-2 border-dashed border-pink-500/40 hover:border-pink-400 hover:bg-pink-500/10 transition cursor-pointer flex items-center justify-center gap-2 text-center group">
                  <Upload className="w-4 h-4 text-pink-400 group-hover:scale-110 transition-transform" />
                  <span className="font-bold text-xs text-white">Upload Screenshot / Media</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleUploadMockupScreenshot}
                    className="hidden"
                  />
                </label>
                {mockupScreenshotUrl && (
                  <div className="mt-1 flex items-center justify-between text-[10px] text-slate-400">
                    <span className="text-emerald-400 font-bold">✓ Screenshot active</span>
                    <button
                      type="button"
                      onClick={() => setMockupScreenshotUrl(null)}
                      className="text-rose-400 hover:underline"
                    >
                      Use live canvas instead
                    </button>
                  </div>
                )}
              </div>

              {/* Base Layout Presets (Derry Shots Style) */}
              <div>
                <span className="text-[10px] font-bold text-slate-400 block mb-1.5 uppercase tracking-wider">
                  Base Layout Presets:
                </span>
                <div className="grid grid-cols-2 gap-1.5">
                  {MOCKUP_LAYOUT_PRESETS.map(preset => (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => {
                        handleApplyMockupPreset(preset);
                        setIsMockupMode(true);
                      }}
                      className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-pink-500/40 text-left transition cursor-pointer flex flex-col gap-0.5"
                    >
                      <span className="font-bold text-[11px] text-white">{preset.name}</span>
                      <span className="text-[9px] text-slate-400 truncate">{preset.desc}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* 3D Sliders & Geometry */}
              <div className="p-3 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-3">
                <div>
                  <div className="flex justify-between text-[11px] font-bold text-slate-300 mb-1">
                    <span>Tilt Y (3D Angle / Yaw)</span>
                    <span className="font-mono text-pink-400">{mockupTiltY}°</span>
                  </div>
                  <input
                    type="range"
                    min="-45"
                    max="45"
                    step="1"
                    value={mockupTiltY}
                    onChange={(e) => {
                      setMockupTiltY(Number(e.target.value));
                      setIsMockupMode(true);
                    }}
                    className="w-full accent-pink-500 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-[11px] font-bold text-slate-300 mb-1">
                    <span>Tilt X (Pitch)</span>
                    <span className="font-mono text-pink-400">{mockupTiltX}°</span>
                  </div>
                  <input
                    type="range"
                    min="-30"
                    max="30"
                    step="1"
                    value={mockupTiltX}
                    onChange={(e) => {
                      setMockupTiltX(Number(e.target.value));
                      setIsMockupMode(true);
                    }}
                    className="w-full accent-pink-500 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-[11px] font-bold text-slate-300 mb-1">
                    <span>3D Shadow Elevation</span>
                    <span className="font-mono text-pink-400">{mockupElevation}px</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    step="5"
                    value={mockupElevation}
                    onChange={(e) => setMockupElevation(Number(e.target.value))}
                    className="w-full accent-pink-500 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-[11px] font-bold text-slate-300 mb-1">
                    <span>Corner Radius</span>
                    <span className="font-mono text-pink-400">{mockupCornerRadius}px</span>
                  </div>
                  <input
                    type="range"
                    min="8"
                    max="55"
                    step="1"
                    value={mockupCornerRadius}
                    onChange={(e) => setMockupCornerRadius(Number(e.target.value))}
                    className="w-full accent-pink-500 cursor-pointer"
                  />
                </div>

                <div className="pt-2 border-t border-slate-800 flex items-center justify-between">
                  <span className="text-[11px] font-bold text-slate-300">Glass Screen Sheen</span>
                  <input
                    type="checkbox"
                    checked={mockupGlassSheen}
                    onChange={(e) => setMockupGlassSheen(e.target.checked)}
                    className="w-4 h-4 accent-pink-500 cursor-pointer"
                  />
                </div>

                <div className="pt-1 flex items-center justify-between">
                  <span className="text-[11px] font-bold text-slate-300">Watermark Badge</span>
                  <input
                    type="checkbox"
                    checked={mockupWatermark}
                    onChange={(e) => setMockupWatermark(e.target.checked)}
                    className="w-4 h-4 accent-pink-500 cursor-pointer"
                  />
                </div>
              </div>
            </div>
          )}

          {/* ========================================================= */}
          {/* TAB: CANVA SCENES STORYBOARD */}
          {/* ========================================================= */}
          {activeSidebarTab === 'scenes' && (
            <div className="flex-1 p-3 overflow-y-auto flex flex-col space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <Film className="w-4 h-4 text-purple-400" />
                  <span className="font-extrabold text-xs text-white">Video Storyboard</span>
                </div>
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30">
                  Total: {totalVideoDuration.toFixed(1)}s
                </span>
              </div>

              {/* Scene list */}
              <div className="space-y-2.5">
                {scenes.map((scene, idx) => {
                  const isActive = idx === activeSceneIndex;
                  return (
                    <div
                      key={scene.id}
                      onClick={() => setActiveSceneIndex(idx)}
                      className={`p-2.5 rounded-xl border transition-all cursor-pointer flex flex-col gap-2 ${
                        isActive
                          ? 'bg-gradient-to-br from-purple-950/40 via-slate-900 to-slate-900 border-purple-500/60 shadow-lg shadow-purple-500/10 ring-1 ring-purple-400/30'
                          : 'bg-slate-900/60 hover:bg-slate-800/60 border-slate-800 text-slate-300'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                            isActive ? 'bg-purple-500 text-white' : 'bg-slate-800 text-slate-400'
                          }`}>
                            {idx + 1}
                          </span>
                          <span className="font-bold text-xs text-white">
                            {scene.title || `Scene ${idx + 1}`}
                          </span>
                        </div>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDuplicateScene(idx);
                            }}
                            className="p-1 rounded text-slate-400 hover:text-white hover:bg-slate-800 transition"
                            title="Duplicate Scene"
                          >
                            <Copy className="w-3 h-3" />
                          </button>
                          {scenes.length > 1 && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleDeleteScene(idx);
                              }}
                              className="p-1 rounded text-slate-400 hover:text-rose-400 hover:bg-slate-800 transition"
                              title="Delete Scene"
                            >
                              <Trash2 className="w-3 h-3" />
                            </button>
                          )}
                        </div>
                      </div>

                      {/* Scene timing & transition */}
                      <div className="grid grid-cols-2 gap-2 text-[11px] pt-1 border-t border-slate-800/60">
                        <div>
                          <label className="text-[10px] text-slate-400 block mb-0.5">Duration</label>
                          <select
                            value={scene.duration}
                            onClick={(e) => e.stopPropagation()}
                            onChange={(e) => handleSetSceneDuration(idx, Number(e.target.value))}
                            className="w-full bg-slate-950 border border-slate-800 rounded px-2 py-1 text-slate-200 text-[11px] font-mono"
                          >
                            <option value={2.0}>2.0s</option>
                            <option value={3.0}>3.0s</option>
                            <option value={4.0}>4.0s</option>
                            <option value={5.0}>5.0s</option>
                            <option value={8.0}>8.0s</option>
                            <option value={10.0}>10.0s</option>
                          </select>
                        </div>
                        <div>
                          <label className="text-[10px] text-slate-400 block mb-0.5">Transition</label>
                          <select
                            value={scene.transition || 'fade'}
                            onClick={(e) => e.stopPropagation()}
                            onChange={(e) => handleSetSceneTransition(idx, e.target.value)}
                            className="w-full bg-slate-950 border border-slate-800 rounded px-2 py-1 text-slate-200 text-[11px]"
                          >
                            {TRANSITIONS_LIST.map(t => (
                              <option key={t.id} value={t.id}>{t.name}</option>
                            ))}
                          </select>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Add Scene Button */}
              <button
                type="button"
                onClick={handleAddScene}
                className="w-full py-2.5 rounded-xl border-2 border-dashed border-purple-500/40 hover:border-purple-400 hover:bg-purple-500/10 text-purple-300 font-bold text-xs transition flex items-center justify-center gap-2 cursor-pointer mt-2"
              >
                <Plus className="w-4 h-4" />
                <span>+ Add Next Scene</span>
              </button>
            </div>
          )}

          {/* ========================================================= */}
          {/* TAB: ANIMATIONS & MOTION */}
          {/* ========================================================= */}
          {activeSidebarTab === 'animate' && (
            <div className="flex-1 p-3 overflow-y-auto flex flex-col space-y-4 text-xs">
              <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-pink-400" />
                  <span className="font-extrabold text-white">Canva Animations</span>
                </div>
                <span className="text-[10px] text-slate-400">
                  {selectedItem ? 'Selected Element' : 'All Elements'}
                </span>
              </div>

              {/* Preset Animation Grid */}
              <div>
                <label className="text-[11px] font-bold text-slate-300 block mb-2">
                  Choose Motion Preset:
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {ELEMENT_ANIMATIONS.map(anim => {
                    const isCurrent = selectedItem?.animPreset === anim.id;
                    return (
                      <button
                        key={anim.id}
                        type="button"
                        onClick={() => {
                          if (selectedItem) {
                            updateActiveItem({ animPreset: anim.id });
                          } else {
                            // Apply to all items in current scene
                            setCanvasItems(prev => prev.map(it => ({ ...it, animPreset: anim.id })));
                          }
                          videoAudio.playSfx('pop');
                        }}
                        className={`p-2 rounded-xl border text-left transition cursor-pointer flex flex-col gap-1 ${
                          isCurrent
                            ? 'bg-pink-500/20 border-pink-500 text-white shadow-md shadow-pink-500/20'
                            : 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800/80'
                        }`}
                      >
                        <div className="flex items-center gap-1.5 font-bold text-[11px]">
                          <span>{anim.icon}</span>
                          <span className="truncate">{anim.name}</span>
                        </div>
                        <span className="text-[9px] text-slate-400 truncate">{anim.desc}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Scene Page Transition */}
              <div className="pt-2 border-t border-slate-800">
                <label className="text-[11px] font-bold text-slate-300 block mb-2">
                  Current Scene Transition:
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {TRANSITIONS_LIST.map(t => {
                    const isCurrent = (currentScene?.transition || 'fade') === t.id;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => {
                          handleSetSceneTransition(activeSceneIndex, t.id);
                          videoAudio.playSfx('whoosh');
                        }}
                        className={`p-2 rounded-xl border text-left transition cursor-pointer flex items-center gap-2 ${
                          isCurrent
                            ? 'bg-purple-500/20 border-purple-500 text-white shadow-md shadow-purple-500/20'
                            : 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800/80'
                        }`}
                      >
                        <span className="text-sm">{t.icon}</span>
                        <span className="font-bold text-[11px] truncate">{t.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* ========================================================= */}
          {/* TAB: BGM AUDIO & SOUND FX */}
          {/* ========================================================= */}
          {activeSidebarTab === 'audio' && (
            <div className="flex-1 p-3 overflow-y-auto flex flex-col space-y-4 text-xs">
              <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <Music className="w-4 h-4 text-cyan-400" />
                  <span className="font-extrabold text-white">Audio & Sound Studio</span>
                </div>
                <button
                  type="button"
                  onClick={() => setIsAudioMuted(m => !m)}
                  className={`p-1.5 rounded-lg transition ${
                    isAudioMuted ? 'bg-rose-500/20 text-rose-400' : 'bg-cyan-500/20 text-cyan-400'
                  }`}
                  title={isAudioMuted ? "Unmute Audio" : "Mute Audio"}
                >
                  {isAudioMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                </button>
              </div>

              {/* Sound Tracks */}
              <div>
                <label className="text-[11px] font-bold text-slate-300 block mb-2">
                  Select Background Track (BGM):
                </label>
                <div className="space-y-1.5">
                  {BGM_TRACKS.map(track => {
                    const isSelected = selectedBgmTrack === track.id;
                    return (
                      <button
                        key={track.id}
                        type="button"
                        onClick={() => {
                          setSelectedBgmTrack(track.id);
                          videoAudio.playSfx('ding');
                        }}
                        className={`w-full p-2.5 rounded-xl border text-left transition cursor-pointer flex items-center justify-between ${
                          isSelected
                            ? 'bg-cyan-500/20 border-cyan-400 text-white shadow-md shadow-cyan-500/15'
                            : 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <span className="text-base">{track.icon}</span>
                          <div>
                            <div className="font-bold text-xs text-white">{track.name}</div>
                            <div className="text-[10px] text-slate-400">{track.tempo}</div>
                          </div>
                        </div>
                        {isSelected && <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Volume Slider */}
              <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
                <div className="flex items-center justify-between text-[11px] font-bold text-slate-300">
                  <span>BGM Master Volume</span>
                  <span className="font-mono text-cyan-400">{Math.round(bgmVolume * 100)}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={bgmVolume}
                  onChange={(e) => setBgmVolume(Number(e.target.value))}
                  className="w-full accent-cyan-400 cursor-pointer"
                />
              </div>

              {/* Soundboard SFX */}
              <div>
                <label className="text-[11px] font-bold text-slate-300 block mb-2">
                  Live Sound FX Trigger:
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'pop', name: 'Pop', icon: '💥' },
                    { id: 'whoosh', name: 'Whoosh', icon: '💨' },
                    { id: 'ding', name: 'Ding', icon: '🔔' }
                  ].map(sfx => (
                    <button
                      key={sfx.id}
                      type="button"
                      onClick={() => videoAudio.playSfx(sfx.id)}
                      className="p-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-cyan-500/40 text-center transition cursor-pointer flex flex-col items-center gap-1 active:scale-95"
                    >
                      <span className="text-base">{sfx.icon}</span>
                      <span className="text-[10px] font-bold text-slate-300">{sfx.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ========================================================= */}
          {/* TAB: UPLOADED ASSETS & MEDIA */}
          {/* ========================================================= */}
          {activeSidebarTab === 'uploads' && (
            <div className="flex-1 p-3 overflow-y-auto flex flex-col space-y-3 text-xs">
              <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <Upload className="w-4 h-4 text-amber-400" />
                  <span className="font-extrabold text-white">Media Uploads</span>
                </div>
                <span className="text-[10px] text-slate-400">{uploadedMedia.length} files</span>
              </div>

              {/* Upload Dropzone / Button */}
              <label className="p-4 rounded-xl border-2 border-dashed border-amber-500/40 hover:border-amber-400 hover:bg-amber-500/10 transition cursor-pointer flex flex-col items-center justify-center gap-2 text-center group">
                <Upload className="w-6 h-6 text-amber-400 group-hover:scale-110 transition-transform" />
                <div>
                  <span className="font-bold text-xs text-white block">Upload Images & SVGs</span>
                  <span className="text-[10px] text-slate-400">PNG, JPG, SVG, WebP</span>
                </div>
                <input
                  type="file"
                  accept="image/*,image/svg+xml"
                  multiple
                  onChange={handleUploadMedia}
                  className="hidden"
                />
              </label>

              {/* Uploaded Gallery Grid */}
              <div className="grid grid-cols-2 gap-2 max-h-[calc(100vh-320px)] overflow-y-auto pr-1">
                {uploadedMedia.map(item => (
                  <div
                    key={item.id}
                    onClick={() => handleAddUploadedToCanvas(item)}
                    className="group relative p-2 rounded-xl bg-slate-900 border border-slate-800 hover:border-amber-400/60 transition cursor-pointer flex flex-col items-center gap-1.5"
                  >
                    <div className="w-full h-20 rounded-lg overflow-hidden bg-slate-950 flex items-center justify-center p-1">
                      <img src={item.url} alt={item.name} className="max-w-full max-h-full object-contain" />
                    </div>
                    <span className="text-[10px] text-slate-300 truncate w-full text-center">
                      {item.name}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setUploadedMedia(prev => prev.filter(m => m.id !== item.id));
                      }}
                      className="absolute top-1 right-1 p-1 rounded-md bg-black/60 text-slate-400 hover:text-rose-400 opacity-0 group-hover:opacity-100 transition"
                      title="Delete Upload"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tab 1: STICKMEN LIBRARY (120+ Items) */}
          {activeSidebarTab === 'stickman' && (
            <div className="flex-1 p-3 overflow-y-auto flex flex-col">
              <div className="relative mb-3">
                <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search 120+ stickmen poses..."
                  value={stickmanSearch}
                  onChange={(e) => setStickmanSearch(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 rounded-xl text-xs bg-slate-900 border border-slate-700/80 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div className="text-[11px] text-cyan-400/90 font-bold mb-2 flex items-center justify-between">
                <span>CLICK OR DRAG ONTO CANVAS</span>
                <span className="text-slate-400 font-normal">{stickmenList.length} items</span>
              </div>

              <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-3 gap-2 overflow-y-auto max-h-[calc(100vh-220px)] pr-1">
                {stickmenList.map(item => (
                  <button
                    key={item.id}
                    draggable
                    onDragStart={(e) => {
                      e.dataTransfer.setData('application/json', JSON.stringify({ type: 'stickman', id: item.id }));
                    }}
                    onClick={() => handleAddIconToCanvas(item)}
                    className="p-2.5 rounded-xl border border-slate-800 bg-slate-900/60 hover:bg-slate-800 hover:border-cyan-500/60 transition flex flex-col items-center justify-center gap-1.5 group cursor-pointer active:scale-95"
                    title={`${item.title} (Click or Drag to canvas)`}
                  >
                    <div
                      className="w-12 h-12 flex items-center justify-center text-white fill-white group-hover:scale-110 transition-transform pointer-events-none"
                      dangerouslySetInnerHTML={{ __html: item.svgCode || item.originalSvgCode }}
                    />
                    <span className="text-[10px] font-medium text-slate-300 truncate w-full text-center">
                      {item.title}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Tab 2: GENERAL ICONS & BADGES */}
          {activeSidebarTab === 'icons' && (
            <div className="flex-1 p-3 overflow-y-auto flex flex-col">
              <div className="relative mb-3">
                <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search 2,000+ UI icons & badges..."
                  value={iconsSearch}
                  onChange={(e) => setIconsSearch(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 rounded-xl text-xs bg-slate-900 border border-slate-700/80 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-3 gap-2 overflow-y-auto max-h-[calc(100vh-220px)] pr-1">
                {generalIconsList.map(item => (
                  <button
                    key={item.id}
                    draggable
                    onDragStart={(e) => {
                      e.dataTransfer.setData('application/json', JSON.stringify({ type: 'icon', id: item.id }));
                    }}
                    onClick={() => handleAddIconToCanvas(item)}
                    className="p-2.5 rounded-xl border border-slate-800 bg-slate-900/60 hover:bg-slate-800 hover:border-cyan-500/60 transition flex flex-col items-center justify-center gap-1.5 group cursor-pointer active:scale-95"
                    title={`${item.title} (Click or Drag to canvas)`}
                  >
                    <div
                      className="w-10 h-10 flex items-center justify-center text-white fill-white group-hover:scale-110 transition-transform pointer-events-none"
                      dangerouslySetInnerHTML={{ __html: item.svgCode || item.originalSvgCode }}
                    />
                    <span className="text-[10px] font-medium text-slate-300 truncate w-full text-center">
                      {item.title}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Tab 3: 29 SHADERS & VISUAL MATERIAL STYLES */}
          {activeSidebarTab === 'shaders' && (
            <div className="flex-1 p-3 overflow-y-auto flex flex-col">
              <div className="relative mb-3">
                <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search 29+ shaders (Glass, Neon, Chrome, Gold...)"
                  value={shaderSearch}
                  onChange={(e) => setShaderSearch(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 rounded-xl text-xs bg-slate-900 border border-slate-700/80 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div className="text-[11px] text-cyan-400/90 font-bold mb-2 flex items-center justify-between">
                <span>{selectedItem ? `APPLY TO: ${selectedItem.title || selectedItem.type}` : 'TAP SHADER TO APPLY'}</span>
                <span className="text-slate-400 font-normal">{filteredShaders.length} styles</span>
              </div>

              <div className="space-y-2 overflow-y-auto max-h-[calc(100vh-220px)] pr-1">
                {filteredShaders.map(shader => (
                  <button
                    key={shader.id}
                    onClick={() => handleApplyShader(shader.id)}
                    className="w-full p-2.5 rounded-xl border border-slate-800 bg-slate-900/60 hover:bg-slate-800 hover:border-cyan-500/50 flex items-center justify-between text-left transition cursor-pointer group active:scale-95"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div
                        className="w-9 h-9 rounded-lg flex items-center justify-center text-lg flex-shrink-0 shadow-md group-hover:scale-110 transition-transform"
                        style={{ background: shader.previewBg || 'linear-gradient(135deg, #1e293b, #0f172a)' }}
                      >
                        {shader.icon}
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-white truncate flex items-center gap-1.5">
                          <span>{shader.name}</span>
                          {shader.isNew && (
                            <span className="px-1.5 py-0.2 rounded text-[8px] bg-rose-500/20 text-rose-300 font-extrabold uppercase">
                              New
                            </span>
                          )}
                        </div>
                        <div className="text-[10px] text-slate-400 truncate">{shader.desc}</div>
                      </div>
                    </div>
                    <span className="px-2 py-0.5 rounded text-[10px] bg-slate-800 group-hover:bg-cyan-500 group-hover:text-slate-950 text-cyan-300 font-mono flex-shrink-0 transition">
                      Apply
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Tab 4: FREEHAND VECTOR BRUSH DRAWING */}
          {activeSidebarTab === 'draw' && (
            <div className="flex-1 p-4 overflow-y-auto space-y-4">
              <div className="p-3 rounded-2xl bg-gradient-to-r from-cyan-950/40 via-blue-950/40 to-slate-900 border border-cyan-500/30 flex items-center gap-3">
                <Paintbrush className="w-5 h-5 text-cyan-400 animate-bounce" />
                <div>
                  <div className="text-xs font-bold text-white">Freehand Vector Brush Active</div>
                  <div className="text-[10px] text-slate-400">Click & drag on canvas to draw live vector curves</div>
                </div>
              </div>

              {/* Tool Selection */}
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-cyan-400 block mb-2">
                  Draw Tool
                </span>
                <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-slate-900 border border-slate-800">
                  <button
                    onClick={() => setDrawTool('brush')}
                    className={`py-2 rounded-lg font-bold text-xs flex items-center justify-center gap-1.5 transition cursor-pointer ${
                      drawTool === 'brush' ? 'bg-cyan-500 text-slate-950 shadow-md font-black' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    <Paintbrush className="w-4 h-4" />
                    <span>Brush Pen</span>
                  </button>
                  <button
                    onClick={() => setDrawTool('eraser')}
                    className={`py-2 rounded-lg font-bold text-xs flex items-center justify-center gap-1.5 transition cursor-pointer ${
                      drawTool === 'eraser' ? 'bg-cyan-500 text-slate-950 shadow-md font-black' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    <X className="w-4 h-4" />
                    <span>Eraser</span>
                  </button>
                </div>
              </div>

              {/* Stroke Size */}
              <div>
                <div className="flex justify-between text-slate-300 mb-1 font-bold">
                  <span>Stroke Thickness</span>
                  <span className="font-mono text-cyan-300">{drawSize}px</span>
                </div>
                <input
                  type="range"
                  min="2"
                  max="36"
                  value={drawSize}
                  onChange={(e) => setDrawSize(parseInt(e.target.value))}
                  className="w-full accent-cyan-400 cursor-pointer"
                />
              </div>

              {/* Brush Color */}
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-cyan-400 block mb-2">
                  Brush Color
                </span>
                <div className="flex items-center gap-2 mb-3">
                  <input
                    type="color"
                    value={drawColor}
                    onChange={(e) => setDrawColor(e.target.value)}
                    className="w-9 h-9 rounded-xl border border-slate-700 bg-transparent cursor-pointer p-0"
                  />
                  <input
                    type="text"
                    value={drawColor}
                    onChange={(e) => setDrawColor(e.target.value)}
                    className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 font-mono text-xs uppercase text-white"
                  />
                </div>

                {/* Quick Swatches for Drawing */}
                <div className="grid grid-cols-6 gap-2">
                  {QUICK_PALETTE_SWATCHES.map(sw => (
                    <button
                      key={sw.hex}
                      onClick={() => setDrawColor(sw.hex)}
                      className="w-7 h-7 rounded-lg border border-slate-700/80 shadow-sm transition hover:scale-110 active:scale-95 cursor-pointer"
                      style={{ background: sw.hex }}
                      title={sw.name}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Tab 5: TEXT & GOOGLE FONTS */}
          {activeSidebarTab === 'text' && (
            <div className="flex-1 p-4 overflow-y-auto space-y-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-cyan-400 block mb-2">
                  Add Quick Text
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => handleAddTextToCanvas()}
                    className="p-3 rounded-xl border border-slate-700 bg-slate-900 hover:bg-slate-800 text-left font-bold text-sm text-white flex flex-col cursor-pointer active:scale-95"
                  >
                    <span className="text-base font-black">VIRAL TITLE</span>
                    <span className="text-[10px] text-slate-400 font-normal">Bold headline</span>
                  </button>
                  <button
                    onClick={() => {
                      const item = {
                        id: `text_${Date.now()}`,
                        type: 'text',
                        text: 'Sub-Headline Text',
                        fontFamily: 'Montserrat',
                        fontSize: 32,
                        x: 50,
                        y: 60,
                        textColor: '#ffffff',
                        strokeWidth: 0,
                        isBold: true
                      };
                      setCanvasItems(prev => {
                        const next = [...prev, item];
                        pushHistory(next);
                        return next;
                      });
                      setSelectedItemId(item.id);
                    }}
                    className="p-3 rounded-xl border border-slate-700 bg-slate-900 hover:bg-slate-800 text-left font-semibold text-xs text-white flex flex-col cursor-pointer active:scale-95"
                  >
                    <span className="text-sm font-semibold">Sub-Headline</span>
                    <span className="text-[10px] text-slate-400 font-normal">Clean subtitle</span>
                  </button>
                </div>
              </div>

              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-cyan-400 block mb-2">
                  Style Presets
                </span>
                <div className="space-y-2">
                  {TEXT_PRESETS.map(preset => (
                    <button
                      key={preset.id}
                      draggable
                      onDragStart={(e) => {
                        e.dataTransfer.setData('application/json', JSON.stringify({ type: 'text', id: preset.id }));
                      }}
                      onClick={() => handleAddTextToCanvas(preset)}
                      className="w-full p-2.5 rounded-xl border border-slate-800 bg-slate-900/60 hover:bg-slate-800 hover:border-cyan-500/50 flex items-center justify-between text-left transition cursor-pointer active:scale-95"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="text-xl">{preset.icon}</span>
                        <div>
                          <div className="text-xs font-bold text-white">{preset.name}</div>
                          <div className="text-[10px] text-slate-400">{preset.font}</div>
                        </div>
                      </div>
                      <span className="px-2 py-0.5 rounded text-[10px] bg-slate-800 text-cyan-300 font-mono">
                        Add
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Tab 6: SHAPES & BADGES */}
          {activeSidebarTab === 'shapes' && (
            <div className="flex-1 p-3 overflow-y-auto">
              <span className="text-xs font-bold uppercase tracking-wider text-cyan-400 block mb-3">
                Vector Shapes & Badges
              </span>
              <div className="grid grid-cols-3 gap-2">
                {SHAPES_PRESETS.map(sh => (
                  <button
                    key={sh.id}
                    draggable
                    onDragStart={(e) => {
                      e.dataTransfer.setData('application/json', JSON.stringify({ type: 'shape', id: sh.id }));
                    }}
                    onClick={() => handleAddShapeToCanvas(sh)}
                    className="p-3 rounded-xl border border-slate-800 bg-slate-900/60 hover:bg-slate-800 hover:border-cyan-500/50 flex flex-col items-center justify-center gap-2 transition cursor-pointer group active:scale-95"
                    title={`${sh.name} (Click or Drag to canvas)`}
                  >
                    <svg viewBox="0 0 100 100" className="w-9 h-9 text-amber-400 group-hover:scale-110 transition-transform pointer-events-none">
                      <path d={sh.d} fill="currentColor" />
                    </svg>
                    <span className="text-[10px] text-slate-300 truncate w-full text-center">
                      {sh.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Tab 7: TEMPLATES */}
          {activeSidebarTab === 'templates' && (
            <div className="flex-1 p-3 overflow-y-auto space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-cyan-400 block mb-1">
                Ready-Made Creator Templates
              </span>
              <p className="text-[11px] text-slate-400 mb-3">
                Tap any template to load instant high-CTR layouts
              </p>

              {TEMPLATES.map(tmpl => (
                <div
                  key={tmpl.id}
                  onClick={() => handleApplyTemplate(tmpl)}
                  className="p-3.5 rounded-2xl border border-slate-800 bg-slate-900/70 hover:border-cyan-500/60 hover:bg-slate-800 transition cursor-pointer group"
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-black text-white group-hover:text-cyan-300 transition">
                      {tmpl.name}
                    </span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 font-mono font-bold">
                      {CANVAS_PRESETS.find(p => p.id === tmpl.presetId)?.ratio}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400">
                    Includes {tmpl.items.length} layered elements & styled backdrop
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* Tab 8: CANVAS & BACKGROUND */}
          {activeSidebarTab === 'canvas' && (
            <div className="flex-1 p-4 overflow-y-auto space-y-5 text-xs">
              <div>
                <span className="font-bold text-slate-200 uppercase tracking-wider block mb-2">
                  Canvas Background Type
                </span>
                <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-slate-900 border border-slate-800">
                  {['transparent', 'gradient', 'solid'].map(type => (
                    <button
                      key={type}
                      onClick={() => setBgType(type)}
                      className={`py-1.5 rounded-lg font-bold capitalize transition cursor-pointer ${
                        bgType === type ? 'bg-cyan-500 text-slate-950 shadow-sm' : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {bgType === 'gradient' && (
                <div>
                  <span className="font-bold text-slate-200 block mb-2">
                    Gradient Preset
                  </span>
                  <div className="grid grid-cols-2 gap-2">
                    {GRADIENT_PRESETS.map(g => (
                      <button
                        key={g.id}
                        onClick={() => setBgGradient(g)}
                        className={`p-2 rounded-xl border flex items-center gap-2 text-left transition cursor-pointer ${
                          bgGradient.id === g.id ? 'border-cyan-400 ring-1 ring-cyan-400' : 'border-slate-800 bg-slate-900/60'
                        }`}
                      >
                        <div
                          className="w-5 h-5 rounded-lg shadow-sm"
                          style={{ background: `linear-gradient(135deg, ${g.from}, ${g.to})` }}
                        />
                        <span className="text-[11px] font-semibold text-slate-300 truncate">
                          {g.name}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {bgType === 'solid' && (
                <div>
                  <span className="font-bold text-slate-200 block mb-2">
                    Solid Color
                  </span>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={bgColor}
                      onChange={(e) => setBgColor(e.target.value)}
                      className="w-9 h-9 rounded-xl border border-slate-700 bg-transparent cursor-pointer p-0"
                    />
                    <input
                      type="text"
                      value={bgColor}
                      onChange={(e) => setBgColor(e.target.value)}
                      className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 font-mono text-xs uppercase"
                    />
                  </div>
                </div>
              )}

              {bgType !== 'transparent' && (
                <div className="pt-3 border-t border-slate-800/80">
                  <label className="flex items-center justify-between cursor-pointer">
                    <span className="font-bold text-slate-200">Ambient Spotlight Glow</span>
                    <input
                      type="checkbox"
                      checked={ambientSpotlight}
                      onChange={(e) => setAmbientSpotlight(e.target.checked)}
                      className="w-4 h-4 accent-cyan-400 cursor-pointer"
                    />
                  </label>
                  {ambientSpotlight && (
                    <div className="mt-2.5 flex items-center gap-2">
                      <span className="text-[11px] text-slate-400">Glow Color:</span>
                      <input
                        type="color"
                        value={spotlightColor}
                        onChange={(e) => setSpotlightColor(e.target.value)}
                        className="w-7 h-7 rounded-lg border border-slate-700 bg-transparent cursor-pointer p-0"
                      />
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </aside>

        {/* ============================================================== */}
        {/* CENTRAL VIEWPORT & DIFFUSION STUDIO TIMELINE COLUMN */}
        {/* ============================================================== */}
        <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative bg-[#0a0c10]">
          {/* CENTRAL LIVE COMPOSITE CANVAS */}
          <main
            ref={canvasViewportRef}
            className="flex-1 flex flex-col items-center justify-center p-2 sm:p-3 pb-16 overflow-hidden relative cursor-default select-none"
            onClick={(e) => {
              if (e.target === canvasViewportRef.current || e.target === svgCanvasRef.current) {
                setSelectedItemId(null);
              }
            }}
            onDragOver={handleCanvasDragOver}
            onDrop={handleCanvasDrop}
          >
            {/* Canvas Transform Stage with Zoom & Pan */}
            {(() => {
              const renderSvgCanvas = (customClassName = '') => (
                <svg
                  ref={svgCanvasRef}
                  viewBox={`0 0 ${currentPreset.width} ${currentPreset.height}`}
                  overflow="visible"
                  className={`creator-studio-svg w-full h-full relative overflow-visible ${customClassName} ${
                    activeSidebarTab === 'draw' ? 'cursor-crosshair' : ''
                  }`}
                  style={{
                    overflow: 'visible',
                    background: bgType === 'transparent'
                      ? 'repeating-conic-gradient(#1f2430 0% 25%, #131720 0% 50%) 50% / 20px 20px'
                      : bgType === 'solid'
                        ? bgColor
                        : `linear-gradient(${bgGradient.angle || 135}deg, ${bgGradient.from}, ${bgGradient.to})`
                  }}
                  onPointerDown={activeSidebarTab === 'draw' ? handleDrawPointerDown : undefined}
                  onPointerMove={activeSidebarTab === 'draw' ? handleDrawPointerMove : undefined}
                  onPointerUp={activeSidebarTab === 'draw' ? handleDrawPointerUp : undefined}
                  onClick={(e) => {
                    if (e.target === svgCanvasRef.current) {
                      setSelectedItemId(null);
                    }
                  }}
                >

              <defs>
                {/* Ambient spotlight glow */}
                {ambientSpotlight && bgType !== 'transparent' && (
                  <radialGradient id="canvas_spotlight_radial" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor={spotlightColor} stopOpacity="0.45" />
                    <stop offset="100%" stopColor={spotlightColor} stopOpacity="0" />
                  </radialGradient>
                )}
              </defs>

              {/* Ambient Spotlight Circle */}
              {ambientSpotlight && bgType !== 'transparent' && (
                <circle
                  cx={currentPreset.width / 2}
                  cy={currentPreset.height / 2}
                  r={Math.max(currentPreset.width, currentPreset.height) * 0.45}
                  fill="url(#canvas_spotlight_radial)"
                  pointerEvents="none"
                />
              )}

              {/* Render Canvas Elements */}
              {canvasItems.map(item => {
                if (item.hidden) return null;

                // -------------------------------------------------------------
                // TIMELINE PLAYHEAD (STICK) ACTIVE TIME RANGE CHECK
                // Only render item if the playhead needle (currentTime) is over its clip bar!
                // -------------------------------------------------------------
                const itemStart = item.startTime !== undefined ? item.startTime : 0;
                const itemDur = item.duration !== undefined ? item.duration : totalDuration;
                const itemEnd = itemStart + itemDur;

                if (timelineMode === 'layers') {
                  // In Multi-Track timeline: element is strictly only visible while playhead is on its clip bar
                  if (currentTime < itemStart || currentTime > itemEnd) {
                    return null;
                  }
                } else if (isPlaying) {
                  // In Storyboard mode during video playback: check in-scene timing
                  const sceneStart = sceneOffsets[activeSceneIndex]?.start || 0;
                  const localTime = Math.max(0, currentTime - sceneStart);
                  if (item.startTime !== undefined) {
                    if (localTime < item.startTime || localTime > (item.startTime + itemDur)) {
                      return null;
                    }
                  }
                }

                // Dynamic Keyframe Interpolation at currentTime (◆)
                const kfState = interpolateKeyframes(item, currentTime);
                const curX = kfState.x;
                const curY = kfState.y;
                const curScale = kfState.scale;
                const curRot = kfState.rotation;
                const curOpacity = kfState.opacity;

                const cx = (curX / 100) * currentPreset.width;
                const cy = (curY / 100) * currentPreset.height;
                const scale = curScale;
                const rot = curRot;
                const isSelected = selectedItemId === item.id;
                const flipX = item.flipH ? -1 : 1;
                const flipY = item.flipV ? -1 : 1;
                const opacity = curOpacity;
                const { halfW, halfH } = getItemBounds(item);

                const has3D = (item.rotateX && item.rotateX !== 0) || (item.rotateY && item.rotateY !== 0) || (item.z && item.z !== 0);
                const z = item.z || 0;
                const rx = item.rotateX || 0;
                const ry = item.rotateY || 0;

                // Dynamic live motion offset based on currentTime & animPreset
                let animOffsetX = 0;
                let animOffsetY = 0;
                let animRotOffset = 0;
                let animScaleMult = 1;

                if (item.animPreset && item.animPreset !== 'none') {
                  const speed = item.animSpeed || 2.2;
                  const phase = currentTime * speed * Math.PI;
                  const height = item.animHeight || 16;
                  switch (item.animPreset) {
                    case 'float':
                      animOffsetY = -Math.sin(phase) * height;
                      break;
                    case 'bounce':
                      animOffsetY = -Math.abs(Math.sin(phase)) * height * 1.5;
                      break;
                    case 'pulse':
                      animScaleMult = 1 + Math.sin(phase) * 0.1;
                      break;
                    case 'heartbeat': {
                      const hb = Math.sin(phase);
                      animScaleMult = hb > 0.6 ? 1.15 : (hb > 0.3 ? 1.08 : 1);
                      break;
                    }
                    case 'spin360':
                      animRotOffset = (currentTime * speed * 90) % 360;
                      break;
                    case 'wobble':
                      animRotOffset = Math.sin(phase) * 8;
                      animOffsetY = Math.cos(phase) * 6;
                      break;
                    case 'twist':
                      animRotOffset = Math.sin(phase) * 15;
                      break;
                    case 'jiggle':
                      animOffsetX = Math.sin(phase * 4) * 4;
                      animOffsetY = Math.cos(phase * 4) * 4;
                      break;
                    default:
                      animOffsetY = -Math.sin(phase) * (height * 0.5);
                  }
                }

                const finalX = cx + animOffsetX;
                const finalY = cy + animOffsetY;
                const finalRot = rot + animRotOffset;
                const finalScaleX = scale * flipX * animScaleMult;
                const finalScaleY = scale * flipY * animScaleMult;

                const transformStr = `translate(${finalX}, ${finalY}) rotate(${finalRot}) scale(${finalScaleX}, ${finalScaleY})`;
                const style3D = has3D ? {
                  transformBox: 'fill-box',
                  transformOrigin: 'center center',
                  transform: `perspective(800px) translate3d(${finalX}px, ${finalY}px, ${z}px) rotate(${finalRot}deg) rotateX(${rx}deg) rotateY(${ry}deg) scale(${finalScaleX}, ${finalScaleY})`
                } : undefined;

                const filterParts = [];
                if (item.glowBlur) filterParts.push(`drop-shadow(0 0 ${item.glowBlur}px ${item.glowColor || '#38bdf8'})`);
                if (item.filterBlur) filterParts.push(`blur(${item.filterBlur}px)`);
                if (item.brightness && item.brightness !== 100) filterParts.push(`brightness(${item.brightness}%)`);
                if (item.contrast && item.contrast !== 100) filterParts.push(`contrast(${item.contrast}%)`);
                if (item.saturation && item.saturation !== 100) filterParts.push(`saturate(${item.saturation}%)`);
                if (item.hueRotate) filterParts.push(`hue-rotate(${item.hueRotate}deg)`);

                const customFilterStyle = filterParts.length > 0 ? filterParts.join(' ') : '';

                return (
                  <g
                    key={item.id}
                    onPointerDown={(e) => handlePointerDownItem(e, item)}
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedItemId(item.id);
                    }}
                    onDoubleClick={(e) => {
                      e.stopPropagation();
                      if (item.type === 'text') {
                        setActiveSidebarTab('text');
                      }
                    }}
                    className={item.locked ? 'cursor-not-allowed' : 'cursor-move'}
                  >
                    {/* Render Drawing Item */}
                    {item.type === 'drawing' && (
                      <path
                        d={item.pathD}
                        fill="none"
                        stroke={item.strokeColor || '#38bdf8'}
                        strokeWidth={item.strokeWidth || 6}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        opacity={opacity}
                        style={{
                          filter: customFilterStyle || (item.shadowBlur ? `drop-shadow(0px 4px ${item.shadowBlur}px ${item.shadowColor || 'rgba(0,0,0,0.5)'})` : 'none')
                        }}
                      />
                    )}

                    {/* Render Text Item */}
                    {item.type === 'text' && (
                      <g transform={has3D ? undefined : transformStr} style={style3D} opacity={opacity}>
                        {item.bgPill && (
                          <rect
                            x={-((item.text.length * (item.fontSize || 50) * 0.6) + 30) / 2}
                            y={-((item.fontSize || 50) + 20) / 2}
                            width={(item.text.length * (item.fontSize || 50) * 0.6) + 30}
                            height={(item.fontSize || 50) + 20}
                            rx="14"
                            fill={item.bgPillColor || '#dc2626'}
                          />
                        )}
                        <text
                          x="0"
                          y={(item.fontSize || 50) * 0.35}
                          textAnchor="middle"
                          fontFamily={`'${item.fontFamily || 'Bangers'}', sans-serif`}
                          fontSize={item.fontSize || 50}
                          fontWeight={item.isBold ? 'bold' : 'normal'}
                          fontStyle={item.isItalic ? 'italic' : 'normal'}
                          letterSpacing={`${item.letterSpacing || 0}px`}
                          fill={item.textColor || '#facc15'}
                          stroke={item.strokeColor || '#000000'}
                          strokeWidth={item.strokeWidth || 0}
                          strokeLinejoin="round"
                          paintOrder="stroke fill"
                          style={{
                            filter: customFilterStyle || (item.shadowBlur
                              ? `drop-shadow(0px ${item.shadowOffsetY || 4}px ${item.shadowBlur}px ${item.shadowColor || 'rgba(0,0,0,0.5)'})`
                              : 'none')
                          }}
                        >
                          {item.text}
                        </text>
                      </g>
                    )}

                    {/* Render Shape Item */}
                    {item.type === 'shape' && (
                      <g transform={has3D ? undefined : transformStr} style={style3D} opacity={opacity}>
                        <path
                          d={item.pathD}
                          transform="translate(-50, -50)"
                          fill={item.fillColor || '#facc15'}
                          stroke={item.shapeStrokeColor || '#000000'}
                          strokeWidth={item.shapeStrokeWidth || 0}
                          strokeLinejoin="round"
                          style={{
                            filter: customFilterStyle || (item.shadowBlur
                              ? `drop-shadow(0px ${item.shadowOffsetY || 4}px ${item.shadowBlur}px ${item.shadowColor || 'rgba(0,0,0,0.5)'})`
                              : 'none')
                          }}
                        />
                      </g>
                    )}

                    {/* Render Icon / Stickman Item */}
                    {item.type === 'icon' && (
                      <g
                        transform={has3D ? undefined : transformStr}
                        style={style3D}
                        opacity={opacity}
                      >
                        {(() => {
                          const rawSvg = item.svgCode || resolvedSvgMap.get(item.targetId) || '';
                          let viewBox = '0 0 100 100';
                          const vbMatch = rawSvg.match(/viewBox=["']([^"']+)["']/i);
                          if (vbMatch) viewBox = vbMatch[1];
                          const parts = viewBox.split(/\s+/).map(Number);
                          const iconW = parts[2] || 100;
                          const iconH = parts[3] || 100;

                          let innerContent = rawSvg.replace(/<svg[^>]*>/i, '').replace(/<\/svg>/i, '');
                          if (item.colorMode === 'custom') {
                            innerContent = innerContent.replace(/fill="[^"]*"/gi, `fill="${item.customColor || '#ffffff'}"`);
                          }

                          const stickerFilter = item.colorMode === 'white-sticker'
                            ? `drop-shadow(0 0 ${item.stickerBorderWidth || 4}px ${item.stickerBorderColor || '#ffffff'}) drop-shadow(0px 8px 18px ${item.shadowColor || 'rgba(0,0,0,0.7)'})`
                            : item.shadowBlur
                              ? `drop-shadow(0px ${item.shadowOffsetY || 6}px ${item.shadowBlur}px ${item.shadowColor || 'rgba(0,0,0,0.5)'})`
                              : '';

                          const combinedFilter = [stickerFilter, customFilterStyle].filter(Boolean).join(' ');

                          return (
                            <g
                              transform={`translate(${-iconW / 2}, ${-iconH / 2})`}
                              style={combinedFilter ? { filter: combinedFilter } : undefined}
                              dangerouslySetInnerHTML={{ __html: innerContent }}
                            />
                          );
                        })()}
                      </g>
                    )}

                    {/* Pro Interactive Transformation Bounding Box & Handles */}
                    {isSelected && (
                      <g transform={`translate(${cx}, ${cy}) rotate(${rot})`}>
                        {/* Outer bounding box frame */}
                        <rect
                          x={-halfW * scale - 6}
                          y={-halfH * scale - 6}
                          width={halfW * 2 * scale + 12}
                          height={halfH * 2 * scale + 12}
                          fill="none"
                          stroke="#38bdf8"
                          strokeWidth="2"
                          strokeDasharray="5 3"
                          rx="6"
                          pointerEvents="none"
                        />

                        {/* Top Rotation Stem Line */}
                        <line
                          x1="0"
                          y1={-halfH * scale - 6}
                          x2="0"
                          y2={-halfH * scale - 28}
                          stroke="#38bdf8"
                          strokeWidth="2"
                          pointerEvents="none"
                        />

                        {/* Top Interactive Rotation Handle Knob */}
                        <g
                          onPointerDown={(e) => handleRotateHandlePointerDown(e, item)}
                          onClick={(e) => e.stopPropagation()}
                          className="cursor-grab active:cursor-grabbing hover:scale-125 transition-transform"
                          title="Drag to Rotate (Hold Shift to snap 15°)"
                        >
                          <circle
                            cx="0"
                            cy={-halfH * scale - 28}
                            r="9"
                            fill="#0f172a"
                            stroke="#38bdf8"
                            strokeWidth="2.5"
                          />
                          <path
                            d="M -3.5 -29.5 A 4 4 0 1 1 3.5 -27.5 M 3.5 -30.5 L 3.5 -27.5 L 0.5 -27.5"
                            stroke="#38bdf8"
                            strokeWidth="1.2"
                            fill="none"
                            transform={`translate(0, ${-halfH * scale})`}
                          />
                        </g>

                        {/* 4 Interactive Corner Scale Handles */}
                        {/* Top-Left */}
                        <rect
                          x={-halfW * scale - 12}
                          y={-halfH * scale - 12}
                          width="12"
                          height="12"
                          rx="3"
                          fill="#38bdf8"
                          stroke="#ffffff"
                          strokeWidth="2"
                          className="cursor-nwse-resize hover:scale-125 transition-transform"
                          onPointerDown={(e) => handleScaleHandlePointerDown(e, item)}
                          onClick={(e) => e.stopPropagation()}
                          title="Drag to Resize"
                        />
                        {/* Top-Right */}
                        <rect
                          x={halfW * scale}
                          y={-halfH * scale - 12}
                          width="12"
                          height="12"
                          rx="3"
                          fill="#38bdf8"
                          stroke="#ffffff"
                          strokeWidth="2"
                          className="cursor-nesw-resize hover:scale-125 transition-transform"
                          onPointerDown={(e) => handleScaleHandlePointerDown(e, item)}
                          onClick={(e) => e.stopPropagation()}
                          title="Drag to Resize"
                        />
                        {/* Bottom-Right */}
                        <rect
                          x={halfW * scale}
                          y={halfH * scale}
                          width="12"
                          height="12"
                          rx="3"
                          fill="#38bdf8"
                          stroke="#ffffff"
                          strokeWidth="2"
                          className="cursor-nwse-resize hover:scale-125 transition-transform"
                          onPointerDown={(e) => handleScaleHandlePointerDown(e, item)}
                          onClick={(e) => e.stopPropagation()}
                          title="Drag to Resize"
                        />
                        {/* Bottom-Left */}
                        <rect
                          x={-halfW * scale - 12}
                          y={halfH * scale}
                          width="12"
                          height="12"
                          rx="3"
                          fill="#38bdf8"
                          stroke="#ffffff"
                          strokeWidth="2"
                          className="cursor-nesw-resize hover:scale-125 transition-transform"
                          onPointerDown={(e) => handleScaleHandlePointerDown(e, item)}
                          onClick={(e) => e.stopPropagation()}
                          title="Drag to Resize"
                        />
                      </g>
                    )}
                  </g>
                );
              })}

              {/* Live Freehand Drawing Active Stroke Preview */}
              {isDrawing && currentDrawPoints.length > 1 && (
                <path
                  d={(() => {
                    let d = `M ${currentDrawPoints[0][0].toFixed(1)} ${currentDrawPoints[0][1].toFixed(1)}`;
                    for (let i = 1; i < currentDrawPoints.length; i++) {
                      d += ` L ${currentDrawPoints[i][0].toFixed(1)} ${currentDrawPoints[i][1].toFixed(1)}`;
                    }
                    return d;
                  })()}
                  fill="none"
                  stroke={drawTool === 'eraser' ? '#ffffff' : drawColor}
                  strokeWidth={drawSize}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  pointerEvents="none"
                />
              )}
            
                </svg>
              );

              return (
                <div
                  className="flex items-center justify-center relative select-none overflow-visible transition-transform duration-75"
                  style={{
                    width: `${stageDimensions.width}px`,
                    height: `${stageDimensions.height}px`,
                    transform: `scale(${zoom}) translate(${pan.x}px, ${pan.y}px)`,
                    transformOrigin: 'center center'
                  }}
                >
                  {isMockupMode ? (
                    <div
                      className="relative w-full h-full flex items-center justify-center transition-all duration-300 cursor-grab active:cursor-grabbing"
                      onPointerDown={handleMockupPointerDown}
                      onPointerMove={handleMockupPointerMove}
                      onPointerUp={handleMockupPointerUp}
                      style={{
                        perspective: '1200px',
                        perspectiveOrigin: '50% 50%'
                      }}
                    >
                      {/* 3D Device Box with Sliders & Physics */}
                      <div
                        className="relative transition-transform duration-75 ease-out select-none flex flex-col items-center justify-center"
                        style={{
                          transform: `rotateX(${mockupTiltX}deg) rotateY(${mockupTiltY}deg) translateZ(${mockupElevation}px)`,
                          transformStyle: 'preserve-3d',
                          boxShadow: `0 ${mockupElevation * 0.8}px ${mockupElevation * 1.8}px -${mockupElevation * 0.2}px rgba(0, 0, 0, 0.75), 0 0 0 1px rgba(255,255,255,0.08)`,
                          borderRadius: `${mockupCornerRadius}px`,
                          width: mockupDevice === 'phone'
                            ? `${Math.min(stageDimensions.width * 0.65, stageDimensions.height * 0.46 * (9 / 19.5))}px`
                            : mockupDevice === 'laptop'
                              ? `${Math.min(stageDimensions.width, 740)}px`
                              : '100%',
                          height: mockupDevice === 'phone'
                            ? `${Math.min(stageDimensions.height * 0.96, stageDimensions.width * 0.65 * (19.5 / 9))}px`
                            : mockupDevice === 'laptop'
                              ? `${Math.min(stageDimensions.height * 0.88, 480)}px`
                              : '100%',
                          aspectRatio: mockupDevice === 'phone' ? '9 / 19.5' : undefined
                        }}
                      >
                        {/* PHONE CHASSIS: iPhone 16 Pro Style with Titanium Bezel & Dynamic Island */}
                        {mockupDevice === 'phone' && (
                          <div
                            className="relative w-full h-full p-2.5 bg-[#1a1c23] border-[6px] border-[#363a45] shadow-2xl flex flex-col overflow-hidden"
                            style={{ borderRadius: `${mockupCornerRadius}px` }}
                          >
                            {/* Top Speaker Ear Slit */}
                            <div className="absolute top-1.5 left-1/2 -translate-x-1/2 w-12 h-1 bg-[#232733] rounded-full z-40 pointer-events-none" />

                            {/* Dynamic Island Pill */}
                            <div className="absolute top-3 left-1/2 -translate-x-1/2 w-24 h-6 bg-black rounded-full z-40 flex items-center justify-between px-2.5 shadow-sm pointer-events-none">
                              <div className="w-2.5 h-2.5 rounded-full bg-[#181a20] border border-cyan-500/30" />
                              <div className="w-2 h-2 rounded-full bg-emerald-500/80 shadow-[0_0_6px_#10b981]" />
                            </div>

                            {/* Screen Display Node */}
                            <div className="relative w-full h-full rounded-[inherit] overflow-hidden flex items-center justify-center bg-black">
                              {mockupScreenshotUrl ? (
                                <img
                                  src={mockupScreenshotUrl}
                                  alt="Phone Screen"
                                  className="w-full h-full object-cover rounded-[inherit]"
                                />
                              ) : (
                                renderSvgCanvas('rounded-[inherit]')
                              )}

                              {/* Glass Sheen Reflection Overlay */}
                              {mockupGlassSheen && (
                                <div
                                  className="absolute inset-0 pointer-events-none z-30"
                                  style={{
                                    background: 'linear-gradient(135deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.04) 35%, transparent 60%)'
                                  }}
                                />
                              )}

                              {/* Watermark Badge (Derry Shots Style) */}
                              {mockupWatermark && (
                                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-40 px-3 py-1 rounded-full bg-black/80 backdrop-blur-md border border-white/10 text-[10px] font-bold text-white flex items-center gap-1.5 shadow-lg pointer-events-none">
                                  <span className="w-1.5 h-1.5 rounded-full bg-pink-500 animate-pulse" />
                                  <span>{mockupWatermarkText || 'Made with Derry'}</span>
                                </div>
                              )}
                            </div>
                          </div>
                        )}

                        {/* BROWSER CHASSIS: Safari Window with Traffic Lights & Search Bar */}
                        {mockupDevice === 'browser' && (
                          <div
                            className="relative w-full h-full bg-[#181c24] border border-slate-700/80 shadow-2xl flex flex-col overflow-hidden"
                            style={{ borderRadius: `${mockupCornerRadius}px` }}
                          >
                            {/* Browser Header Bar */}
                            <div className="h-9 px-3.5 bg-[#1f2430] border-b border-slate-700/60 flex items-center justify-between z-30 flex-shrink-0">
                              <div className="flex items-center gap-2">
                                <span className="w-3 h-3 rounded-full bg-[#ff5f56] border border-[#e0443e]/50" />
                                <span className="w-3 h-3 rounded-full bg-[#ffbd2e] border border-[#dea123]/50" />
                                <span className="w-3 h-3 rounded-full bg-[#27c93f] border border-[#1aab29]/50" />
                              </div>
                              <div className="px-4 py-1 rounded-md bg-[#12161f] border border-slate-700/50 text-[10px] text-slate-300 font-mono flex items-center gap-1.5 max-w-[260px] truncate shadow-inner">
                                <Lock className="w-2.5 h-2.5 text-emerald-400" />
                                <span className="truncate">vectorderry.app/studio/preview</span>
                              </div>
                              <div className="w-12" />
                            </div>

                            {/* Browser Screen Content */}
                            <div className="relative flex-1 w-full overflow-hidden flex items-center justify-center bg-black">
                              {mockupScreenshotUrl ? (
                                <img
                                  src={mockupScreenshotUrl}
                                  alt="Browser Screen"
                                  className="w-full h-full object-cover"
                                />
                              ) : (
                                renderSvgCanvas('')
                              )}

                              {mockupGlassSheen && (
                                <div
                                  className="absolute inset-0 pointer-events-none z-30"
                                  style={{
                                    background: 'linear-gradient(135deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.02) 40%, transparent 70%)'
                                  }}
                                />
                              )}

                              {mockupWatermark && (
                                <div className="absolute bottom-3 right-3 z-40 px-3 py-1 rounded-full bg-black/80 backdrop-blur-md border border-white/10 text-[10px] font-bold text-white flex items-center gap-1.5 shadow-lg pointer-events-none">
                                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                                  <span>{mockupWatermarkText || 'Made with Derry'}</span>
                                </div>
                              )}
                            </div>
                          </div>
                        )}

                        {/* LAPTOP CHASSIS: MacBook Pro Aluminum Display & Hinge */}
                        {mockupDevice === 'laptop' && (
                          <div className="relative w-full h-full flex flex-col items-center">
                            {/* Laptop Screen Body */}
                            <div
                              className="relative w-full flex-1 bg-[#16181f] p-2.5 border-[4px] border-[#2c303c] shadow-2xl flex flex-col overflow-hidden"
                              style={{ borderRadius: `${mockupCornerRadius}px` }}
                            >
                              {/* Top Webcam Notch */}
                              <div className="absolute top-1 left-1/2 -translate-x-1/2 w-16 h-3 bg-black rounded-b-lg z-40 flex items-center justify-center">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#1e293b] border border-cyan-400/30" />
                              </div>

                              {/* Laptop Screen Content */}
                              <div className="relative w-full h-full rounded-[inherit] overflow-hidden flex items-center justify-center bg-black">
                                {mockupScreenshotUrl ? (
                                  <img
                                    src={mockupScreenshotUrl}
                                    alt="Laptop Screen"
                                    className="w-full h-full object-cover"
                                  />
                                ) : (
                                  renderSvgCanvas('')
                                )}

                                {mockupGlassSheen && (
                                  <div
                                    className="absolute inset-0 pointer-events-none z-30"
                                    style={{
                                      background: 'linear-gradient(135deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.02) 40%, transparent 70%)'
                                    }}
                                  />
                                )}

                                {mockupWatermark && (
                                  <div className="absolute bottom-3 right-3 z-40 px-3 py-1 rounded-full bg-black/80 backdrop-blur-md border border-white/10 text-[10px] font-bold text-white flex items-center gap-1.5 shadow-lg pointer-events-none">
                                    <span className="w-1.5 h-1.5 rounded-full bg-pink-500" />
                                    <span>{mockupWatermarkText || 'Made with Derry'}</span>
                                  </div>
                                )}
                              </div>
                            </div>

                            {/* Bottom Aluminum Base Lip */}
                            <div className="w-[106%] h-3.5 bg-gradient-to-b from-[#2a2e39] to-[#181a20] rounded-b-xl border-t border-white/10 shadow-lg flex items-center justify-center relative -mt-0.5">
                              <div className="w-16 h-1 bg-[#101217] rounded-full opacity-60" />
                            </div>
                          </div>
                        )}

                        {/* CARD CHASSIS: Modern Floating Glass Card (Derry Shots Style) */}
                        {mockupDevice === 'card' && (
                          <div
                            className="relative w-full h-full shadow-2xl border border-white/10 overflow-hidden flex flex-col"
                            style={{
                              borderRadius: `${mockupCornerRadius}px`
                            }}
                          >
                            {mockupScreenshotUrl ? (
                              <img
                                src={mockupScreenshotUrl}
                                alt="Card Screen"
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              renderSvgCanvas('rounded-[inherit]')
                            )}

                            {mockupGlassSheen && (
                              <div
                                className="absolute inset-0 pointer-events-none z-30"
                                style={{
                                  background: 'linear-gradient(135deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.03) 45%, transparent 70%)'
                                }}
                              />
                            )}

                            {mockupWatermark && (
                              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-40 px-3 py-1 rounded-full bg-black/80 backdrop-blur-md border border-white/10 text-[10px] font-bold text-white flex items-center gap-1.5 shadow-lg pointer-events-none">
                                <span className="w-1.5 h-1.5 rounded-full bg-pink-500 animate-pulse" />
                                <span>{mockupWatermarkText || 'Made with Derry'}</span>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  ) : (
                    /* STANDARD CLEAN CANVAS STAGE */
                    renderSvgCanvas('rounded-2xl shadow-2xl border border-slate-800/80')
                  )}
                </div>
              );
            })()}
          

          {/* Canvas Floating Pro Editor Dock (Colors + Controls) */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1.5 pointer-events-auto max-w-[96%]">
            {/* Quick Color Palette Swatches Bar */}
            <div className="flex items-center gap-1.5 p-1 px-2.5 rounded-xl bg-slate-900/90 border border-slate-700/80 shadow-xl backdrop-blur-md overflow-x-auto max-w-full">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-1 whitespace-nowrap">Colors:</span>
              {QUICK_PALETTE_SWATCHES.map(sw => (
                <button
                  key={sw.hex}
                  onClick={() => handleApplyColorSwatch(sw.hex)}
                  className="w-5 h-5 rounded-md border border-slate-700/80 shadow-sm transition hover:scale-125 active:scale-95 cursor-pointer flex-shrink-0"
                  style={{ background: sw.hex }}
                  title={sw.name}
                />
              ))}
            </div>

            {/* Canvas Floating Pro Editor Control Deck */}
            <div className="flex items-center gap-2 p-1.5 px-3 rounded-2xl bg-slate-900/95 border border-slate-700/80 shadow-2xl backdrop-blur-md text-xs flex-wrap justify-center">

              {/* Zoom Controls */}
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setZoom(z => Math.max(0.3, Number((z / 1.2).toFixed(2))))}
                  className="p-1 rounded text-slate-300 hover:text-white hover:bg-slate-800 transition"
                  title="Zoom Out"
                >
                  <ZoomOut className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => { setZoom(1); setPan({ x: 0, y: 0 }); }}
                  className="px-2 py-0.5 rounded text-[11px] font-mono font-bold text-cyan-300 hover:bg-slate-800 transition"
                  title="Reset Zoom (100%)"
                >
                  {Math.round(zoom * 100)}%
                </button>
                <button
                  onClick={() => setZoom(z => Math.min(3.0, Number((z * 1.2).toFixed(2))))}
                  className="p-1 rounded text-slate-300 hover:text-white hover:bg-slate-800 transition"
                  title="Zoom In"
                >
                  <ZoomIn className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="w-[1px] h-4 bg-slate-700 hidden sm:block" />

              {/* Item Quick Actions if selected & active at playhead */}
              {selectedItem && (timelineMode !== 'layers' || (currentTime >= (selectedItem.startTime || 0) && currentTime <= ((selectedItem.startTime || 0) + (selectedItem.duration || totalDuration)))) ? (
                <div className="flex items-center gap-1">
                  {/* Alignment buttons */}
                  <button
                    onClick={() => handleAlign('center-h')}
                    className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition"
                    title="Center Horizontally"
                  >
                    <AlignCenter className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => handleAlign('center-v')}
                    className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition"
                    title="Center Vertically"
                  >
                    <AlignVerticalDistributeCenter className="w-3.5 h-3.5" />
                  </button>

                  <div className="w-[1px] h-4 bg-slate-700" />

                  <button
                    onClick={handleDuplicateItem}
                    className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition"
                    title="Duplicate (Ctrl+D)"
                  >
                    <Copy className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => handleDeleteItem()}
                    className="p-1.5 rounded-lg text-rose-400 hover:text-rose-300 hover:bg-slate-800 transition"
                    title="Delete (Del)"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>

                  <div className="w-[1px] h-4 bg-slate-700" />

                  <button
                    onClick={handleBringToFront}
                    className="px-2 py-1 rounded text-[11px] font-bold text-slate-300 hover:bg-slate-800 transition"
                    title="Bring to Front"
                  >
                    Front
                  </button>
                  <button
                    onClick={handleSendToBack}
                    className="px-2 py-1 rounded text-[11px] font-bold text-slate-300 hover:bg-slate-800 transition"
                    title="Send to Back"
                  >
                    Back
                  </button>
                </div>
              ) : (
                <span className="text-[11px] text-slate-400 font-mono">
                  {canvasItems.length} Layers &bull; {currentPreset.width}×{currentPreset.height} &bull; Click or Drag element to edit
                </span>
              )}
            </div>
          </div>
        </main>

        {/* ============================================================== */}
        {/* DIFFUSION STUDIO RESIZABLE VIEWPORT SPLITTER */}
        {/* ============================================================== */}
        <div
          onPointerDown={handleSplitterPointerDown}
          onDoubleClick={() => setTimelineMinimized(prev => !prev)}
          className={`h-2 w-full transition-colors cursor-ns-resize relative z-30 group flex items-center justify-center select-none border-t border-b flex-shrink-0 ${
            isResizingTimeline
              ? 'bg-cyan-500 border-cyan-400'
              : 'bg-[#15171f] hover:bg-cyan-600/80 border-[#22242c]'
          }`}
          title="Drag up/down to resize Viewport / Timeline height (Double click to minimize/expand)"
        >
          <div className="w-14 h-1 rounded-full bg-slate-600 group-hover:bg-white transition-colors" />
        </div>

        {/* ============================================================== */}
        {/* DIFFUSION STUDIO PRO TIMELINE & MULTI-TRACK CONTROLS */}
        {/* ============================================================== */}
        <div
          style={{ height: timelineMinimized ? 38 : timelineHeight }}
          className="w-full bg-[#0d0f14] flex flex-col flex-shrink-0 relative select-none z-20 overflow-hidden transition-all duration-150"
        >
          {/* Timeline Header Toolbar */}
          <div className="h-9 px-3 bg-[#111319] border-b border-[#22242c] flex items-center justify-between text-xs flex-shrink-0">
            {/* Left Controls: Play/Pause, Loop, Time counter, Split */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsPlaying(p => !p)}
                className={`p-1.5 rounded-lg transition flex items-center justify-center cursor-pointer active:scale-95 ${
                  isPlaying
                    ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/30'
                    : 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/30 hover:bg-cyan-400'
                }`}
                title="Play / Pause (Space)"
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current ml-0.5" />}
              </button>

              <button
                type="button"
                onClick={() => setCurrentTime(0)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition cursor-pointer"
                title="Rewind to Start (00:00)"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>

              <button
                type="button"
                onClick={() => setIsLooping(l => !l)}
                className={`p-1.5 rounded-lg transition cursor-pointer ${
                  isLooping ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/40' : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
                title={isLooping ? 'Disable Loop' : 'Enable Loop'}
              >
                <Repeat className="w-3.5 h-3.5" />
              </button>

              <div className="w-[1px] h-4 bg-slate-800 mx-1 hidden sm:block" />

              {/* Time display: 00:01.20 / 00:05.00 */}
              <div className="font-mono text-[11px] font-bold tracking-wider px-2 py-0.5 rounded-md bg-slate-900 border border-slate-800 text-cyan-300">
                <span>00:{currentTime.toFixed(2).padStart(5, '0')}</span>
                <span className="text-slate-500 mx-1">/</span>
                <span className="text-slate-400">00:{totalDuration.toFixed(2).padStart(5, '0')}</span>
              </div>

              {/* Split Clip Button */}
              <button
                type="button"
                onClick={handleSplitClipAtPlayhead}
                disabled={!selectedItem}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 disabled:opacity-30 disabled:pointer-events-none transition flex items-center gap-1 text-[11px] cursor-pointer"
                title="Split Selected Clip at Playhead"
              >
                <Scissors className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Split</span>
              </button>

              {/* Keyframe Controls Pod (◆) */}
              <div className="flex items-center gap-0.5 bg-slate-900 border border-slate-800 rounded-lg p-0.5">
                <button
                  type="button"
                  onClick={handlePrevKeyframe}
                  disabled={!selectedItem || !selectedItem.keyframes?.length}
                  className="p-1 rounded text-slate-400 hover:text-white disabled:opacity-30 disabled:pointer-events-none transition cursor-pointer"
                  title="Previous Keyframe (◀)"
                >
                  <span className="text-[10px]">◀</span>
                </button>
                <button
                  type="button"
                  onClick={handleToggleKeyframe}
                  disabled={!selectedItem}
                  className={`px-2 py-0.5 rounded text-xs font-bold transition flex items-center gap-1 cursor-pointer ${
                    hasKeyframeAtPlayhead
                      ? 'bg-amber-500/20 text-amber-300 border border-amber-500/50 shadow-sm'
                      : 'text-cyan-400 hover:bg-cyan-500/20 hover:text-white'
                  }`}
                  title={hasKeyframeAtPlayhead ? `Remove Keyframe at ${currentTime.toFixed(2)}s` : `Add Keyframe at ${currentTime.toFixed(2)}s (◆)`}
                >
                  <span className="text-xs font-black">{hasKeyframeAtPlayhead ? '◆' : '◇'}</span>
                  <span className="hidden sm:inline text-[11px] font-bold">Keyframe</span>
                </button>
                <button
                  type="button"
                  onClick={handleNextKeyframe}
                  disabled={!selectedItem || !selectedItem.keyframes?.length}
                  className="p-1 rounded text-slate-400 hover:text-white disabled:opacity-30 disabled:pointer-events-none transition cursor-pointer"
                  title="Next Keyframe (▶)"
                >
                  <span className="text-[10px]">▶</span>
                </button>
                {selectedItem?.keyframes?.length > 0 && (
                  <span className="text-[9px] font-mono text-cyan-300 px-1 border-l border-slate-800">
                    {selectedItem.keyframes.length} ◆
                  </span>
                )}
              </div>
            </div>

            {/* Middle Switcher: Canva Storyboard vs Multi-Track Layers */}
            <div className="hidden md:flex items-center gap-1 bg-slate-900/90 p-0.5 rounded-lg border border-slate-800">
              <button
                type="button"
                onClick={() => setTimelineMode('storyboard')}
                className={`px-2.5 py-0.5 rounded-md text-[11px] font-bold transition flex items-center gap-1.5 cursor-pointer ${
                  timelineMode === 'storyboard'
                    ? 'bg-purple-500/20 text-purple-300 border border-purple-500/40 shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Film className="w-3 h-3" />
                <span>Canva Scenes</span>
              </button>
              <button
                type="button"
                onClick={() => setTimelineMode('layers')}
                className={`px-2.5 py-0.5 rounded-md text-[11px] font-bold transition flex items-center gap-1.5 cursor-pointer ${
                  timelineMode === 'layers'
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Layers className="w-3 h-3" />
                <span>Multi-Track</span>
              </button>
            </div>

            {/* Right Controls: Duration selector, Minimize toggle */}
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1 text-[11px] text-slate-400">
                <span className="hidden sm:inline">Duration:</span>
                <select
                  value={totalDuration}
                  onChange={(e) => setTotalDuration(Number(e.target.value))}
                  className="bg-slate-900 border border-slate-800 text-white rounded px-1.5 py-0.5 text-[11px] font-mono cursor-pointer"
                >
                  <option value={3.0}>3.0s</option>
                  <option value={5.0}>5.0s</option>
                  <option value={10.0}>10.0s</option>
                  <option value={15.0}>15.0s</option>
                </select>
              </div>

              <div className="w-[1px] h-4 bg-slate-800" />

              <button
                type="button"
                onClick={() => setTimelineMinimized(m => !m)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition flex items-center gap-1 text-[11px] cursor-pointer"
                title={timelineMinimized ? "Expand Timeline" : "Minimize Timeline"}
              >
                {timelineMinimized ? <ChevronsUp className="w-3.5 h-3.5 text-cyan-400" /> : <ChevronsDown className="w-3.5 h-3.5" />}
                <span className="hidden sm:inline">{timelineMinimized ? 'Expand' : 'Minimize'}</span>
              </button>
            </div>
          </div>

          {/* Timeline Body (visible when not minimized) */}
          {!timelineMinimized && (
            timelineMode === 'storyboard' ? (
              <div className="flex-1 flex flex-col bg-[#0b0c10] overflow-hidden">
                {/* Storyboard Filmstrip row */}
                <div className="flex-1 flex items-center gap-3 px-4 py-2 overflow-x-auto select-none">
                  {scenes.map((scene, idx) => {
                    const isActive = idx === activeSceneIndex;
                    return (
                      <React.Fragment key={scene.id}>
                        {/* Scene Card */}
                        <div
                          onClick={() => setActiveSceneIndex(idx)}
                          className={`w-44 h-full rounded-xl border relative flex flex-col justify-between overflow-hidden cursor-pointer transition-all flex-shrink-0 group ${
                            isActive
                              ? 'bg-gradient-to-b from-purple-950/40 to-slate-900 border-purple-500 shadow-lg shadow-purple-500/20 ring-1 ring-purple-400'
                              : 'bg-slate-900/80 hover:bg-slate-800/80 border-slate-800 hover:border-slate-700'
                          }`}
                        >
                          {/* Scene Card Top Bar */}
                          <div className="h-6 px-2 bg-black/40 flex items-center justify-between text-[10px] font-bold">
                            <span className="flex items-center gap-1 text-slate-300">
                              <span className={`w-3.5 h-3.5 rounded-full flex items-center justify-center text-[9px] ${
                                isActive ? 'bg-purple-500 text-white font-extrabold' : 'bg-slate-800 text-slate-400'
                              }`}>
                                {idx + 1}
                              </span>
                              <span className="truncate max-w-[85px]">{scene.title || `Scene ${idx + 1}`}</span>
                            </span>
                            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleDuplicateScene(idx);
                                }}
                                className="p-0.5 rounded text-slate-400 hover:text-white"
                                title="Duplicate Scene"
                              >
                                <Copy className="w-2.5 h-2.5" />
                              </button>
                              {scenes.length > 1 && (
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleDeleteScene(idx);
                                  }}
                                  className="p-0.5 rounded text-slate-400 hover:text-rose-400"
                                  title="Delete Scene"
                                >
                                  <Trash2 className="w-2.5 h-2.5" />
                                </button>
                              )}
                            </div>
                          </div>

                          {/* Scene Card Mini Thumbnail Canvas */}
                          <div className="flex-1 flex items-center justify-center p-2 relative overflow-hidden bg-slate-950/60">
                            <div
                              className="w-24 h-14 rounded border border-slate-800/80 shadow-md flex items-center justify-center relative overflow-hidden text-center"
                              style={{
                                background: scene.bgType === 'solid'
                                  ? (scene.bgColor || '#0f172a')
                                  : `linear-gradient(${scene.bgGradient?.angle || 135}deg, ${scene.bgGradient?.from || '#0f172a'}, ${scene.bgGradient?.to || '#1e1b4b'})`
                              }}
                            >
                              <div className="text-[10px] text-white/90 font-bold px-1 py-0.5 rounded bg-black/40 backdrop-blur-xs truncate max-w-[90%]">
                                {scene.items?.length || 0} elements
                              </div>
                            </div>
                          </div>

                          {/* Scene Card Bottom Duration Pill */}
                          <div className="h-6 px-2 bg-black/40 flex items-center justify-between text-[10px]">
                            <span className="text-slate-400 font-mono text-[9px]">
                              {scene.items?.length || 0} layers
                            </span>
                            <select
                              value={scene.duration}
                              onClick={(e) => e.stopPropagation()}
                              onChange={(e) => handleSetSceneDuration(idx, Number(e.target.value))}
                              className="bg-purple-950/60 border border-purple-500/40 text-purple-200 rounded px-1 text-[10px] font-mono cursor-pointer"
                            >
                              <option value={2.0}>2.0s</option>
                              <option value={3.0}>3.0s</option>
                              <option value={4.0}>4.0s</option>
                              <option value={5.0}>5.0s</option>
                              <option value={8.0}>8.0s</option>
                              <option value={10.0}>10.0s</option>
                            </select>
                          </div>
                        </div>

                        {/* Inter-Scene Transition Connector Button */}
                        {idx < scenes.length - 1 && (
                          <div className="flex flex-col items-center justify-center flex-shrink-0">
                            <button
                              type="button"
                              onClick={() => {
                                const transIds = TRANSITIONS_LIST.map(t => t.id);
                                const currIdx = transIds.indexOf(scene.transition || 'fade');
                                const nextId = transIds[(currIdx + 1) % transIds.length];
                                handleSetSceneTransition(idx, nextId);
                                videoAudio.playSfx('whoosh');
                              }}
                              className="p-1.5 rounded-full bg-slate-900 hover:bg-purple-600/30 border border-purple-500/40 hover:border-purple-400 text-purple-300 transition flex items-center gap-1 shadow-md cursor-pointer text-[10px] font-bold"
                              title={`Transition: ${scene.transition || 'fade'} (Click to cycle)`}
                            >
                              <span>⚡</span>
                              <span className="capitalize">{scene.transition || 'fade'}</span>
                            </button>
                          </div>
                        )}
                      </React.Fragment>
                    );
                  })}

                  {/* Add Scene Card */}
                  <button
                    type="button"
                    onClick={handleAddScene}
                    className="w-36 h-full rounded-xl border-2 border-dashed border-slate-700 hover:border-purple-400 hover:bg-purple-500/10 text-slate-400 hover:text-purple-300 transition flex flex-col items-center justify-center gap-1.5 cursor-pointer flex-shrink-0"
                    title="Add New Scene"
                  >
                    <Plus className="w-5 h-5" />
                    <span className="text-[11px] font-bold">+ Add Scene</span>
                  </button>
                </div>

                {/* Filmstrip Bottom Audio Track Ribbon */}
                <div className="h-6 px-4 bg-[#0e1017] border-t border-[#22242c] flex items-center justify-between text-[10px] text-slate-400 flex-shrink-0">
                  <div className="flex items-center gap-2">
                    <Music className="w-3 h-3 text-cyan-400" />
                    <span className="font-bold text-slate-300">BGM:</span>
                    <select
                      value={selectedBgmTrack}
                      onChange={(e) => setSelectedBgmTrack(e.target.value)}
                      className="bg-slate-900 border border-slate-800 text-cyan-300 rounded px-1.5 py-0.5 text-[10px] cursor-pointer"
                    >
                      {BGM_TRACKS.map(t => (
                        <option key={t.id} value={t.id}>{t.icon} {t.name}</option>
                      ))}
                    </select>
                  </div>

                  <div className="flex items-center gap-3 font-mono">
                    <span>Scenes: {scenes.length}</span>
                    <span className="text-purple-300 font-bold">Total Duration: {totalVideoDuration.toFixed(1)}s</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex-1 flex overflow-hidden">
              {/* Left Column: Track Layer Headers */}
              <div className="w-52 sm:w-60 border-r border-[#22242c] bg-[#111319] flex flex-col flex-shrink-0 overflow-y-auto">
                <div className="h-6 px-3 bg-[#0d0f14] border-b border-[#22242c] text-[10px] font-bold text-slate-400 uppercase tracking-wider flex items-center justify-between">
                  <span>Tracks ({canvasItems.length})</span>
                  <span>State</span>
                </div>
                <div className="divide-y divide-slate-800/50">
                  {canvasItems.map((item, idx) => {
                    const isSel = selectedItemId === item.id;
                    return (
                      <div
                        key={item.id}
                        onClick={() => {
                          setSelectedItemId(item.id);
                          const start = item.startTime !== undefined ? item.startTime : 0;
                          const dur = item.duration !== undefined ? item.duration : totalDuration;
                          if (currentTime < start || currentTime > start + dur) {
                            setCurrentTime(start);
                          }
                        }}
                        className={`h-8 px-2.5 flex items-center justify-between text-xs cursor-pointer transition ${
                          isSel ? 'bg-cyan-500/15 text-cyan-300 font-bold border-l-2 border-cyan-400' : 'text-slate-300 hover:bg-slate-800/40'
                        }`}
                      >
                        <div className="flex items-center gap-2 truncate pr-2">
                          <span className="text-[11px] opacity-70">
                            {item.type === 'text' ? '✍️' : item.type === 'shape' ? '🔷' : item.type === 'drawing' ? '🖌️' : '🏃'}
                          </span>
                          <span className="truncate text-[11px]">
                            {item.title || item.name || item.text?.slice(0, 16) || `Layer ${idx + 1}`}
                          </span>
                        </div>
                        <div className="flex items-center gap-1 flex-shrink-0">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleToggleItemHidden(item.id);
                            }}
                            className="p-1 rounded text-slate-400 hover:text-white hover:bg-slate-700/60 transition cursor-pointer"
                            title={item.hidden ? "Show Layer" : "Hide Layer"}
                          >
                            {item.hidden ? <EyeOff className="w-3 h-3 text-rose-400" /> : <Eye className="w-3 h-3" />}
                          </button>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleToggleItemLocked(item.id);
                            }}
                            className="p-1 rounded text-slate-400 hover:text-white hover:bg-slate-700/60 transition cursor-pointer"
                            title={item.locked ? "Unlock Layer" : "Lock Layer"}
                          >
                            {item.locked ? <Lock className="w-3 h-3 text-amber-400" /> : <Unlock className="w-3 h-3" />}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Right Column: Time Ruler & Clip Lanes */}
              <div
                ref={rulerTrackRef}
                onPointerDown={handleRulerPointerDown}
                className="flex-1 bg-[#0b0c10] flex flex-col overflow-x-auto relative cursor-crosshair select-none"
              >
                {/* Time Ruler (Seconds and ticks) */}
                <div className="h-6 bg-[#0e1017] border-b border-[#22242c] relative flex items-center flex-shrink-0">
                  {/* Second ticks across totalDuration */}
                  {Array.from({ length: Math.ceil(totalDuration) + 1 }).map((_, sec) => {
                    const leftPct = (sec / totalDuration) * 100;
                    if (leftPct > 100) return null;
                    return (
                      <div
                        key={sec}
                        className="absolute top-0 bottom-0 flex flex-col justify-between border-l border-slate-700/80 pointer-events-none"
                        style={{ left: `${leftPct}%` }}
                      >
                        <span className="text-[9px] font-mono text-slate-400 pl-1 font-bold">
                          {sec}s
                        </span>
                        <div className="w-[1px] h-1.5 bg-slate-600" />
                      </div>
                    );
                  })}
                </div>

                {/* Vertical Scrubber Needle Line (Red Playhead) */}
                <div
                  className="absolute top-0 bottom-0 z-30 pointer-events-none flex flex-col items-center"
                  style={{ left: `${(currentTime / totalDuration) * 100}%` }}
                >
                  {/* Playhead marker pin */}
                  <div className="w-3 h-3 bg-rose-500 rotate-45 -translate-y-1 shadow-[0_0_8px_rgba(244,63,94,0.9)]" />
                  {/* Needle line */}
                  <div className="w-[2px] flex-1 bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.8)]" />
                </div>

                {/* Layer Clip Lanes */}
                <div className="flex-1 divide-y divide-slate-800/30 overflow-y-auto">
                  {canvasItems.map((item, idx) => {
                    const isSel = selectedItemId === item.id;
                    const start = item.startTime !== undefined ? item.startTime : 0;
                    const dur = item.duration !== undefined ? item.duration : totalDuration;
                    const leftPct = Math.max(0, Math.min(100, (start / totalDuration) * 100));
                    const widthPct = Math.max(3, Math.min(100 - leftPct, (dur / totalDuration) * 100));

                    return (
                      <div
                        key={item.id}
                        className="h-8 relative flex items-center px-1"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedItemId(item.id);
                          const start = item.startTime !== undefined ? item.startTime : 0;
                          const dur = item.duration !== undefined ? item.duration : totalDuration;
                          if (currentTime < start || currentTime > start + dur) {
                            setCurrentTime(start);
                          }
                        }}
                      >
                        {/* Interactive Clip Bar */}
                        <div
                          onPointerDown={(e) => handleClipDragStart(e, item)}
                          className={`absolute h-6 rounded-md px-2 flex items-center justify-between text-[11px] font-semibold cursor-grab active:cursor-grabbing transition-shadow select-none ${
                            isSel
                              ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-lg shadow-cyan-500/25 ring-2 ring-cyan-400'
                              : 'bg-slate-800/90 hover:bg-slate-700/90 text-slate-200 border border-slate-700/80'
                          }`}
                          style={{
                            left: `${leftPct}%`,
                            width: `${widthPct}%`
                          }}
                          title={`Drag to shift timing: ${start.toFixed(1)}s - ${(start + dur).toFixed(1)}s`}
                        >
                          <span className="truncate">
                            {item.title || item.name || item.text?.slice(0, 14) || `Clip ${idx + 1}`}
                          </span>

                          {/* Keyframe Diamond Badges (◆) along the clip bar */}
                          {item.keyframes && item.keyframes.map(kf => {
                            const kfPct = Math.max(0, Math.min(100, ((kf.time - start) / dur) * 100));
                            const isAtPlayhead = Math.abs(currentTime - kf.time) < 0.08;
                            return (
                              <div
                                key={kf.id || kf.time}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setCurrentTime(kf.time);
                                  videoAudio.playSfx('ding');
                                }}
                                className={`absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-2.5 h-2.5 rotate-45 transition-transform hover:scale-150 z-20 cursor-pointer ${
                                  isAtPlayhead
                                    ? 'bg-amber-400 shadow-[0_0_8px_#f59e0b] scale-125'
                                    : 'bg-cyan-300 shadow-sm border border-slate-900'
                                }`}
                                style={{ left: `${kfPct}%` }}
                                title={`Keyframe at ${kf.time.toFixed(2)}s (Click to Seek)`}
                              />
                            );
                          })}

                          <span className="text-[9px] font-mono opacity-80 pl-1">
                            {dur.toFixed(1)}s
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
            )
          )}
        </div>
      </div>

        {/* ============================================================== */}
        {/* RIGHT PROPERTY INSPECTOR */}
        {/* ============================================================== */}
        <aside className={`w-full lg:w-72 lg:min-w-[280px] border-l p-4 flex flex-col flex-shrink-0 text-xs overflow-y-auto ${
          appTheme === 'dark' ? 'bg-[#121319] border-[#22242c]' : 'bg-white border-slate-200'
        }`}>
          {selectedItem ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-cyan-400" />
                  <span className="font-bold uppercase tracking-wider text-white">
                    {selectedItem.type}: {selectedItem.title || selectedItem.name || selectedItem.text?.slice(0, 12) || 'Element'}
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => updateActiveItem({ hidden: !selectedItem.hidden })}
                    className="p-1 rounded text-slate-400 hover:text-white"
                    title={selectedItem.hidden ? 'Show' : 'Hide'}
                  >
                    {selectedItem.hidden ? <EyeOff className="w-3.5 h-3.5 text-rose-400" /> : <Eye className="w-3.5 h-3.5" />}
                  </button>
                  <button
                    onClick={() => updateActiveItem({ locked: !selectedItem.locked })}
                    className="p-1 rounded text-slate-400 hover:text-white"
                    title={selectedItem.locked ? 'Unlock' : 'Lock'}
                  >
                    {selectedItem.locked ? <Lock className="w-3.5 h-3.5 text-amber-400" /> : <Unlock className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              {/* Position & Scale Sliders */}
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-slate-400 mb-1">
                    <span>Size / Scale</span>
                    <span className="font-mono text-cyan-300">{(selectedItem.scale || 1).toFixed(2)}x</span>
                  </div>
                  <input
                    type="range"
                    min="0.2"
                    max="5.0"
                    step="0.05"
                    value={selectedItem.scale || 1}
                    onChange={(e) => updateActiveItem({ scale: parseFloat(e.target.value) })}
                    className="w-full accent-cyan-400 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-slate-400 mb-1">
                    <span>Rotation</span>
                    <span className="font-mono text-cyan-300">{selectedItem.rotation || 0}°</span>
                  </div>
                  <input
                    type="range"
                    min="-180"
                    max="180"
                    step="1"
                    value={selectedItem.rotation || 0}
                    onChange={(e) => updateActiveItem({ rotation: parseInt(e.target.value) })}
                    className="w-full accent-cyan-400 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-slate-400 mb-1">
                    <span>Opacity</span>
                    <span className="font-mono text-cyan-300">{Math.round((selectedItem.opacity !== undefined ? selectedItem.opacity : 1) * 100)}%</span>
                  </div>
                  <input
                    type="range"
                    min="0.1"
                    max="1.0"
                    step="0.05"
                    value={selectedItem.opacity !== undefined ? selectedItem.opacity : 1}
                    onChange={(e) => updateActiveItem({ opacity: parseFloat(e.target.value) })}
                    className="w-full accent-cyan-400 cursor-pointer"
                  />
                </div>

                <div className="flex items-center justify-between pt-1">
                  <button
                    onClick={() => updateActiveItem({ flipH: !selectedItem.flipH })}
                    className={`px-3 py-1.5 rounded-lg border font-bold ${
                      selectedItem.flipH ? 'bg-cyan-500/20 text-cyan-300 border-cyan-400' : 'bg-slate-900 border-slate-700 text-slate-400'
                    }`}
                  >
                    Flip H
                  </button>
                  <button
                    onClick={() => updateActiveItem({ flipV: !selectedItem.flipV })}
                    className={`px-3 py-1.5 rounded-lg border font-bold ${
                      selectedItem.flipV ? 'bg-cyan-500/20 text-cyan-300 border-cyan-400' : 'bg-slate-900 border-slate-700 text-slate-400'
                    }`}
                  >
                    Flip V
                  </button>
                </div>
              </div>

              {/* Keyframe Motion Dynamics Section (◆) */}
              <div className="p-3 rounded-2xl bg-gradient-to-b from-purple-950/30 to-slate-900 border border-purple-500/30 space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                  <div className="flex items-center gap-2">
                    <span className="text-amber-400 font-extrabold text-sm">◆</span>
                    <span className="font-extrabold text-white text-xs">Keyframe Motion (◆)</span>
                  </div>
                  <span className="text-[10px] font-mono text-purple-300 font-bold px-2 py-0.5 rounded-full bg-purple-500/20 border border-purple-500/30">
                    {selectedItem.keyframes?.length || 0} Keyframes
                  </span>
                </div>

                {/* Add / Remove Keyframe at Playhead */}
                <button
                  type="button"
                  onClick={handleToggleKeyframe}
                  className={`w-full py-2 rounded-xl text-xs font-bold transition flex items-center justify-center gap-2 cursor-pointer shadow-md ${
                    hasKeyframeAtPlayhead
                      ? 'bg-amber-500/20 text-amber-300 border border-amber-500/50 hover:bg-amber-500/30'
                      : 'bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-400 hover:to-cyan-400 text-white shadow-purple-500/25 active:scale-95'
                  }`}
                >
                  <span className="text-sm font-black">{hasKeyframeAtPlayhead ? '◆' : '◇+'}</span>
                  <span>{hasKeyframeAtPlayhead ? `Remove Keyframe at ${currentTime.toFixed(2)}s` : `Add Keyframe at ${currentTime.toFixed(2)}s`}</span>
                </button>

                {/* Instant Keyframe Motion Presets */}
                <div>
                  <span className="text-[10px] text-slate-400 font-bold block mb-1.5 uppercase tracking-wider">
                    Instant Motion Presets:
                  </span>
                  <div className="grid grid-cols-2 gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleApplyKeyframePreset('glide_right')}
                      className="p-1.5 rounded-lg bg-slate-800/80 hover:bg-purple-600/30 border border-slate-700/80 text-[10px] font-bold text-slate-200 transition text-left flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>🚀</span>
                      <span>Glide In</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleApplyKeyframePreset('zoom_pop')}
                      className="p-1.5 rounded-lg bg-slate-800/80 hover:bg-purple-600/30 border border-slate-700/80 text-[10px] font-bold text-slate-200 transition text-left flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>🔍</span>
                      <span>Zoom Pop</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleApplyKeyframePreset('spin_drop')}
                      className="p-1.5 rounded-lg bg-slate-800/80 hover:bg-purple-600/30 border border-slate-700/80 text-[10px] font-bold text-slate-200 transition text-left flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>🌀</span>
                      <span>Spin Drop</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleApplyKeyframePreset('path_drift')}
                      className="p-1.5 rounded-lg bg-slate-800/80 hover:bg-purple-600/30 border border-slate-700/80 text-[10px] font-bold text-slate-200 transition text-left flex items-center gap-1.5 cursor-pointer"
                    >
                      <span>🌊</span>
                      <span>Hover Drift</span>
                    </button>
                  </div>
                </div>

                {/* Keyframe List Table */}
                {selectedItem.keyframes?.length > 0 && (
                  <div className="space-y-1 max-h-36 overflow-y-auto pt-1">
                    {selectedItem.keyframes.map((kf, i) => {
                      const isNear = Math.abs(currentTime - kf.time) < 0.08;
                      return (
                        <div
                          key={kf.id || i}
                          onClick={() => {
                            setCurrentTime(kf.time);
                            videoAudio.playSfx('ding');
                          }}
                          className={`px-2 py-1.5 rounded-lg text-[10px] flex items-center justify-between transition cursor-pointer ${
                            isNear
                              ? 'bg-amber-500/20 text-amber-200 border border-amber-500/40 font-bold'
                              : 'bg-slate-950/60 hover:bg-slate-800 text-slate-300 border border-slate-800'
                          }`}
                        >
                          <div className="flex items-center gap-2">
                            <span className="text-amber-400 font-black">◆</span>
                            <span className="font-mono">{kf.time.toFixed(2)}s</span>
                            <span className="text-slate-500 text-[9px]">(x:{Math.round(kf.x)}, y:{Math.round(kf.y)})</span>
                          </div>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDeleteKeyframe(kf.id);
                            }}
                            className="p-0.5 rounded text-slate-400 hover:text-rose-400"
                            title="Delete this keyframe"
                          >
                            <Trash2 className="w-3 h-3" />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* 3D Tilt & Elevation Section */}
              <div className="pt-3 border-t border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-300 flex items-center gap-1.5">
                    <Box className="w-3.5 h-3.5 text-cyan-400" />
                    <span>3D Tilt & Elevation</span>
                  </span>
                  {((selectedItem.rotateX && selectedItem.rotateX !== 0) || (selectedItem.rotateY && selectedItem.rotateY !== 0) || (selectedItem.z && selectedItem.z !== 0)) && (
                    <button
                      onClick={() => updateActiveItem({ rotateX: 0, rotateY: 0, z: 0 })}
                      className="text-[10px] text-cyan-400 hover:underline"
                    >
                      Reset 3D
                    </button>
                  )}
                </div>

                <div>
                  <div className="flex justify-between text-slate-400 mb-1">
                    <span>3D Pitch (Tilt X)</span>
                    <span className="font-mono text-cyan-300">{selectedItem.rotateX || 0}°</span>
                  </div>
                  <input
                    type="range"
                    min="-60"
                    max="60"
                    value={selectedItem.rotateX || 0}
                    onChange={(e) => updateActiveItem({ rotateX: parseInt(e.target.value) })}
                    className="w-full accent-cyan-400 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-slate-400 mb-1">
                    <span>3D Yaw (Tilt Y)</span>
                    <span className="font-mono text-cyan-300">{selectedItem.rotateY || 0}°</span>
                  </div>
                  <input
                    type="range"
                    min="-60"
                    max="60"
                    value={selectedItem.rotateY || 0}
                    onChange={(e) => updateActiveItem({ rotateY: parseInt(e.target.value) })}
                    className="w-full accent-cyan-400 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-slate-400 mb-1">
                    <span>Z Elevation (Depth)</span>
                    <span className="font-mono text-cyan-300">{selectedItem.z || 0}px</span>
                  </div>
                  <input
                    type="range"
                    min="-80"
                    max="80"
                    value={selectedItem.z || 0}
                    onChange={(e) => updateActiveItem({ z: parseInt(e.target.value) })}
                    className="w-full accent-cyan-400 cursor-pointer"
                  />
                </div>
              </div>

              {/* Glow & Visual Filters Section */}
              <div className="pt-3 border-t border-slate-800 space-y-3">
                <span className="font-bold text-slate-300 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Effects & Glow</span>
                </span>

                <div>
                  <div className="flex justify-between text-slate-400 mb-1">
                    <span>Glow Blur</span>
                    <span className="font-mono text-cyan-300">{selectedItem.glowBlur || 0}px</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="range"
                      min="0"
                      max="40"
                      value={selectedItem.glowBlur || 0}
                      onChange={(e) => updateActiveItem({ glowBlur: parseInt(e.target.value) })}
                      className="flex-1 accent-cyan-400 cursor-pointer"
                    />
                    <input
                      type="color"
                      value={selectedItem.glowColor || '#38bdf8'}
                      onChange={(e) => updateActiveItem({ glowColor: e.target.value })}
                      className="w-6 h-6 rounded border border-slate-700 bg-transparent cursor-pointer p-0"
                      title="Glow Color"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-slate-400 mb-1">
                    <span>Brightness</span>
                    <span className="font-mono text-cyan-300">{selectedItem.brightness || 100}%</span>
                  </div>
                  <input
                    type="range"
                    min="50"
                    max="200"
                    value={selectedItem.brightness || 100}
                    onChange={(e) => updateActiveItem({ brightness: parseInt(e.target.value) })}
                    className="w-full accent-cyan-400 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-slate-400 mb-1">
                    <span>Saturation</span>
                    <span className="font-mono text-cyan-300">{selectedItem.saturation || 100}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="200"
                    value={selectedItem.saturation || 100}
                    onChange={(e) => updateActiveItem({ saturation: parseInt(e.target.value) })}
                    className="w-full accent-cyan-400 cursor-pointer"
                  />
                </div>
              </div>

              {/* Text specific controls */}
              {selectedItem.type === 'text' && (
                <div className="pt-3 border-t border-slate-800 space-y-3">
                  <div>
                    <span className="font-bold text-slate-300 block mb-1">Text Content</span>
                    <textarea
                      value={selectedItem.text}
                      onChange={(e) => updateActiveItem({ text: e.target.value })}
                      rows={2}
                      className="w-full p-2 rounded-xl bg-slate-900 border border-slate-700 text-white font-bold"
                    />
                  </div>

                  <div>
                    <span className="font-bold text-slate-300 block mb-1">Google Font</span>
                    <select
                      value={selectedItem.fontFamily}
                      onChange={(e) => updateActiveItem({ fontFamily: e.target.value })}
                      className="w-full p-2 rounded-xl bg-slate-900 border border-slate-700 text-white font-bold cursor-pointer"
                    >
                      {GOOGLE_FONTS_LIST.map(f => (
                        <option key={f.id} value={f.name}>{f.name} ({f.category})</option>
                      ))}
                    </select>
                  </div>

                  <div className="flex items-center justify-between">
                    <span>Fill Color</span>
                    <input
                      type="color"
                      value={selectedItem.textColor || '#ffffff'}
                      onChange={(e) => updateActiveItem({ textColor: e.target.value })}
                      className="w-7 h-7 rounded border border-slate-700 bg-transparent cursor-pointer p-0"
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <span>Stroke Outline</span>
                    <input
                      type="color"
                      value={selectedItem.strokeColor || '#000000'}
                      onChange={(e) => updateActiveItem({ strokeColor: e.target.value })}
                      className="w-7 h-7 rounded border border-slate-700 bg-transparent cursor-pointer p-0"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-slate-400 mb-1">
                      <span>Outline Thickness</span>
                      <span className="font-mono text-cyan-300">{selectedItem.strokeWidth || 0}px</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="12"
                      value={selectedItem.strokeWidth || 0}
                      onChange={(e) => updateActiveItem({ strokeWidth: parseInt(e.target.value) })}
                      className="w-full accent-cyan-400 cursor-pointer"
                    />
                  </div>

                  <div className="pt-2">
                    <label className="flex items-center justify-between cursor-pointer">
                      <span className="font-bold text-slate-200">Highlight Background Pill</span>
                      <input
                        type="checkbox"
                        checked={Boolean(selectedItem.bgPill)}
                        onChange={(e) => updateActiveItem({ bgPill: e.target.checked })}
                        className="w-4 h-4 accent-cyan-400 cursor-pointer"
                      />
                    </label>
                    {selectedItem.bgPill && (
                      <div className="mt-2 flex items-center justify-between">
                        <span className="text-[11px] text-slate-400">Pill Color:</span>
                        <input
                          type="color"
                          value={selectedItem.bgPillColor || '#dc2626'}
                          onChange={(e) => updateActiveItem({ bgPillColor: e.target.value })}
                          className="w-7 h-7 rounded border border-slate-700 bg-transparent cursor-pointer p-0"
                        />
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Icon / Stickman specific controls */}
              {selectedItem.type === 'icon' && (
                <div className="pt-3 border-t border-slate-800 space-y-3">
                  <div>
                    <span className="font-bold text-slate-300 block mb-1.5">Sticker Cutout Style</span>
                    <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-slate-900 border border-slate-800">
                      <button
                        onClick={() => updateActiveItem({ colorMode: 'white-sticker' })}
                        className={`py-1 rounded-lg font-bold text-[11px] cursor-pointer ${
                          selectedItem.colorMode === 'white-sticker' ? 'bg-cyan-500 text-slate-950 font-black' : 'text-slate-400'
                        }`}
                      >
                        White Sticker
                      </button>
                      <button
                        onClick={() => updateActiveItem({ colorMode: 'original' })}
                        className={`py-1 rounded-lg font-bold text-[11px] cursor-pointer ${
                          selectedItem.colorMode === 'original' ? 'bg-cyan-500 text-slate-950 font-black' : 'text-slate-400'
                        }`}
                      >
                        Original
                      </button>
                    </div>
                  </div>

                  {selectedItem.colorMode === 'white-sticker' && (
                    <div>
                      <div className="flex justify-between text-slate-400 mb-1">
                        <span>Sticker Border</span>
                        <span className="font-mono text-cyan-300">{selectedItem.stickerBorderWidth || 4}px</span>
                      </div>
                      <input
                        type="range"
                        min="2"
                        max="12"
                        value={selectedItem.stickerBorderWidth || 4}
                        onChange={(e) => updateActiveItem({ stickerBorderWidth: parseInt(e.target.value) })}
                        className="w-full accent-cyan-400 cursor-pointer"
                      />
                    </div>
                  )}

                  <div className="flex items-center justify-between">
                    <span>Custom Color</span>
                    <input
                      type="color"
                      value={selectedItem.customColor || '#ffffff'}
                      onChange={(e) => updateActiveItem({ customColor: e.target.value, colorMode: 'custom' })}
                      className="w-7 h-7 rounded border border-slate-700 bg-transparent cursor-pointer p-0"
                    />
                  </div>
                </div>
              )}

              {/* Shape specific controls */}
              {selectedItem.type === 'shape' && (
                <div className="pt-3 border-t border-slate-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <span>Fill Color</span>
                    <input
                      type="color"
                      value={selectedItem.fillColor || '#facc15'}
                      onChange={(e) => updateActiveItem({ fillColor: e.target.value })}
                      className="w-7 h-7 rounded border border-slate-700 bg-transparent cursor-pointer p-0"
                    />
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Border Stroke</span>
                    <input
                      type="color"
                      value={selectedItem.shapeStrokeColor || '#000000'}
                      onChange={(e) => updateActiveItem({ shapeStrokeColor: e.target.value })}
                      className="w-7 h-7 rounded border border-slate-700 bg-transparent cursor-pointer p-0"
                    />
                  </div>
                </div>
              )}

              {/* Drawing specific controls */}
              {selectedItem.type === 'drawing' && (
                <div className="pt-3 border-t border-slate-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <span>Stroke Color</span>
                    <input
                      type="color"
                      value={selectedItem.strokeColor || '#38bdf8'}
                      onChange={(e) => updateActiveItem({ strokeColor: e.target.value })}
                      className="w-7 h-7 rounded border border-slate-700 bg-transparent cursor-pointer p-0"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between text-slate-400 mb-1">
                      <span>Stroke Width</span>
                      <span className="font-mono text-cyan-300">{selectedItem.strokeWidth || 6}px</span>
                    </div>
                    <input
                      type="range"
                      min="2"
                      max="36"
                      value={selectedItem.strokeWidth || 6}
                      onChange={(e) => updateActiveItem({ strokeWidth: parseInt(e.target.value) })}
                      className="w-full accent-cyan-400 cursor-pointer"
                    />
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-center p-4 text-slate-500">
              <Move className="w-8 h-8 mb-2 opacity-50" />
              <p className="font-bold text-xs text-slate-400">No Element Selected</p>
              <p className="text-[11px] mt-1">Tap any stickman, text, shape or drawing to resize, rotate, 3D tilt, and style it</p>
            </div>
          )}

          {/* Quick Layers Stack at bottom of inspector */}
          <div className="mt-auto pt-4 border-t border-slate-800">
            <span className="font-bold text-slate-400 uppercase tracking-wider block mb-2 text-[10px]">
              Layers Stack ({canvasItems.length})
            </span>
            <div className="space-y-1 max-h-36 overflow-y-auto pr-1">
              {[...canvasItems].reverse().map(item => (
                <div
                  key={item.id}
                  onClick={() => setSelectedItemId(item.id)}
                  className={`p-1.5 px-2.5 rounded-lg flex items-center justify-between cursor-pointer text-[11px] transition ${
                    selectedItemId === item.id ? 'bg-cyan-500/20 text-cyan-300 font-bold border border-cyan-500/30' : 'hover:bg-slate-800/60 text-slate-400'
                  }`}
                >
                  <span className="truncate">{item.title || item.name || item.text || item.type}</span>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        updateActiveItem({ hidden: !item.hidden });
                      }}
                      className="p-1 hover:text-white opacity-60 hover:opacity-100"
                      title={item.hidden ? 'Show' : 'Hide'}
                    >
                      {item.hidden ? <EyeOff className="w-3 h-3 text-rose-400" /> : <Eye className="w-3 h-3" />}
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteItem(item.id);
                      }}
                      className="p-1 hover:text-rose-400 opacity-60 hover:opacity-100"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </aside>

      </div>
    </div>
  );
}
