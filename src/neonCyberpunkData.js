// Iconderry Neon & Cyberpunk Mega Pack
export const NEON_CYBERPUNK_ELEMENTS = [
  {
    "id": "neon-cyber-skull-01",
    "title": "Cyberpunk Visor Masked Skull",
    "category": "Neon & Cyberpunk",
    "pack": "Neon & Cyberpunk",
    "tags": "neon, cyberpunk, skull, visor, sci-fi, glow, futuristic, dark",
    "svgCode": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 200 200\" fill=\"none\">\n  <defs>\n    <filter id=\"neonPinkGlow\" x=\"-50%\" y=\"-50%\" width=\"200%\" height=\"200%\">\n      <feGaussianBlur stdDeviation=\"6\" result=\"blur\"/>\n      <feComposite in=\"SourceGraphic\" in2=\"blur\" operator=\"over\"/>\n    </filter>\n  </defs>\n  <!-- Skull Outline -->\n  <path d=\"M50 85 C50 45 80 25 100 25 C120 25 150 45 150 85 C150 110 138 125 135 140 H65 C62 125 50 110 50 85 Z\" stroke=\"#ec4899\" stroke-width=\"4\" filter=\"url(#neonPinkGlow)\" fill=\"#090514\"/>\n  <!-- Cyber Visor -->\n  <polygon points=\"40,80 160,80 150,110 50,110\" fill=\"#06b6d4\" stroke=\"#22d3ee\" stroke-width=\"3\" filter=\"url(#neonPinkGlow)\"/>\n  <!-- Teeth -->\n  <g stroke=\"#06b6d4\" stroke-width=\"3\" stroke-linecap=\"round\">\n    <line x1=\"75\" y1=\"140\" x2=\"75\" y2=\"160\"/>\n    <line x1=\"92\" y1=\"140\" x2=\"92\" y2=\"160\"/>\n    <line x1=\"108\" y1=\"140\" x2=\"108\" y2=\"160\"/>\n    <line x1=\"125\" y1=\"140\" x2=\"125\" y2=\"160\"/>\n  </g>\n</svg>"
  },
  {
    "id": "neon-game-controller-02",
    "title": "Glowing Neon Gamepad",
    "category": "Neon & Cyberpunk",
    "pack": "Neon & Cyberpunk",
    "tags": "neon, gamepad, controller, gaming, cyberpunk, arcade, glow",
    "svgCode": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 200 200\" fill=\"none\">\n  <defs>\n    <filter id=\"neonCyanGlow\" x=\"-50%\" y=\"-50%\" width=\"200%\" height=\"200%\">\n      <feGaussianBlur stdDeviation=\"5\" result=\"blur\"/>\n      <feComposite in=\"SourceGraphic\" in2=\"blur\" operator=\"over\"/>\n    </filter>\n  </defs>\n  <path d=\"M55 65 C80 65 90 75 100 75 C110 75 120 65 145 65 C175 65 185 105 170 145 C160 165 145 155 135 135 L125 115 H75 L65 135 C55 155 40 165 30 145 C15 105 25 65 55 65 Z\" stroke=\"#06b6d4\" stroke-width=\"4.5\" fill=\"#030712\" filter=\"url(#neonCyanGlow)\"/>\n  <!-- D-Pad -->\n  <path d=\"M55 86 V108 M44 97 H66\" stroke=\"#ec4899\" stroke-width=\"4.5\" stroke-linecap=\"round\"/>\n  <!-- Action Buttons -->\n  <circle cx=\"145\" cy=\"92\" r=\"5\" fill=\"#facc15\"/>\n  <circle cx=\"134\" cy=\"103\" r=\"5\" fill=\"#22c55e\"/>\n  <circle cx=\"156\" cy=\"103\" r=\"5\" fill=\"#3b82f6\"/>\n</svg>"
  },
  {
    "id": "neon-cyber-katana-03",
    "title": "Cyber Katana Laser Blade",
    "category": "Neon & Cyberpunk",
    "pack": "Neon & Cyberpunk",
    "tags": "katana, sword, laser, cyber, blade, neon, weapon, ninja",
    "svgCode": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 200 200\" fill=\"none\">\n  <defs>\n    <filter id=\"neonBladeGlow\" x=\"-50%\" y=\"-50%\" width=\"200%\" height=\"200%\">\n      <feGaussianBlur stdDeviation=\"7\" result=\"blur\"/>\n      <feComposite in=\"SourceGraphic\" in2=\"blur\" operator=\"over\"/>\n    </filter>\n  </defs>\n  <!-- Laser Blade -->\n  <line x1=\"165\" y1=\"35\" x2=\"85\" y2=\"115\" stroke=\"#ec4899\" stroke-width=\"7\" stroke-linecap=\"round\" filter=\"url(#neonBladeGlow)\"/>\n  <line x1=\"165\" y1=\"35\" x2=\"85\" y2=\"115\" stroke=\"#ffffff\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n  <!-- Tsuba Guard -->\n  <rect x=\"74\" y=\"112\" width=\"22\" height=\"6\" rx=\"2\" transform=\"rotate(45 85 115)\" fill=\"#06b6d4\"/>\n  <!-- Hilt Grip -->\n  <line x1=\"82\" y1=\"118\" x2=\"42\" y2=\"158\" stroke=\"#334155\" stroke-width=\"8\" stroke-linecap=\"round\"/>\n  <line x1=\"82\" y1=\"118\" x2=\"42\" y2=\"158\" stroke=\"#06b6d4\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-dasharray=\"4 4\"/>\n</svg>"
  },
  {
    "id": "neon-sunset-grid-04",
    "title": "Retrowave Neon Grid Sunset",
    "category": "Neon & Cyberpunk",
    "pack": "Neon & Cyberpunk",
    "tags": "retrowave, synthwave, sunset, 80s, grid, neon, cyberpunk",
    "svgCode": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 200 200\" fill=\"none\">\n  <defs>\n    <linearGradient id=\"sunGrad\" x1=\"100\" y1=\"30\" x2=\"100\" y2=\"110\" gradientUnits=\"userSpaceOnUse\">\n      <stop stop-color=\"#facc15\"/>\n      <stop offset=\"0.6\" stop-color=\"#f43f5e\"/>\n      <stop offset=\"1\" stop-color=\"#a855f7\"/>\n    </linearGradient>\n  </defs>\n  <!-- Striped Neon Sun -->\n  <circle cx=\"100\" cy=\"80\" r=\"48\" fill=\"url(#sunGrad)\"/>\n  <!-- Sun Horizontal Slices -->\n  <line x1=\"56\" y1=\"74\" x2=\"144\" y2=\"74\" stroke=\"#0a0518\" stroke-width=\"3.5\"/>\n  <line x1=\"60\" y1=\"84\" x2=\"140\" y2=\"84\" stroke=\"#0a0518\" stroke-width=\"4.5\"/>\n  <line x1=\"66\" y1=\"96\" x2=\"134\" y2=\"96\" stroke=\"#0a0518\" stroke-width=\"5.5\"/>\n  <!-- Perspective Grid -->\n  <line x1=\"10\" y1=\"125\" x2=\"190\" y2=\"125\" stroke=\"#06b6d4\" stroke-width=\"2.5\"/>\n  <line x1=\"20\" y1=\"145\" x2=\"180\" y2=\"145\" stroke=\"#06b6d4\" stroke-width=\"2\"/>\n  <line x1=\"30\" y1=\"168\" x2=\"170\" y2=\"168\" stroke=\"#06b6d4\" stroke-width=\"1.5\"/>\n  <line x1=\"100\" y1=\"125\" x2=\"100\" y2=\"180\" stroke=\"#ec4899\" stroke-width=\"2\"/>\n  <line x1=\"100\" y1=\"125\" x2=\"40\" y2=\"180\" stroke=\"#ec4899\" stroke-width=\"2\"/>\n  <line x1=\"100\" y1=\"125\" x2=\"160\" y2=\"180\" stroke=\"#ec4899\" stroke-width=\"2\"/>\n</svg>"
  },
  {
    "id": "neon-hud-reticle-05",
    "title": "Cyber HUD Target Reticle",
    "category": "Neon & Cyberpunk",
    "pack": "Neon & Cyberpunk",
    "tags": "hud, reticle, crosshair, cyber, target, aim, ui, sci-fi",
    "svgCode": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 200 200\" fill=\"none\">\n  <circle cx=\"100\" cy=\"100\" r=\"68\" stroke=\"#06b6d4\" stroke-width=\"2.5\" stroke-dasharray=\"14 10\" fill=\"none\"/>\n  <circle cx=\"100\" cy=\"100\" r=\"48\" stroke=\"#ec4899\" stroke-width=\"3\" stroke-dasharray=\"32 16\" fill=\"none\"/>\n  <circle cx=\"100\" cy=\"100\" r=\"8\" fill=\"#06b6d4\"/>\n  <!-- Crosshairs -->\n  <line x1=\"100\" y1=\"20\" x2=\"100\" y2=\"40\" stroke=\"#06b6d4\" stroke-width=\"4\"/>\n  <line x1=\"100\" y1=\"160\" x2=\"100\" y2=\"180\" stroke=\"#06b6d4\" stroke-width=\"4\"/>\n  <line x1=\"20\" y1=\"100\" x2=\"40\" y2=\"100\" stroke=\"#06b6d4\" stroke-width=\"4\"/>\n  <line x1=\"160\" y1=\"100\" x2=\"180\" y2=\"100\" stroke=\"#06b6d4\" stroke-width=\"4\"/>\n</svg>"
  },
  {
    "id": "neon-hologram-pyramid-06",
    "title": "Neon Holographic Pyramid Core",
    "category": "Neon & Cyberpunk",
    "pack": "Neon & Cyberpunk",
    "tags": "pyramid, hologram, core, matrix, neon, future, energy",
    "svgCode": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 200 200\" fill=\"none\">\n  <!-- Glowing Wireframe Pyramid -->\n  <polygon points=\"100,28 35,148 165,148\" stroke=\"#a855f7\" stroke-width=\"3.5\" fill=\"none\"/>\n  <polygon points=\"100,28 100,165 35,148\" stroke=\"#38bdf8\" stroke-width=\"2.5\" fill=\"#38bdf8\" fill-opacity=\"0.1\"/>\n  <polygon points=\"100,28 100,165 165,148\" stroke=\"#ec4899\" stroke-width=\"2.5\" fill=\"#ec4899\" fill-opacity=\"0.1\"/>\n  <line x1=\"100\" y1=\"28\" x2=\"100\" y2=\"165\" stroke=\"#ffffff\" stroke-width=\"3\"/>\n  <!-- Base Ring -->\n  <ellipse cx=\"100\" cy=\"165\" rx=\"65\" ry=\"14\" stroke=\"#06b6d4\" stroke-width=\"2\" stroke-dasharray=\"6 4\" fill=\"none\"/>\n</svg>"
  },
  {
    "id": "neon-lightning-power-07",
    "title": "Neon Blue High-Voltage Bolt",
    "category": "Neon & Cyberpunk",
    "pack": "Neon & Cyberpunk",
    "tags": "lightning, neon, volt, electricity, power, energy, flash",
    "svgCode": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 200 200\" fill=\"none\">\n  <defs>\n    <filter id=\"neonBlueGlow\" x=\"-50%\" y=\"-50%\" width=\"200%\" height=\"200%\">\n      <feGaussianBlur stdDeviation=\"8\" result=\"blur\"/>\n      <feComposite in=\"SourceGraphic\" in2=\"blur\" operator=\"over\"/>\n    </filter>\n  </defs>\n  <polygon points=\"115,18 42,106 98,106 82,182 158,92 102,92\" fill=\"#00f0ff\" stroke=\"#ffffff\" stroke-width=\"3\" filter=\"url(#neonBlueGlow)\"/>\n</svg>"
  },
  {
    "id": "neon-cyber-shades-08",
    "title": "Cyberpunk LED Matrix Glasses",
    "category": "Neon & Cyberpunk",
    "pack": "Neon & Cyberpunk",
    "tags": "sunglasses, glasses, cyberpunk, led, matrix, shades, cool",
    "svgCode": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 200 200\" fill=\"none\">\n  <path d=\"M30 85 L50 82 H150 L170 85 L160 125 H40 Z\" fill=\"#090d16\" stroke=\"#22d3ee\" stroke-width=\"3.5\"/>\n  <!-- Glowing LED Grill Bars -->\n  <line x1=\"48\" y1=\"95\" x2=\"152\" y2=\"95\" stroke=\"#ec4899\" stroke-width=\"3\"/>\n  <line x1=\"52\" y1=\"105\" x2=\"148\" y2=\"105\" stroke=\"#facc15\" stroke-width=\"3\"/>\n  <line x1=\"58\" y1=\"115\" x2=\"142\" y2=\"115\" stroke=\"#06b6d4\" stroke-width=\"3\"/>\n</svg>"
  },
  {
    "id": "neon-glitch-biohazard-09",
    "title": "Cybernetic Biohazard Warning",
    "category": "Neon & Cyberpunk",
    "pack": "Neon & Cyberpunk",
    "tags": "biohazard, warning, hazard, toxic, virus, cyber, yellow neon",
    "svgCode": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 200 200\" fill=\"none\">\n  <defs>\n    <filter id=\"neonYellowGlow\" x=\"-50%\" y=\"-50%\" width=\"200%\" height=\"200%\">\n      <feGaussianBlur stdDeviation=\"6\" result=\"blur\"/>\n      <feComposite in=\"SourceGraphic\" in2=\"blur\" operator=\"over\"/>\n    </filter>\n  </defs>\n  <circle cx=\"100\" cy=\"100\" r=\"14\" fill=\"#facc15\" filter=\"url(#neonYellowGlow)\"/>\n  <circle cx=\"100\" cy=\"62\" r=\"30\" stroke=\"#facc15\" stroke-width=\"5\" fill=\"none\" filter=\"url(#neonYellowGlow)\"/>\n  <circle cx=\"68\" cy=\"120\" r=\"30\" stroke=\"#facc15\" stroke-width=\"5\" fill=\"none\" filter=\"url(#neonYellowGlow)\"/>\n  <circle cx=\"132\" cy=\"120\" r=\"30\" stroke=\"#facc15\" stroke-width=\"5\" fill=\"none\" filter=\"url(#neonYellowGlow)\"/>\n</svg>"
  },
  {
    "id": "neon-city-car-10",
    "title": "Hovercraft Neon Flying Vehicle",
    "category": "Neon & Cyberpunk",
    "pack": "Neon & Cyberpunk",
    "tags": "car, hover, vehicle, fly, sci-fi, cyberpunk, bladerunner",
    "svgCode": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 200 200\" fill=\"none\">\n  <!-- Vehicle Body -->\n  <path d=\"M35 110 L60 85 H140 L165 110 L155 128 H45 Z\" fill=\"#0f172a\" stroke=\"#ec4899\" stroke-width=\"3\"/>\n  <!-- Windshield -->\n  <polygon points=\"68,88 132,88 142,108 58,108\" fill=\"#06b6d4\" fill-opacity=\"0.4\" stroke=\"#22d3ee\" stroke-width=\"2\"/>\n  <!-- Thruster Underglow -->\n  <ellipse cx=\"60\" cy=\"138\" rx=\"20\" ry=\"5\" fill=\"#38bdf8\" filter=\"blur(4px)\"/>\n  <ellipse cx=\"140\" cy=\"138\" rx=\"20\" ry=\"5\" fill=\"#38bdf8\" filter=\"blur(4px)\"/>\n  <!-- Headlights -->\n  <circle cx=\"48\" cy=\"116\" r=\"4\" fill=\"#facc15\"/>\n  <circle cx=\"152\" cy=\"116\" r=\"4\" fill=\"#facc15\"/>\n</svg>"
  },
  {
    "id": "neon-cube-tesseract-11",
    "title": "Hypercube Quantum Tesseract",
    "category": "Neon & Cyberpunk",
    "pack": "Neon & Cyberpunk",
    "tags": "cube, tesseract, quantum, 4d, math, geometry, neon",
    "svgCode": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 200 200\" fill=\"none\">\n  <!-- Outer Cube -->\n  <rect x=\"42\" y=\"42\" width=\"116\" height=\"116\" rx=\"4\" stroke=\"#06b6d4\" stroke-width=\"3\" fill=\"none\"/>\n  <!-- Inner Cube -->\n  <rect x=\"74\" y=\"74\" width=\"52\" height=\"52\" rx=\"2\" stroke=\"#ec4899\" stroke-width=\"3\" fill=\"none\"/>\n  <!-- Connecting Edges -->\n  <line x1=\"42\" y1=\"42\" x2=\"74\" y2=\"74\" stroke=\"#a855f7\" stroke-width=\"2.5\"/>\n  <line x1=\"158\" y1=\"42\" x2=\"126\" y2=\"74\" stroke=\"#a855f7\" stroke-width=\"2.5\"/>\n  <line x1=\"42\" y1=\"158\" x2=\"74\" y2=\"126\" stroke=\"#a855f7\" stroke-width=\"2.5\"/>\n  <line x1=\"158\" y1=\"158\" x2=\"126\" y2=\"126\" stroke=\"#a855f7\" stroke-width=\"2.5\"/>\n</svg>"
  },
  {
    "id": "neon-heartbeat-pulse-12",
    "title": "Cyber EKG Heartbeat Monitor",
    "category": "Neon & Cyberpunk",
    "pack": "Neon & Cyberpunk",
    "tags": "heartbeat, pulse, ekg, monitor, health, life, neon green",
    "svgCode": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 200 200\" fill=\"none\">\n  <path d=\"M22 105 H60 L72 80 L86 135 L102 55 L118 145 L132 90 L144 105 H178\" stroke=\"#22c55e\" stroke-width=\"4.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/>\n</svg>"
  },
  {
    "id": "neon-infinity-loop-13",
    "title": "Neon Infinity Cosmic Möbius",
    "category": "Neon & Cyberpunk",
    "pack": "Neon & Cyberpunk",
    "tags": "infinity, loop, mobius, endless, eternity, neon, purple",
    "svgCode": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 200 200\" fill=\"none\">\n  <path d=\"M68 72 C48 72 32 85 32 100 C32 115 48 128 68 128 C88 128 112 100 132 72 C152 72 168 85 168 100 C168 115 152 128 132 128 C112 128 88 100 68 72 Z\" stroke=\"#a855f7\" stroke-width=\"5\" stroke-linecap=\"round\" fill=\"none\"/>\n</svg>"
  },
  {
    "id": "neon-radioactive-sign-14",
    "title": "Nuclear Radiation Hazard Sign",
    "category": "Neon & Cyberpunk",
    "pack": "Neon & Cyberpunk",
    "tags": "nuclear, radiation, atom, hazard, toxic, green neon",
    "svgCode": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 200 200\" fill=\"none\">\n  <circle cx=\"100\" cy=\"100\" r=\"14\" fill=\"#a3e635\"/>\n  <path d=\"M100 100 L70 50 A60 60 0 0 1 130 50 Z\" fill=\"#a3e635\"/>\n  <path d=\"M100 100 L145 125 A60 60 0 0 1 100 160 Z\" fill=\"#a3e635\"/>\n  <path d=\"M100 100 L55 125 A60 60 0 0 0 100 160 Z\" fill=\"#a3e635\"/>\n</svg>"
  },
  {
    "id": "neon-dj-headphones-15",
    "title": "Cyber DJ Neon Headphones",
    "category": "Neon & Cyberpunk",
    "pack": "Neon & Cyberpunk",
    "tags": "headphones, dj, audio, music, electro, cyber, glow",
    "svgCode": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 200 200\" fill=\"none\">\n  <path d=\"M48 105 C48 65 72 42 100 42 C128 42 152 65 152 105\" stroke=\"#ec4899\" stroke-width=\"7\" stroke-linecap=\"round\" fill=\"none\"/>\n  <rect x=\"36\" y=\"95\" width=\"24\" height=\"48\" rx=\"10\" fill=\"#06b6d4\" stroke=\"#ffffff\" stroke-width=\"2\"/>\n  <rect x=\"140\" y=\"95\" width=\"24\" height=\"48\" rx=\"10\" fill=\"#06b6d4\" stroke=\"#ffffff\" stroke-width=\"2\"/>\n</svg>"
  },
  {
    "id": "neon-alien-ufo-16",
    "title": "Neon Flying Saucer UFO Abduction",
    "category": "Neon & Cyberpunk",
    "pack": "Neon & Cyberpunk",
    "tags": "ufo, alien, spaceship, abduction, beam, sci-fi, neon",
    "svgCode": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 200 200\" fill=\"none\">\n  <!-- Dome -->\n  <ellipse cx=\"100\" cy=\"65\" rx=\"32\" ry=\"18\" fill=\"#38bdf8\" stroke=\"#ffffff\" stroke-width=\"2\"/>\n  <!-- Saucer -->\n  <ellipse cx=\"100\" cy=\"80\" rx=\"72\" ry=\"16\" fill=\"#0f172a\" stroke=\"#ec4899\" stroke-width=\"3\"/>\n  <!-- Tractor Beam -->\n  <polygon points=\"76,92 124,92 155,175 45,175\" fill=\"#22c55e\" fill-opacity=\"0.2\" stroke=\"#22c55e\" stroke-width=\"1.5\"/>\n</svg>"
  },
  {
    "id": "neon-ram-circuit-17",
    "title": "Circuit Microchip Motherboard",
    "category": "Neon & Cyberpunk",
    "pack": "Neon & Cyberpunk",
    "tags": "microchip, circuit, cpu, processor, motherboard, tech",
    "svgCode": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 200 200\" fill=\"none\">\n  <rect x=\"65\" y=\"65\" width=\"70\" height=\"70\" rx=\"10\" fill=\"#090d16\" stroke=\"#00f0ff\" stroke-width=\"3\"/>\n  <!-- Traces -->\n  <g stroke=\"#00f0ff\" stroke-width=\"2.5\" stroke-linecap=\"round\">\n    <line x1=\"100\" y1=\"35\" x2=\"100\" y2=\"65\"/><circle cx=\"100\" cy=\"35\" r=\"3\" fill=\"#00f0ff\"/>\n    <line x1=\"100\" y1=\"135\" x2=\"100\" y2=\"165\"/><circle cx=\"100\" cy=\"165\" r=\"3\" fill=\"#00f0ff\"/>\n    <line x1=\"35\" y1=\"100\" x2=\"65\" y2=\"100\"/><circle cx=\"35\" cy=\"100\" r=\"3\" fill=\"#00f0ff\"/>\n    <line x1=\"135\" y1=\"100\" x2=\"165\" y2=\"100\"/><circle cx=\"165\" cy=\"100\" r=\"3\" fill=\"#00f0ff\"/>\n  </g>\n</svg>"
  },
  {
    "id": "neon-laser-portal-18",
    "title": "Warp Speed Stargate Portal",
    "category": "Neon & Cyberpunk",
    "pack": "Neon & Cyberpunk",
    "tags": "portal, stargate, warp, wormhole, dimension, teleport, neon",
    "svgCode": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 200 200\" fill=\"none\">\n  <circle cx=\"100\" cy=\"100\" r=\"70\" stroke=\"#06b6d4\" stroke-width=\"5\" stroke-dasharray=\"24 12\" fill=\"none\"/>\n  <circle cx=\"100\" cy=\"100\" r=\"50\" stroke=\"#ec4899\" stroke-width=\"4\" stroke-dasharray=\"16 8\" fill=\"none\"/>\n  <circle cx=\"100\" cy=\"100\" r=\"30\" stroke=\"#facc15\" stroke-width=\"3\" fill=\"none\"/>\n  <circle cx=\"100\" cy=\"100\" r=\"12\" fill=\"#ffffff\"/>\n</svg>"
  },
  {
    "id": "neon-glitch-arcade-19",
    "title": "Arcade Space Invader Pixel",
    "category": "Neon & Cyberpunk",
    "pack": "Neon & Cyberpunk",
    "tags": "arcade, invader, retro, 8bit, pixel, gaming, alien",
    "svgCode": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 200 200\" fill=\"none\">\n  <g fill=\"#22c55e\">\n    <rect x=\"70\" y=\"45\" width=\"60\" height=\"15\"/>\n    <rect x=\"55\" y=\"60\" width=\"90\" height=\"40\"/>\n    <rect x=\"40\" y=\"75\" width=\"120\" height=\"25\"/>\n    <rect x=\"40\" y=\"100\" width=\"30\" height=\"30\"/>\n    <rect x=\"130\" y=\"100\" width=\"30\" height=\"30\"/>\n  </g>\n  <!-- Eyes -->\n  <rect x=\"70\" y=\"75\" width=\"15\" height=\"15\" fill=\"#000000\"/>\n  <rect x=\"115\" y=\"75\" width=\"15\" height=\"15\" fill=\"#000000\"/>\n</svg>"
  },
  {
    "id": "neon-cyber-ring-20",
    "title": "Bioluminescent Neon Eye",
    "category": "Neon & Cyberpunk",
    "pack": "Neon & Cyberpunk",
    "tags": "eye, neon, iris, cyber, vision, surveillance, glow",
    "svgCode": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 200 200\" fill=\"none\">\n  <path d=\"M30 100 Q100 45 170 100 Q100 155 30 100 Z\" stroke=\"#00f0ff\" stroke-width=\"4.5\" fill=\"#090514\"/>\n  <circle cx=\"100\" cy=\"100\" r=\"28\" fill=\"#ec4899\" stroke=\"#ffffff\" stroke-width=\"2\"/>\n  <circle cx=\"100\" cy=\"100\" r=\"12\" fill=\"#090514\"/>\n  <circle cx=\"95\" cy=\"95\" r=\"4\" fill=\"#ffffff\"/>\n</svg>"
  }
];
