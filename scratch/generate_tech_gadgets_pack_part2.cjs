// Generator script for 50 MORE Tech & Gadgets vector elements (51 to 100)
const fs = require('fs');
const path = require('path');

const MORE_TECH_ELEMENTS = [
  {
    id: 'tech-gadget-51',
    title: 'Smart Video Doorbell',
    tags: 'doorbell, camera, smart home, ring, video, security, intercom, chime',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- Slim Wall Mount Plate -->
  <rect x="66" y="24" width="68" height="152" rx="16" fill="#0f172a" stroke="#475569" stroke-width="3"/>
  <!-- Top 2K Wide Angle Camera Lens -->
  <circle cx="100" cy="54" r="16" fill="#020617" stroke="#38bdf8" stroke-width="2"/>
  <circle cx="100" cy="54" r="8" fill="#1e1b4b"/>
  <circle cx="97" cy="51" r="2.5" fill="#ffffff"/>
  <!-- Microphone Pinholes -->
  <circle cx="92" cy="78" r="1.5" fill="#64748b"/><circle cx="100" cy="78" r="1.5" fill="#64748b"/><circle cx="108" cy="78" r="1.5" fill="#64748b"/>
  <!-- Glowing Circular Bell Ring Button -->
  <circle cx="100" cy="125" r="24" fill="#1e293b" stroke="#06b6d4" stroke-width="3"/>
  <!-- Illuminated Bell Icon -->
  <path d="M100 114 C96 114 93 118 93 125 L91 129 L109 129 L107 125 C107 118 104 114 100 114 Z" fill="#38bdf8"/>
  <circle cx="100" cy="133" r="2" fill="#38bdf8"/>
</svg>`
  },
  {
    id: 'tech-gadget-52',
    title: 'Thermal Infrared Imaging Camera',
    tags: 'thermal, infrared, camera, heat, temperature, flir, sensor, inspection',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- Pistol Body Profile -->
  <path d="M52 46 C52 38 60 34 100 34 L152 34 C158 34 164 40 164 48 L164 106 C164 114 158 118 150 118 L114 118 L104 164 C102 170 96 174 90 174 L74 174 C68 174 64 168 66 162 L78 118 L60 118 C54 118 52 112 52 106 Z" fill="#1e293b" stroke="#f97316" stroke-width="3" stroke-linejoin="round"/>
  <!-- Heatmap Color LCD Display -->
  <rect x="64" y="44" width="76" height="60" rx="4" fill="#0f172a" stroke="#64748b" stroke-width="1.5"/>
  <path d="M72 74 Q90 50 106 70 T132 80" stroke="#ef4444" stroke-width="6" stroke-linecap="round" fill="none"/>
  <path d="M72 84 Q96 66 114 82 T132 90" stroke="#f59e0b" stroke-width="4" stroke-linecap="round" fill="none"/>
  <path d="M72 92 Q90 85 110 92 T132 96" stroke="#06b6d4" stroke-width="3" stroke-linecap="round" fill="none"/>
  <!-- Germanium Infrared Front Lens -->
  <rect x="164" y="56" width="12" height="34" rx="4" fill="#ea580c" stroke="#f97316" stroke-width="1.5"/>
</svg>`
  },
  {
    id: 'tech-gadget-53',
    title: 'Bionic Robotic Dog Companion',
    tags: 'robot, dog, spot, boston dynamics, cyber, bionic, mechanical, ai, pet',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- Torso Mechanical Chassis -->
  <rect x="60" y="74" width="80" height="42" rx="10" fill="#0f172a" stroke="#eab308" stroke-width="3"/>
  <!-- Head Sensor Visor -->
  <path d="M136 78 L162 78 L154 98 L136 94 Z" fill="#1e293b" stroke="#eab308" stroke-width="2"/>
  <circle cx="150" cy="88" r="4" fill="#06b6d4"/> <!-- LiDAR Eye -->
  <!-- Front Left Leg -->
  <line x1="126" y1="114" x2="140" y2="146" stroke="#64748b" stroke-width="6" stroke-linecap="round"/>
  <line x1="140" y1="146" x2="132" y2="174" stroke="#eab308" stroke-width="5" stroke-linecap="round"/>
  <circle cx="140" cy="146" r="5" fill="#0f172a" stroke="#ffffff" stroke-width="1.5"/>
  <!-- Front Right Leg -->
  <line x1="114" y1="114" x2="124" y2="142" stroke="#475569" stroke-width="4" stroke-linecap="round"/>
  <line x1="124" y1="142" x2="118" y2="168" stroke="#ca8a04" stroke-width="3.5" stroke-linecap="round"/>
  <!-- Rear Left Leg -->
  <line x1="74" y1="114" x2="60" y2="146" stroke="#64748b" stroke-width="6" stroke-linecap="round"/>
  <line x1="60" y1="146" x2="68" y2="174" stroke="#eab308" stroke-width="5" stroke-linecap="round"/>
  <circle cx="60" cy="146" r="5" fill="#0f172a" stroke="#ffffff" stroke-width="1.5"/>
  <!-- Rear Right Leg -->
  <line x1="86" y1="114" x2="76" y2="142" stroke="#475569" stroke-width="4" stroke-linecap="round"/>
  <line x1="76" y1="142" x2="82" y2="168" stroke="#ca8a04" stroke-width="3.5" stroke-linecap="round"/>
  <!-- Battery / Payload Mount on Back -->
  <rect x="76" y="66" width="48" height="10" rx="3" fill="#334155"/>
</svg>`
  },
  {
    id: 'tech-gadget-54',
    title: 'UV-C Sanitizer Box',
    tags: 'uv, sanitizer, sterilizer, clean, health, phone, disinfectant, purple, box',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- Outer Chamber Casing -->
  <rect x="36" y="52" width="128" height="96" rx="20" fill="#0f172a" stroke="#a855f7" stroke-width="3"/>
  <!-- Inner Disinfection Chamber -->
  <rect x="48" y="64" width="104" height="72" rx="12" fill="#2e1065" stroke="#c084fc" stroke-width="1.5"/>
  <!-- Smartphone Inside Sanitizer -->
  <rect x="64" y="74" width="72" height="40" rx="6" fill="#1e1b4b" stroke="#38bdf8" stroke-width="1.5"/>
  <!-- UV-C Glowing Rays -->
  <g stroke="#c084fc" stroke-width="2" stroke-linecap="round" stroke-dasharray="3 3">
    <line x1="56" y1="68" x2="144" y2="68"/>
    <line x1="56" y1="132" x2="144" y2="132"/>
  </g>
  <!-- Power Status Indicator Dot -->
  <circle cx="100" cy="162" r="3" fill="#a855f7"/>
</svg>`
  },
  {
    id: 'tech-gadget-55',
    title: 'Underwater Sea Drone ROV',
    tags: 'submarine, drone, underwater, rov, ocean, propeller, marine, camera, sea',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- Submarine Hull -->
  <path d="M48 100 C48 70 80 64 126 64 C158 64 168 84 168 100 C168 116 158 136 126 136 C80 136 48 130 48 100 Z" fill="#0f172a" stroke="#0ea5e9" stroke-width="3"/>
  <!-- High-Power LED Floodlights -->
  <circle cx="162" cy="82" r="6" fill="#facc15" stroke="#ffffff" stroke-width="1"/>
  <circle cx="162" cy="118" r="6" fill="#facc15" stroke="#ffffff" stroke-width="1"/>
  <!-- Optical Dome Center Camera -->
  <circle cx="164" cy="100" r="10" fill="#020617" stroke="#38bdf8" stroke-width="2"/>
  <!-- Dual Stern Propulsion Thrusters -->
  <rect x="28" y="72" width="22" height="18" rx="4" fill="#1e293b" stroke="#64748b" stroke-width="2"/>
  <rect x="28" y="110" width="22" height="18" rx="4" fill="#1e293b" stroke="#64748b" stroke-width="2"/>
  <!-- Hydrodynamic Top Handle -->
  <path d="M78 64 L78 48 C78 44 82 40 86 40 L118 40 C122 40 126 44 126 48 L126 64" stroke="#0ea5e9" stroke-width="4" stroke-linecap="round" fill="none"/>
</svg>`
  },
  {
    id: 'tech-gadget-56',
    title: 'Smart Soil & Plant Monitor',
    tags: 'plant, sensor, soil, moisture, smart garden, iot, green, nature, agriculture',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- Sensor Head Capsule -->
  <rect x="74" y="26" width="52" height="68" rx="20" fill="#0f172a" stroke="#22c55e" stroke-width="3"/>
  <!-- OLED Soil Readout Screen -->
  <rect x="84" y="38" width="32" height="24" rx="4" fill="#020617" stroke="#4ade80" stroke-width="1"/>
  <text x="89" y="55" fill="#22c55e" font-family="monospace" font-size="12" font-weight="900">78%</text>
  <!-- Plant Sprout Emblem -->
  <path d="M100 78 C94 72 94 66 100 66 C106 66 106 72 100 78 Z" fill="#22c55e"/>
  <!-- Two Stainless Soil Probes -->
  <line x1="86" y1="94" x2="86" y2="176" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>
  <line x1="114" y1="94" x2="114" y2="176" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>
</svg>`
  },
  {
    id: 'tech-gadget-57',
    title: 'GPS Smart Bike Computer',
    tags: 'gps, bike, cycling, speedometer, computer, garmin, map, handlebar, fitness',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- Rugged Aerodynamic Case -->
  <rect x="52" y="30" width="96" height="140" rx="20" fill="#0f172a" stroke="#06b6d4" stroke-width="3"/>
  <!-- Color Display Panel -->
  <rect x="62" y="42" width="76" height="92" rx="10" fill="#020617" stroke="#38bdf8" stroke-width="1.5"/>
  <!-- Speedometer Large Digits -->
  <text x="74" y="74" fill="#ffffff" font-family="sans-serif" font-size="24" font-weight="900">32.4</text>
  <text x="116" y="86" fill="#38bdf8" font-family="sans-serif" font-size="10" font-weight="700">KM/H</text>
  <!-- Mini Navigation Map Route Vector -->
  <path d="M72 120 L88 108 L104 116 L124 96" stroke="#22c55e" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
  <circle cx="124" cy="96" r="3.5" fill="#ef4444"/>
  <!-- Bottom Tactile Rubber Buttons -->
  <rect x="70" y="146" width="26" height="12" rx="4" fill="#334155"/>
  <rect x="104" y="146" width="26" height="12" rx="4" fill="#334155"/>
</svg>`
  },
  {
    id: 'tech-gadget-58',
    title: 'Laser Distance Meter',
    tags: 'laser, measure, distance, rangefinder, meter, tool, construction, hardware',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- Heavy Tool Body -->
  <rect x="60" y="32" width="80" height="142" rx="14" fill="#1e293b" stroke="#f59e0b" stroke-width="3"/>
  <!-- Red Laser Emitter Aperture at Top -->
  <rect x="92" y="24" width="16" height="8" rx="2" fill="#ef4444"/>
  <line x1="100" y1="24" x2="100" y2="8" stroke="#ef4444" stroke-width="3" stroke-dasharray="3 2"/>
  <!-- High-Contrast Inverted Screen -->
  <rect x="70" y="44" width="60" height="42" rx="6" fill="#020617" stroke="#64748b" stroke-width="1.5"/>
  <text x="78" y="72" fill="#38bdf8" font-family="monospace" font-size="16" font-weight="900">14.825</text>
  <text x="116" y="78" fill="#f59e0b" font-family="sans-serif" font-size="10" font-weight="700">m</text>
  <!-- Large Round Measurement Trigger Button -->
  <circle cx="100" cy="112" r="14" fill="#ef4444" stroke="#f87171" stroke-width="2"/>
  <!-- Function Keypad Grid -->
  <rect x="74" y="136" width="14" height="10" rx="2" fill="#475569"/>
  <rect x="93" y="136" width="14" height="10" rx="2" fill="#475569"/>
  <rect x="112" y="136" width="14" height="10" rx="2" fill="#475569"/>
</svg>`
  },
  {
    id: 'tech-gadget-59',
    title: 'Smart Air Quality Monitor',
    tags: 'air, quality, monitor, aqi, pollution, environment, sensor, smart home',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- Minimalist Desktop Shell -->
  <rect x="46" y="46" width="108" height="108" rx="28" fill="#0f172a" stroke="#10b981" stroke-width="3"/>
  <!-- Air Intake Micro Grille Holes -->
  <g fill="#475569">
    <circle cx="62" cy="74" r="2"/><circle cx="62" cy="82" r="2"/><circle cx="62" cy="90" r="2"/><circle cx="62" cy="98" r="2"/>
  </g>
  <!-- Circular Digital AQI Gauge -->
  <circle cx="110" cy="94" r="32" fill="#020617" stroke="#10b981" stroke-width="2"/>
  <text x="96" y="96" fill="#ffffff" font-family="sans-serif" font-size="18" font-weight="900">018</text>
  <text x="96" y="110" fill="#10b981" font-family="sans-serif" font-size="9" font-weight="700">GOOD AQI</text>
  <!-- Ambient LED Light Bar at Bottom -->
  <line x1="68" y1="138" x2="132" y2="138" stroke="#10b981" stroke-width="3" stroke-linecap="round"/>
</svg>`
  },
  {
    id: 'tech-gadget-60',
    title: 'Liquid Cooling AIO Pump',
    tags: 'cooling, water cooling, aio, pump, cpu, rgb, radiator, fan, pc',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- CPU Water Block Round Head -->
  <circle cx="100" cy="116" r="44" fill="#0f172a" stroke="#ec4899" stroke-width="3"/>
  <!-- Infinity Mirror RGB Vortex Rings -->
  <circle cx="100" cy="116" r="32" stroke="#8b5cf6" stroke-width="2" fill="none"/>
  <circle cx="100" cy="116" r="20" stroke="#06b6d4" stroke-width="2" fill="none"/>
  <circle cx="100" cy="116" r="8" fill="#ec4899"/>
  <!-- Braided Water Sleeved Tubes -->
  <path d="M82 74 C82 44 88 30 114 30" stroke="#334155" stroke-width="8" stroke-linecap="round" fill="none"/>
  <path d="M118 74 C118 50 124 38 140 38" stroke="#334155" stroke-width="8" stroke-linecap="round" fill="none"/>
  <line x1="82" y1="74" x2="82" y2="78" stroke="#06b6d4" stroke-width="4"/>
  <line x1="118" y1="74" x2="118" y2="78" stroke="#06b6d4" stroke-width="4"/>
</svg>`
  },
  {
    id: 'tech-gadget-61',
    title: 'Ultrasonic Sonic Cleaner',
    tags: 'ultrasonic, cleaner, sonic, jewelry, glasses, sanitation, waves, tank',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- Cleaner Outer Appliance Tub -->
  <rect x="36" y="58" width="128" height="92" rx="16" fill="#1e293b" stroke="#38bdf8" stroke-width="3"/>
  <!-- Stainless Steel Basin Tank -->
  <rect x="48" y="70" width="104" height="48" rx="8" fill="#0f172a" stroke="#64748b" stroke-width="1.5"/>
  <!-- Ultrasonic Cavitation Waves -->
  <path d="M58 94 Q70 86 82 94 T106 94 T130 94 T142 94" stroke="#38bdf8" stroke-width="2" fill="none"/>
  <path d="M64 102 Q76 96 88 102 T112 102 T136 102" stroke="#38bdf8" stroke-width="1.5" stroke-opacity="0.6" fill="none"/>
  <!-- Digital Timer & Start Button -->
  <rect x="68" y="128" width="28" height="12" rx="3" fill="#020617"/>
  <text x="72" y="138" fill="#22c55e" font-family="monospace" font-size="10" font-weight="700">03:00</text>
  <circle cx="120" cy="134" r="5" fill="#38bdf8"/>
</svg>`
  },
  {
    id: 'tech-gadget-62',
    title: 'Electric Unicycle Monowheel',
    tags: 'euc, electric unicycle, monowheel, transport, mobility, ev, wheel, futuristic',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- Heavy Off-Road Tire Outer -->
  <circle cx="100" cy="104" r="66" fill="#0f172a" stroke="#334155" stroke-width="6"/>
  <!-- Tire Knobby Treads -->
  <circle cx="100" cy="104" r="56" stroke="#475569" stroke-width="2" stroke-dasharray="10 8" fill="none"/>
  <!-- Central Battery & Motor Core Shell -->
  <rect x="74" y="60" width="52" height="74" rx="16" fill="#1e1b4b" stroke="#a855f7" stroke-width="3"/>
  <!-- Top Trolley Handle -->
  <path d="M88 60 L88 34 L112 34 L112 60" stroke="#94a3b8" stroke-width="3.5" fill="none"/>
  <!-- Folded Foot Pedals -->
  <rect x="52" y="112" width="22" height="8" rx="2" fill="#f59e0b"/>
  <rect x="126" y="112" width="22" height="8" rx="2" fill="#f59e0b"/>
  <!-- LED Headlight Beam -->
  <polygon points="126,76 168,64 168,88" fill="#38bdf8" fill-opacity="0.25"/>
</svg>`
  },
  {
    id: 'tech-gadget-63',
    title: 'Modular Eurorack Synthesizer',
    tags: 'synthesizer, synth, modular, eurorack, music, patch, audio, cables',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- Eurorack Metal Faceplate -->
  <rect x="36" y="32" width="128" height="136" rx="8" fill="#0f172a" stroke="#64748b" stroke-width="3"/>
  <!-- Module 1: Oscillators Knobs -->
  <circle cx="56" cy="56" r="8" fill="#1e293b" stroke="#ef4444" stroke-width="2"/>
  <circle cx="80" cy="56" r="8" fill="#1e293b" stroke="#f59e0b" stroke-width="2"/>
  <circle cx="104" cy="56" r="8" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
  <!-- 3.5mm Patch Jacks Grid -->
  <circle cx="56" cy="90" r="5" fill="#334155" stroke="#94a3b8" stroke-width="1.5"/>
  <circle cx="80" cy="90" r="5" fill="#334155" stroke="#94a3b8" stroke-width="1.5"/>
  <circle cx="104" cy="90" r="5" fill="#334155" stroke="#94a3b8" stroke-width="1.5"/>
  <circle cx="128" cy="90" r="5" fill="#334155" stroke="#94a3b8" stroke-width="1.5"/>
  <!-- Colorful Interconnecting Patch Cables -->
  <path d="M56 90 Q70 140 128 90" stroke="#f43f5e" stroke-width="3" fill="none"/>
  <path d="M80 90 Q110 130 140 120" stroke="#38bdf8" stroke-width="3" fill="none"/>
  <!-- Slider Controls -->
  <line x1="140" y1="46" x2="140" y2="76" stroke="#475569" stroke-width="2"/>
  <rect x="136" y="56" width="8" height="6" rx="1" fill="#22c55e"/>
</svg>`
  },
  {
    id: 'tech-gadget-64',
    title: 'Solar Power Backpack',
    tags: 'solar, backpack, charger, bag, power, outdoor, travel, hiking, usb',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- Backpack Main Shell -->
  <path d="M60 48 C60 36 78 30 100 30 C122 30 140 36 140 48 L146 150 C146 164 126 170 100 170 C74 170 54 164 54 150 Z" fill="#1e293b" stroke="#475569" stroke-width="3"/>
  <!-- Integrated Monocrystalline Solar Panel -->
  <rect x="68" y="56" width="64" height="82" rx="6" fill="#0f172a" stroke="#0ea5e9" stroke-width="2"/>
  <!-- Solar Cells Grid Lines -->
  <line x1="68" y1="83" x2="132" y2="83" stroke="#0ea5e9" stroke-width="1.5"/>
  <line x1="68" y1="110" x2="132" y2="110" stroke="#0ea5e9" stroke-width="1.5"/>
  <line x1="100" y1="56" x2="100" y2="138" stroke="#0ea5e9" stroke-width="1.5"/>
  <!-- USB Output Port Hub with LED -->
  <rect x="88" y="146" width="24" height="12" rx="3" fill="#020617"/>
  <circle cx="106" cy="152" r="2" fill="#22c55e"/>
</svg>`
  },
  {
    id: 'tech-gadget-65',
    title: 'Thermal POS Receipt Printer',
    tags: 'pos, printer, receipt, thermal, retail, checkout, cashier, payment, paper',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- Printer Heavy Cube Body -->
  <rect x="44" y="60" width="112" height="96" rx="12" fill="#0f172a" stroke="#64748b" stroke-width="3"/>
  <!-- Top Lid & Paper Feed Ejection Slot -->
  <rect x="52" y="68" width="96" height="12" rx="3" fill="#1e293b"/>
  <!-- Rolling Paper Receipt Dispensed -->
  <path d="M64 74 L64 36 L136 36 L136 74" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
  <!-- Printed Receipt Barcode & Text Lines -->
  <line x1="74" y1="46" x2="126" y2="46" stroke="#0f172a" stroke-width="2"/>
  <line x1="74" y1="52" x2="110" y2="52" stroke="#64748b" stroke-width="1.5"/>
  <line x1="74" y1="58" x2="120" y2="58" stroke="#64748b" stroke-width="1.5"/>
  <!-- Status Lights & Feed Button -->
  <circle cx="64" cy="120" r="3" fill="#22c55e"/>
  <circle cx="76" cy="120" r="3" fill="#38bdf8"/>
  <rect x="120" y="114" width="22" height="12" rx="3" fill="#334155"/>
</svg>`
  },
  {
    id: 'tech-gadget-66',
    title: 'Haptic Feedback VR Glove',
    tags: 'glove, haptic, vr, exoskeleton, cyber, telemetry, fingers, sensor, gaming',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- Exoskeleton Hand Outline -->
  <path d="M64 160 L60 110 L52 74 L64 70 L72 104 L78 50 L90 50 L92 102 L102 44 L114 46 L114 104 L124 58 L136 62 L130 118 L142 128 L132 142 L120 160 Z" fill="#0f172a" stroke="#06b6d4" stroke-width="2.5" stroke-linejoin="round"/>
  <!-- Haptic Vibrator Modules on Fingertips -->
  <circle cx="58" cy="72" r="4" fill="#ec4899"/>
  <circle cx="84" cy="50" r="4" fill="#ec4899"/>
  <circle cx="108" cy="45" r="4" fill="#ec4899"/>
  <circle cx="130" cy="60" r="4" fill="#ec4899"/>
  <!-- Wrist Control Unit Band -->
  <rect x="62" y="152" width="60" height="20" rx="4" fill="#1e1b4b" stroke="#a855f7" stroke-width="2"/>
  <circle cx="92" cy="162" r="4" fill="#22c55e"/>
</svg>`
  },
  {
    id: 'tech-gadget-67',
    title: 'Automatic Smart Pet Feeder',
    tags: 'pet, feeder, cat, dog, smart home, food, automatic, timer, dispenser',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- Main Hopper Storage Silo -->
  <path d="M60 36 L140 36 L134 130 L66 130 Z" fill="#0f172a" stroke="#64748b" stroke-width="3"/>
  <!-- Transparent Food Level Window -->
  <rect x="88" y="54" width="24" height="52" rx="6" fill="#1e293b" stroke="#38bdf8" stroke-width="1.5"/>
  <!-- Digital Scheduled Feed Clock -->
  <rect x="80" y="112" width="40" height="14" rx="3" fill="#020617"/>
  <text x="86" y="123" fill="#22c55e" font-family="monospace" font-size="10" font-weight="700">08:00</text>
  <!-- Stainless Steel Food Bowl Basin -->
  <ellipse cx="100" cy="154" rx="46" ry="18" fill="#1e293b" stroke="#94a3b8" stroke-width="2.5"/>
  <!-- Dispensed Kibbles in Bowl -->
  <circle cx="94" cy="152" r="3" fill="#d97706"/>
  <circle cx="104" cy="154" r="3" fill="#d97706"/>
  <circle cx="112" cy="150" r="3" fill="#d97706"/>
</svg>`
  },
  {
    id: 'tech-gadget-68',
    title: 'Foldable Pocket Nano Drone',
    tags: 'drone, nano, pocket, mini, foldable, quadcopter, camera, stealth, spy',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- Folded Arms Chassis -->
  <rect x="66" y="48" width="68" height="104" rx="16" fill="#0f172a" stroke="#38bdf8" stroke-width="3"/>
  <!-- Front Dual Obstacle Avoidance Lenses -->
  <circle cx="84" cy="52" r="4" fill="#020617" stroke="#38bdf8" stroke-width="1.5"/>
  <circle cx="116" cy="52" r="4" fill="#020617" stroke="#38bdf8" stroke-width="1.5"/>
  <!-- 4 Folded Inward Propellers -->
  <ellipse cx="60" cy="74" rx="18" ry="6" fill="#334155"/>
  <ellipse cx="140" cy="74" rx="18" ry="6" fill="#334155"/>
  <ellipse cx="60" cy="126" rx="18" ry="6" fill="#334155"/>
  <ellipse cx="140" cy="126" rx="18" ry="6" fill="#334155"/>
  <!-- Battery Status LED Quadrant -->
  <circle cx="100" cy="94" r="3" fill="#22c55e"/>
  <circle cx="100" cy="104" r="3" fill="#22c55e"/>
</svg>`
  },
  {
    id: 'tech-gadget-69',
    title: 'Handheld Sanitizing Fogger',
    tags: 'fogger, spray, sanitizer, mist, disinfectant, clean, virus, nozzle, machine',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- Fogger Motor Body -->
  <rect x="58" y="60" width="84" height="56" rx="10" fill="#0f172a" stroke="#0ea5e9" stroke-width="3"/>
  <!-- Fluid Reservoir Bottle Underneath -->
  <rect x="66" y="116" width="46" height="50" rx="8" fill="#0284c7" fill-opacity="0.3" stroke="#38bdf8" stroke-width="2"/>
  <!-- Atomizing Front Nozzle -->
  <polygon points="142,74 164,68 164,96 142,90" fill="#334155" stroke="#64748b" stroke-width="1.5"/>
  <!-- Blue Disinfectant Mist Cone -->
  <polygon points="166,82 192,60 192,104" fill="#38bdf8" fill-opacity="0.2"/>
  <!-- Handle with Trigger -->
  <path d="M64 116 L44 148 C42 152 46 158 52 158 L62 158" stroke="#475569" stroke-width="6" stroke-linecap="round"/>
</svg>`
  },
  {
    id: 'tech-gadget-70',
    title: 'Laser Optical Vinyl Player',
    tags: 'turntable, vinyl, record, music, laser, player, hi-fi, retro, audiophile',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- Sleek Turntable Plinth -->
  <rect x="28" y="44" width="144" height="116" rx="14" fill="#0f172a" stroke="#64748b" stroke-width="3"/>
  <!-- Spinning Black Vinyl Record -->
  <circle cx="90" cy="102" r="48" fill="#1e293b" stroke="#020617" stroke-width="4"/>
  <circle cx="90" cy="102" r="34" stroke="#334155" stroke-width="1" fill="none"/>
  <circle cx="90" cy="102" r="20" stroke="#334155" stroke-width="1" fill="none"/>
  <!-- Center Record Label -->
  <circle cx="90" cy="102" r="14" fill="#f43f5e"/>
  <!-- Futuristic Laser Tonearm -->
  <line x1="146" y1="62" x2="114" y2="108" stroke="#94a3b8" stroke-width="3.5" stroke-linecap="round"/>
  <circle cx="146" cy="62" r="7" fill="#334155"/>
  <!-- Laser Optical Read Beam -->
  <circle cx="114" cy="108" r="3" fill="#ef4444"/>
</svg>`
  },
  {
    id: 'tech-gadget-71',
    title: 'Self-Balancing Electric Transporter',
    tags: 'segway, scooter, balance, electric, transport, mobility, gyroscopic, wheels',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- Left Wheel -->
  <rect x="34" y="110" width="18" height="60" rx="9" fill="#1e293b" stroke="#334155" stroke-width="2"/>
  <!-- Right Wheel -->
  <rect x="148" y="110" width="18" height="60" rx="9" fill="#1e293b" stroke="#334155" stroke-width="2"/>
  <!-- Footboard Platform -->
  <rect x="48" y="138" width="104" height="18" rx="6" fill="#0f172a" stroke="#06b6d4" stroke-width="2.5"/>
  <!-- Central Steering Mast Pole -->
  <line x1="100" y1="138" x2="100" y2="46" stroke="#94a3b8" stroke-width="5" stroke-linecap="round"/>
  <!-- T-Bar Handlebar -->
  <line x1="74" y1="46" x2="126" y2="46" stroke="#06b6d4" stroke-width="6" stroke-linecap="round"/>
  <!-- LED Headlight Bar -->
  <line x1="84" y1="144" x2="116" y2="144" stroke="#38bdf8" stroke-width="3"/>
</svg>`
  },
  {
    id: 'tech-gadget-72',
    title: 'Hexagon RGB Wall Panels',
    tags: 'nanoleaf, hexagon, rgb, wall light, ambient, gaming, smart light, decor',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- Top Center Hexagon -->
  <polygon points="100,28 126,44 126,76 100,92 74,76 74,44" fill="#a855f7" stroke="#c084fc" stroke-width="3"/>
  <!-- Bottom Left Hexagon -->
  <polygon points="68,82 94,98 94,130 68,146 42,130 42,98" fill="#06b6d4" stroke="#38bdf8" stroke-width="3"/>
  <!-- Bottom Right Hexagon -->
  <polygon points="132,82 158,98 158,130 132,146 106,130 106,98" fill="#f43f5e" stroke="#fb7185" stroke-width="3"/>
  <!-- Connecting Power Junction Hubs -->
  <circle cx="100" cy="88" r="4" fill="#ffffff"/>
</svg>`
  },
  {
    id: 'tech-gadget-73',
    title: 'Percussion Deep-Tissue Massage Gun',
    tags: 'massage gun, theragun, fitness, recovery, muscle, health, percussion, wellness',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- Motor Cylinder Housing -->
  <rect x="42" y="44" width="96" height="42" rx="12" fill="#0f172a" stroke="#64748b" stroke-width="3"/>
  <!-- Ergonomic Vertical Grip Battery Handle -->
  <rect x="94" y="86" width="30" height="74" rx="8" fill="#1e293b" stroke="#334155" stroke-width="2"/>
  <!-- Round High-Density Foam Massage Ball Head -->
  <circle cx="34" cy="65" r="16" fill="#38bdf8" stroke="#0284c7" stroke-width="2"/>
  <line x1="38" y1="65" x2="44" y2="65" stroke="#94a3b8" stroke-width="4"/>
  <!-- Rear Speed Setting LED Ring -->
  <circle cx="134" cy="65" r="8" fill="#020617" stroke="#22c55e" stroke-width="2"/>
</svg>`
  },
  {
    id: 'tech-gadget-74',
    title: 'Desktop CNC Laser Engraver',
    tags: 'cnc, laser, engraver, maker, diy, cutter, wood, acrylic, machine, workshop',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- Outer Aluminum Gantry Frame -->
  <rect x="28" y="36" width="144" height="130" rx="8" fill="#0f172a" stroke="#475569" stroke-width="3"/>
  <!-- X-Axis Cross Rail -->
  <line x1="28" y1="94" x2="172" y2="94" stroke="#64748b" stroke-width="6"/>
  <!-- Laser Diode Head Module -->
  <rect x="88" y="74" width="24" height="38" rx="4" fill="#1e293b" stroke="#ef4444" stroke-width="2"/>
  <!-- Focused Violet Laser Dot & Etching Rays -->
  <line x1="100" y1="112" x2="100" y2="134" stroke="#a855f7" stroke-width="2.5" stroke-linecap="round"/>
  <circle cx="100" cy="134" r="3.5" fill="#f43f5e"/>
</svg>`
  },
  {
    id: 'tech-gadget-75',
    title: 'Handheld 3D Laser Scanner',
    tags: '3d scanner, laser, cad, modeling, scan, digital, point cloud, camera',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- Scanner Curved Wand Head -->
  <rect x="52" y="38" width="96" height="48" rx="16" fill="#0f172a" stroke="#38bdf8" stroke-width="3"/>
  <!-- Dual Cross Optical Sensor Eyes -->
  <circle cx="72" cy="62" r="8" fill="#020617" stroke="#06b6d4" stroke-width="1.5"/>
  <circle cx="128" cy="62" r="8" fill="#020617" stroke="#06b6d4" stroke-width="1.5"/>
  <!-- Central Structured Light Projector -->
  <rect x="94" y="54" width="12" height="16" rx="2" fill="#ef4444"/>
  <!-- Pistol Grip Handle -->
  <path d="M100 86 L100 160 C100 166 94 170 88 170" stroke="#475569" stroke-width="10" stroke-linecap="round"/>
  <!-- Projected Triangulation Scan Grid -->
  <path d="M90 28 L110 28 M84 20 L116 20" stroke="#38bdf8" stroke-width="2" stroke-linecap="round"/>
</svg>`
  },
  {
    id: 'tech-gadget-76',
    title: 'Precision Electric Screwdriver',
    tags: 'screwdriver, tool, precision, electric, repair, tech, bits, electronics',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- Pen-Style Aluminum Handle -->
  <rect x="88" y="44" width="24" height="116" rx="10" fill="#1e293b" stroke="#64748b" stroke-width="3"/>
  <!-- Forward & Reverse Rocker Buttons -->
  <rect x="94" y="70" width="12" height="12" rx="2" fill="#38bdf8"/>
  <rect x="94" y="88" width="12" height="12" rx="2" fill="#38bdf8"/>
  <!-- Shadowless LED Ring at Collar -->
  <ellipse cx="100" cy="44" rx="10" ry="3" fill="#ffffff"/>
  <!-- Magnetic Driver Bit Chuck & Tip -->
  <rect x="96" y="24" width="8" height="20" fill="#94a3b8"/>
  <polygon points="98,12 102,12 101,24 99,24" fill="#cbd5e1"/>
</svg>`
  },
  {
    id: 'tech-gadget-77',
    title: 'Smart Robotic Vacuum Cleaner',
    tags: 'vacuum, roomba, robovac, cleaner, lidar, smart home, clean, sweep',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- Round Robot Chassis Puck -->
  <circle cx="100" cy="100" r="66" fill="#0f172a" stroke="#38bdf8" stroke-width="3"/>
  <!-- Front Bumper Edge Segment -->
  <path d="M42 80 C50 50 80 38 100 38 C120 38 150 50 158 80" stroke="#475569" stroke-width="4" fill="none"/>
  <!-- Top Raised LiDAR Laser Turret -->
  <circle cx="100" cy="92" r="18" fill="#1e293b" stroke="#0ea5e9" stroke-width="2"/>
  <circle cx="100" cy="92" r="8" fill="#020617"/>
  <!-- Power & Home Button Icons -->
  <circle cx="100" cy="132" r="6" fill="#22c55e"/>
</svg>`
  },
  {
    id: 'tech-gadget-78',
    title: 'Smart Interactive Board Stylus',
    tags: 'stylus, smartboard, pen, education, classroom, screen, touch, digital',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- Stylus Body -->
  <polygon points="92,26 108,26 106,150 94,150" fill="#0f172a" stroke="#38bdf8" stroke-width="3"/>
  <!-- Smart Silicone Contact Tip -->
  <polygon points="94,150 106,150 100,168" fill="#ef4444"/>
  <!-- Wireless Pairing Antenna Collar -->
  <rect x="92" y="38" width="16" height="8" fill="#06b6d4"/>
  <!-- Radiating Touch Broadcast Arcs -->
  <path d="M84 174 Q100 186 116 174" stroke="#38bdf8" stroke-width="2.5" fill="none"/>
</svg>`
  },
  {
    id: 'tech-gadget-79',
    title: 'Satellite Starlink Phased Array',
    tags: 'starlink, satellite, dish, phased array, internet, space, router, broadband',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- Rectangular Tilted Dish -->
  <polygon points="56,40 144,30 154,106 66,116" fill="#f8fafc" stroke="#cbd5e1" stroke-width="3"/>
  <!-- Micro Array Hex Pattern Grid -->
  <circle cx="90" cy="66" r="3" fill="#64748b"/><circle cx="110" cy="64" r="3" fill="#64748b"/><circle cx="130" cy="62" r="3" fill="#64748b"/>
  <circle cx="80" cy="84" r="3" fill="#64748b"/><circle cx="100" cy="82" r="3" fill="#64748b"/><circle cx="120" cy="80" r="3" fill="#64748b"/>
  <!-- Central Articulated Mast -->
  <line x1="110" y1="112" x2="100" y2="152" stroke="#475569" stroke-width="6" stroke-linecap="round"/>
  <!-- Quad Base Feet -->
  <line x1="60" y1="168" x2="100" y2="152" stroke="#334155" stroke-width="4" stroke-linecap="round"/>
  <line x1="140" y1="168" x2="100" y2="152" stroke="#334155" stroke-width="4" stroke-linecap="round"/>
</svg>`
  },
  {
    id: 'tech-gadget-80',
    title: 'Dual-Screen Laptop Workstation',
    tags: 'laptop, dual screen, computer, notebook, zenbook, workstation, pc, folding',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- Top Main Display Lid -->
  <rect x="36" y="32" width="128" height="74" rx="8" fill="#0f172a" stroke="#38bdf8" stroke-width="2.5"/>
  <rect x="42" y="38" width="116" height="62" rx="4" fill="#0284c7" fill-opacity="0.2"/>
  <!-- Bottom Deck with Second Touch Screen -->
  <polygon points="26,160 174,160 164,106 36,106" fill="#1e293b" stroke="#64748b" stroke-width="2.5"/>
  <!-- Secondary Display Screen on Deck -->
  <polygon points="46,134 154,134 148,110 52,110" fill="#1e1b4b" stroke="#a855f7" stroke-width="1.5"/>
  <!-- Touchpad & Mini Keys Below -->
  <rect x="80" y="142" width="40" height="14" rx="2" fill="#0f172a"/>
</svg>`
  },
  {
    id: 'tech-gadget-81',
    title: 'Digital Night Vision Monocular',
    tags: 'night vision, monocular, tactical, military, infrared, green, scope, optic',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- Cylindrical Monocular Body -->
  <rect x="34" y="74" width="132" height="52" rx="14" fill="#1e293b" stroke="#22c55e" stroke-width="3"/>
  <!-- Objective Lens Bezel Front -->
  <rect x="22" y="66" width="16" height="68" rx="4" fill="#0f172a" stroke="#475569" stroke-width="2"/>
  <!-- Rubber Eye Cup Rear -->
  <path d="M166 82 C178 82 184 88 184 100 C184 112 178 118 166 118 Z" fill="#020617"/>
  <!-- Green Phosphor Display Glow Arc -->
  <circle cx="30" cy="100" r="10" fill="#22c55e"/>
  <!-- Focus Adjustment Ribs -->
  <line x1="60" y1="74" x2="60" y2="126" stroke="#475569" stroke-width="3"/>
  <line x1="72" y1="74" x2="72" y2="126" stroke="#475569" stroke-width="3"/>
</svg>`
  },
  {
    id: 'tech-gadget-82',
    title: 'Smart Mirror Fitness Display',
    tags: 'smart mirror, mirror, fitness, workout, gym, reflective, display, coach',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- Full-Length Mirror Frame -->
  <rect x="58" y="24" width="84" height="152" rx="14" fill="#0f172a" stroke="#cbd5e1" stroke-width="3"/>
  <!-- Reflective Glass Overlay -->
  <rect x="66" y="32" width="68" height="136" rx="8" fill="#1e293b" stroke="#38bdf8" stroke-width="1.5"/>
  <!-- Fitness Avatar Coach Silhouette -->
  <circle cx="100" cy="62" r="8" fill="#38bdf8"/>
  <path d="M92 84 L100 74 L108 84 L100 102 L92 118" stroke="#38bdf8" stroke-width="3" stroke-linecap="round" fill="none"/>
  <!-- Calorie & Heart Rate Metrics HUD -->
  <text x="74" y="132" fill="#ef4444" font-family="sans-serif" font-size="10" font-weight="900">142 BPM</text>
  <text x="74" y="146" fill="#f59e0b" font-family="sans-serif" font-size="10" font-weight="900">380 KCAL</text>
</svg>`
  },
  {
    id: 'tech-gadget-83',
    title: 'Wireless Lavalier Mic Duo',
    tags: 'mic, lavalier, wireless, dji mic, rode, audio, vlog, recording, transmitter',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- Mic Transmitter 1 -->
  <rect x="36" y="60" width="46" height="56" rx="10" fill="#0f172a" stroke="#38bdf8" stroke-width="2.5"/>
  <circle cx="59" cy="74" r="6" fill="#1e293b" stroke="#64748b" stroke-width="1.5"/> <!-- Grille -->
  <rect x="44" y="96" width="30" height="4" rx="2" fill="#22c55e"/> <!-- LED Meter -->
  <!-- Mic Transmitter 2 -->
  <rect x="92" y="60" width="46" height="56" rx="10" fill="#0f172a" stroke="#38bdf8" stroke-width="2.5"/>
  <circle cx="115" cy="74" r="6" fill="#1e293b" stroke="#64748b" stroke-width="1.5"/>
  <rect x="100" y="96" width="30" height="4" rx="2" fill="#22c55e"/>
  <!-- Charging & Receiver Base Box -->
  <rect x="30" y="126" width="140" height="42" rx="10" fill="#1e293b" stroke="#475569" stroke-width="2"/>
  <circle cx="100" cy="147" r="4" fill="#38bdf8"/>
</svg>`
  },
  {
    id: 'tech-gadget-84',
    title: 'Studio Reference Monitor Speaker',
    tags: 'speaker, studio monitor, krk, audio, sound, woofer, bass, music, producer',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- Wooden Speaker Cabinet -->
  <rect x="46" y="30" width="108" height="142" rx="12" fill="#0f172a" stroke="#334155" stroke-width="3"/>
  <!-- Silk Dome Tweeter (Top) -->
  <circle cx="100" cy="62" r="14" fill="#1e293b" stroke="#64748b" stroke-width="2"/>
  <circle cx="100" cy="62" r="6" fill="#020617"/>
  <!-- Kevlar Yellow Bass Woofer (Bottom) -->
  <circle cx="100" cy="120" r="34" fill="#facc15" stroke="#ca8a04" stroke-width="3"/>
  <circle cx="100" cy="120" r="16" fill="#0f172a" stroke="#020617" stroke-width="2"/>
  <!-- Front Bass Reflex Port -->
  <rect x="80" y="156" width="40" height="8" rx="4" fill="#020617"/>
</svg>`
  },
  {
    id: 'tech-gadget-85',
    title: 'Solar Security Floodlight',
    tags: 'floodlight, solar, security, led, motion sensor, outdoor, light, yard',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- Top Angled Solar Panel -->
  <polygon points="56,36 144,36 134,60 66,60" fill="#0284c7" stroke="#38bdf8" stroke-width="2"/>
  <!-- Dual LED Floodlight Pods -->
  <rect x="36" y="74" width="56" height="42" rx="6" fill="#0f172a" stroke="#facc15" stroke-width="2.5"/>
  <rect x="42" y="80" width="44" height="30" rx="3" fill="#fef08a"/>
  <rect x="108" y="74" width="56" height="42" rx="6" fill="#0f172a" stroke="#facc15" stroke-width="2.5"/>
  <rect x="114" y="80" width="44" height="30" rx="3" fill="#fef08a"/>
  <!-- Center Motion PIR Sensor Sphere -->
  <circle cx="100" cy="136" r="12" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>
  <!-- Wall Mount Bracket Stem -->
  <rect x="94" y="148" width="12" height="26" fill="#475569"/>
</svg>`
  },
  {
    id: 'tech-gadget-86',
    title: '360 Cross-Line Laser Level',
    tags: 'laser level, level, construction, 360, green laser, builder, tripod, tool',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- Level Rugged Rubber Cube -->
  <rect x="62" y="52" width="76" height="84" rx="14" fill="#0f172a" stroke="#22c55e" stroke-width="3"/>
  <!-- Top 360 Laser Turret Glass Window -->
  <rect x="76" y="34" width="48" height="20" rx="4" fill="#14532d" stroke="#22c55e" stroke-width="2"/>
  <!-- Emitted High-Visibility Green Laser Lines -->
  <line x1="20" y1="44" x2="180" y2="44" stroke="#4ade80" stroke-width="3" stroke-linecap="round"/>
  <line x1="100" y1="12" x2="100" y2="188" stroke="#4ade80" stroke-width="3" stroke-linecap="round"/>
  <!-- Pendulum Lock Switch -->
  <rect x="88" y="90" width="24" height="12" rx="3" fill="#ef4444"/>
</svg>`
  },
  {
    id: 'tech-gadget-87',
    title: 'Smart Heated Coffee Mug',
    tags: 'mug, ember, coffee, smart mug, heat, temperature, tea, cup, drink',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- Ceramic Smart Mug Body -->
  <rect x="56" y="44" width="76" height="96" rx="14" fill="#0f172a" stroke="#64748b" stroke-width="3"/>
  <!-- Mug Handle -->
  <path d="M132 60 C154 60 154 110 132 110" stroke="#64748b" stroke-width="6" stroke-linecap="round" fill="none"/>
  <!-- LED Temperature Dial Dot -->
  <circle cx="94" cy="124" r="3" fill="#f97316"/>
  <!-- Coaster Induction Charging Base Puck -->
  <ellipse cx="94" cy="148" rx="52" ry="12" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
  <!-- Rising Warm Vapor Steam -->
  <path d="M78 34 Q84 22 78 12" stroke="#94a3b8" stroke-width="2" stroke-linecap="round" fill="none"/>
  <path d="M94 34 Q100 22 94 12" stroke="#94a3b8" stroke-width="2" stroke-linecap="round" fill="none"/>
  <path d="M110 34 Q116 22 110 12" stroke="#94a3b8" stroke-width="2" stroke-linecap="round" fill="none"/>
</svg>`
  },
  {
    id: 'tech-gadget-88',
    title: 'Sonic Electric Toothbrush',
    tags: 'toothbrush, sonic, dental, hygiene, electric, bathroom, motor, brush',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- Slim Ergonomic Handle Shaft -->
  <rect x="88" y="74" width="24" height="102" rx="12" fill="#0f172a" stroke="#38bdf8" stroke-width="2.5"/>
  <!-- Power & Mode Change Button -->
  <circle cx="100" cy="110" r="5" fill="#38bdf8"/>
  <circle cx="100" cy="130" r="2.5" fill="#22c55e"/>
  <circle cx="100" cy="142" r="2.5" fill="#22c55e"/>
  <!-- Stainless Drive Shaft -->
  <line x1="100" y1="74" x2="100" y2="52" stroke="#94a3b8" stroke-width="3"/>
  <!-- Bristle Head with Sonic Wave Vibrations -->
  <rect x="94" y="24" width="12" height="28" rx="6" fill="#38bdf8"/>
  <path d="M84 32 Q90 38 84 44" stroke="#06b6d4" stroke-width="2" fill="none"/>
  <path d="M116 32 Q110 38 116 44" stroke="#06b6d4" stroke-width="2" fill="none"/>
</svg>`
  },
  {
    id: 'tech-gadget-89',
    title: 'RGB Headset Stand with USB Hub',
    tags: 'headset stand, rgb, gaming, audio, desk, setup, hanger, usb, accessory',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- Curved Headphone Cradle Top Hanger -->
  <path d="M72 40 C72 32 128 32 128 40" stroke="#64748b" stroke-width="8" stroke-linecap="round"/>
  <!-- Vertical Support Column Mast -->
  <line x1="100" y1="40" x2="100" y2="148" stroke="#334155" stroke-width="6"/>
  <!-- Weighted Base with RGB Glowing Perimeter -->
  <rect x="52" y="148" width="96" height="24" rx="8" fill="#0f172a" stroke="#ec4899" stroke-width="3"/>
  <!-- Built-in USB 3.0 Ports on Base -->
  <rect x="74" y="156" width="18" height="8" rx="2" fill="#0284c7"/>
  <rect x="108" y="156" width="18" height="8" rx="2" fill="#0284c7"/>
</svg>`
  },
  {
    id: 'tech-gadget-90',
    title: 'EEG Smart Biometric Sleep Mask',
    tags: 'sleep mask, eeg, brainwave, sleep, biometric, health, dreaming, audio',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- Ergonomic Contoured Eye Mask Body -->
  <path d="M36 94 C36 74 64 68 86 68 C100 68 100 80 100 80 C100 80 100 68 114 68 C136 68 164 74 164 94 C164 122 136 128 114 124 C104 122 100 112 100 112 C100 112 96 122 86 124 C64 128 36 122 36 94 Z" fill="#0f172a" stroke="#8b5cf6" stroke-width="3"/>
  <!-- EEG Brainwave Sensor Tracks -->
  <path d="M60 88 Q70 80 80 88 T100 88" stroke="#c084fc" stroke-width="2" fill="none"/>
  <path d="M120 88 Q130 80 140 88 T160 88" stroke="#c084fc" stroke-width="2" fill="none"/>
  <!-- Elastic Comfort Strap -->
  <line x1="20" y1="94" x2="36" y2="94" stroke="#475569" stroke-width="6"/>
  <line x1="164" y1="94" x2="180" y2="94" stroke="#475569" stroke-width="6"/>
</svg>`
  },
  {
    id: 'tech-gadget-91',
    title: 'Underwater Diver Sea Scooter',
    tags: 'sea scooter, diver, underwater, propulsion, ocean, water, submarine, swim',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- Twin Propeller Duct Shrouds -->
  <ellipse cx="64" cy="116" rx="22" ry="28" fill="#0f172a" stroke="#f59e0b" stroke-width="3"/>
  <ellipse cx="136" cy="116" rx="22" ry="28" fill="#0f172a" stroke="#f59e0b" stroke-width="3"/>
  <!-- Central Battery Streamlined Nacelle -->
  <rect x="76" y="56" width="48" height="92" rx="18" fill="#1e293b" stroke="#38bdf8" stroke-width="2.5"/>
  <!-- Action Cam Mount Bracket at Nose -->
  <rect x="94" y="44" width="12" height="12" rx="2" fill="#ef4444"/>
  <!-- Dual Trigger Grips -->
  <line x1="42" y1="116" x2="42" y2="136" stroke="#475569" stroke-width="5" stroke-linecap="round"/>
  <line x1="158" y1="116" x2="158" y2="136" stroke="#475569" stroke-width="5" stroke-linecap="round"/>
</svg>`
  },
  {
    id: 'tech-gadget-92',
    title: 'Folding Solar Camping Array',
    tags: 'solar, camping, fold, panel, outdoor, green, power, emergency, offgrid',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- Quad Tri-Fold Canvas Panels -->
  <rect x="24" y="58" width="34" height="84" rx="4" fill="#0284c7" stroke="#38bdf8" stroke-width="2"/>
  <rect x="62" y="58" width="34" height="84" rx="4" fill="#0284c7" stroke="#38bdf8" stroke-width="2"/>
  <rect x="100" y="58" width="34" height="84" rx="4" fill="#0284c7" stroke="#38bdf8" stroke-width="2"/>
  <rect x="138" y="58" width="34" height="84" rx="4" fill="#0284c7" stroke="#38bdf8" stroke-width="2"/>
  <!-- Grid Wires in Cells -->
  <line x1="24" y1="100" x2="172" y2="100" stroke="#ffffff" stroke-width="1.5" stroke-opacity="0.7"/>
  <!-- Corner Hanging Grommets -->
  <circle cx="28" cy="64" r="2.5" fill="#ffffff"/>
  <circle cx="168" cy="64" r="2.5" fill="#ffffff"/>
</svg>`
  },
  {
    id: 'tech-gadget-93',
    title: 'Holographic 3D Fan Projector',
    tags: 'hologram, fan, 3d, display, projector, blade, floating, illusion, tech',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- Central Motor Spindle -->
  <circle cx="100" cy="100" r="14" fill="#0f172a" stroke="#64748b" stroke-width="3"/>
  <!-- 4 Spinning LED Fan Blades -->
  <line x1="100" y1="26" x2="100" y2="174" stroke="#38bdf8" stroke-width="6" stroke-linecap="round"/>
  <line x1="26" y1="100" x2="174" y2="100" stroke="#38bdf8" stroke-width="6" stroke-linecap="round"/>
  <!-- Floating 3D Holographic Globe Illusion -->
  <circle cx="100" cy="100" r="46" stroke="#a855f7" stroke-width="2" stroke-dasharray="6 4" fill="none"/>
  <ellipse cx="100" cy="100" rx="46" ry="18" stroke="#a855f7" stroke-width="1.5" fill="none"/>
</svg>`
  },
  {
    id: 'tech-gadget-94',
    title: 'Smart Wi-Fi Power Strip',
    tags: 'power strip, smart plug, wifi, surge protector, outlets, electrical, iot',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- Extended Power Strip Bar -->
  <rect x="28" y="74" width="144" height="52" rx="12" fill="#0f172a" stroke="#475569" stroke-width="3"/>
  <!-- 3 Grounded Smart AC Outlets -->
  <g fill="#1e293b" stroke="#64748b" stroke-width="1.5">
    <circle cx="56" cy="100" r="14"/>
    <circle cx="94" cy="100" r="14"/>
    <circle cx="132" cy="100" r="14"/>
  </g>
  <!-- Socket Prongs -->
  <line x1="52" y1="96" x2="52" y2="104" stroke="#ffffff" stroke-width="2"/>
  <line x1="60" y1="96" x2="60" y2="104" stroke="#ffffff" stroke-width="2"/>
  <line x1="90" y1="96" x2="90" y2="104" stroke="#ffffff" stroke-width="2"/>
  <line x1="98" y1="96" x2="98" y2="104" stroke="#ffffff" stroke-width="2"/>
  <!-- Individual Status LEDs -->
  <circle cx="56" cy="80" r="2" fill="#22c55e"/>
  <circle cx="94" cy="80" r="2" fill="#22c55e"/>
  <circle cx="132" cy="80" r="2" fill="#22c55e"/>
</svg>`
  },
  {
    id: 'tech-gadget-95',
    title: 'Biometric Smart Quick-Vault Safe',
    tags: 'safe, vault, biometric, gun safe, security, lockbox, steel, scanner, protection',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- Heavy Gauge Steel Safe Body -->
  <rect x="36" y="56" width="128" height="96" rx="12" fill="#0f172a" stroke="#38bdf8" stroke-width="3.5"/>
  <!-- Top Quick-Access Fingerprint Pad -->
  <ellipse cx="100" cy="74" rx="18" ry="10" fill="#020617" stroke="#22c55e" stroke-width="2"/>
  <!-- Hand Contoured Grip Grooves -->
  <line x1="66" y1="106" x2="66" y2="128" stroke="#334155" stroke-width="6" stroke-linecap="round"/>
  <line x1="88" y1="102" x2="88" y2="132" stroke="#334155" stroke-width="6" stroke-linecap="round"/>
  <line x1="112" y1="102" x2="112" y2="132" stroke="#334155" stroke-width="6" stroke-linecap="round"/>
  <line x1="134" y1="106" x2="134" y2="128" stroke="#334155" stroke-width="6" stroke-linecap="round"/>
</svg>`
  },
  {
    id: 'tech-gadget-96',
    title: 'Portable Bluetooth Label Maker',
    tags: 'label maker, printer, thermal, stickers, organization, office, bluetooth',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- Minimal Handheld Printer Body -->
  <rect x="52" y="44" width="96" height="112" rx="20" fill="#0f172a" stroke="#10b981" stroke-width="3"/>
  <!-- Dispensed Adhesive Label Strip -->
  <rect x="30" y="76" width="36" height="18" rx="3" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
  <text x="35" y="89" fill="#0f172a" font-family="sans-serif" font-size="9" font-weight="900">LABEL</text>
  <!-- Tape Cut Trigger Button -->
  <rect x="44" y="60" width="8" height="14" rx="2" fill="#ef4444"/>
  <!-- Wireless Bluetooth Indicator Dot -->
  <circle cx="100" cy="120" r="5" fill="#38bdf8"/>
</svg>`
  },
  {
    id: 'tech-gadget-97',
    title: 'Smart LED Jump Rope Counter',
    tags: 'jump rope, fitness, smart rope, cardio, workout, led, counter, training',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- Left Handle with Digital LCD -->
  <rect x="42" y="66" width="22" height="96" rx="8" fill="#0f172a" stroke="#ec4899" stroke-width="2.5"/>
  <rect x="46" y="88" width="14" height="26" rx="3" fill="#020617"/>
  <text x="49" y="104" fill="#22c55e" font-family="monospace" font-size="10" font-weight="700">120</text>
  <!-- Right Matching Handle -->
  <rect x="136" y="66" width="22" height="96" rx="8" fill="#0f172a" stroke="#ec4899" stroke-width="2.5"/>
  <!-- Swinging Steel Wire Cable with Persistent LED Glow -->
  <path d="M53 66 C53 20 147 20 147 66" stroke="#f43f5e" stroke-width="3.5" fill="none"/>
</svg>`
  },
  {
    id: 'tech-gadget-98',
    title: 'Magnetic Wireless Car Mount',
    tags: 'car mount, magsafe, wireless charger, automotive, vent, phone holder',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- AC Air Vent Prongs (Behind) -->
  <rect x="94" y="142" width="12" height="30" rx="3" fill="#334155"/>
  <!-- Circular Magnetic Induction Charging Face -->
  <circle cx="100" cy="90" r="52" fill="#0f172a" stroke="#38bdf8" stroke-width="3"/>
  <!-- MagSafe Magnetic Ring Geometry -->
  <circle cx="100" cy="90" r="38" stroke="#64748b" stroke-width="3" stroke-dasharray="8 6" fill="none"/>
  <!-- Lightning Energy Symbol -->
  <polygon points="104,74 92,94 100,94 96,110 110,88 100,88" fill="#22c55e"/>
</svg>`
  },
  {
    id: 'tech-gadget-99',
    title: 'Cyberpunk Bionic Prosthetic Arm',
    tags: 'prosthetic, bionic, cyberpunk, arm, hand, cyber, robotic, future, transhuman',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- Carbon Fiber Forearm Socket -->
  <path d="M50 146 L70 94 L114 94 L134 146 Z" fill="#0f172a" stroke="#06b6d4" stroke-width="3"/>
  <!-- Articulated Mechanical Wrist Pivot -->
  <ellipse cx="92" cy="94" rx="22" ry="8" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
  <!-- Articulated Bionic Fingers -->
  <path d="M76 90 L74 48 L76 34" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>
  <path d="M86 90 L86 42 L88 28" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>
  <path d="M98 90 L98 44 L100 30" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>
  <path d="M108 90 L110 52 L112 40" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>
  <!-- Opposable Thumb -->
  <path d="M68 96 L54 78 L58 66" stroke="#94a3b8" stroke-width="4" stroke-linecap="round"/>
  <!-- Neon Sinew Circuit Cables -->
  <line x1="78" y1="110" x2="106" y2="110" stroke="#f43f5e" stroke-width="2"/>
  <line x1="72" y1="126" x2="112" y2="126" stroke="#38bdf8" stroke-width="2"/>
</svg>`
  },
  {
    id: 'tech-gadget-100',
    title: 'Quantum AI Core Tesseract',
    tags: 'quantum, ai, tesseract, hypercube, core, sci-fi, future, supercomputer, singularity',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- Outer Floating Translucent Cube -->
  <polygon points="100,26 156,58 156,122 100,154 44,122 44,58" fill="#0f172a" stroke="#a855f7" stroke-width="3" stroke-linejoin="round"/>
  <!-- Internal Concentric Hypercube Core -->
  <polygon points="100,64 128,80 128,112 100,128 72,112 72,80" fill="#2e1065" stroke="#38bdf8" stroke-width="2.5" stroke-linejoin="round"/>
  <!-- Quantum Core Interdimensional Rays -->
  <line x1="100" y1="26" x2="100" y2="64" stroke="#ec4899" stroke-width="2"/>
  <line x1="156" y1="58" x2="128" y2="80" stroke="#ec4899" stroke-width="2"/>
  <line x1="156" y1="122" x2="128" y2="112" stroke="#ec4899" stroke-width="2"/>
  <line x1="100" y1="154" x2="100" y2="128" stroke="#ec4899" stroke-width="2"/>
  <line x1="44" y1="122" x2="72" y2="112" stroke="#ec4899" stroke-width="2"/>
  <line x1="44" y1="58" x2="72" y2="80" stroke="#ec4899" stroke-width="2"/>
  <!-- Central Singularity Orb -->
  <circle cx="100" cy="96" r="8" fill="#ffffff"/>
</svg>`
  }
];

// Read existing src/techGadgetsData.js
const targetFile = path.resolve(__dirname, '../src/techGadgetsData.js');
let existingContent = fs.readFileSync(targetFile, 'utf8');

// Parse existing array
const match = existingContent.match(/export const TECH_GADGETS_ELEMENTS = (\[[\s\S]*?\]);/);
if (!match) {
  console.error('Could not find TECH_GADGETS_ELEMENTS in', targetFile);
  process.exit(1);
}

const currentList = JSON.parse(match[1]);
console.log('Existing items count:', currentList.length);

const formattedMore = MORE_TECH_ELEMENTS.map(item => ({
  id: item.id,
  title: item.title,
  category: 'Tech Gadgets',
  pack: 'Tech Gadgets',
  tags: item.tags,
  svgCode: item.svgCode
}));

const combinedList = [...currentList, ...formattedMore];
console.log('New total items count:', combinedList.length);

const updatedContent = `// Iconderry Tech & Modern UI Gadgets Mega Pack
// 100 High-Definition, Production-Ready Vector Gadgets & Electronics
export const TECH_GADGETS_ELEMENTS = ${JSON.stringify(combinedList, null, 2)};
`;

fs.writeFileSync(targetFile, updatedContent, 'utf8');
console.log('SUCCESS: Successfully updated src/techGadgetsData.js with 100 items!');
