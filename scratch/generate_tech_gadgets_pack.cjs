// Generator script for 50 unique Tech & Gadgets vector elements
const fs = require('fs');
const path = require('path');

const TECH_ELEMENTS = [
  {
    id: 'tech-gadget-01',
    title: 'Curved Ultra-Wide Monitor',
    tags: 'monitor, screen, display, curved, ultrawide, gaming, pc, desktop, hardware',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <defs>
    <linearGradient id="tg01Screen" x1="20" y1="40" x2="180" y2="120" gradientUnits="userSpaceOnUse">
      <stop stop-color="#0f172a"/>
      <stop offset="0.5" stop-color="#1e1b4b"/>
      <stop offset="1" stop-color="#0284c7"/>
    </linearGradient>
    <linearGradient id="tg01Glow" x1="30" y1="60" x2="170" y2="110" gradientUnits="userSpaceOnUse">
      <stop stop-color="#38bdf8" stop-opacity="0.8"/>
      <stop offset="1" stop-color="#818cf8" stop-opacity="0.2"/>
    </linearGradient>
  </defs>
  <!-- Curved Screen Frame -->
  <path d="M16 48 C60 40 140 40 184 48 L180 126 C138 134 62 134 20 126 Z" fill="#090d16" stroke="#334155" stroke-width="3" stroke-linejoin="round"/>
  <!-- Display Panel -->
  <path d="M22 53 C62 46 138 46 178 53 L175 121 C135 128 65 128 25 121 Z" fill="url(#tg01Screen)"/>
  <!-- Ambient Wave on Screen -->
  <path d="M30 100 Q70 70 110 95 T170 85" stroke="url(#tg01Glow)" stroke-width="3" fill="none" stroke-linecap="round"/>
  <circle cx="110" cy="95" r="4" fill="#38bdf8"/>
  <circle cx="150" cy="90" r="3" fill="#818cf8"/>
  <!-- Monitor Stand Stem -->
  <polygon points="94,126 106,126 109,165 91,165" fill="#1e293b" stroke="#475569" stroke-width="2"/>
  <!-- V-Shaped Stand Base -->
  <path d="M60 178 L100 165 L140 178" stroke="#38bdf8" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
  <!-- Power Status LED -->
  <circle cx="100" cy="130" r="2" fill="#22c55e"/>
</svg>`
  },
  {
    id: 'tech-gadget-02',
    title: 'Neural AI Brain Chip',
    tags: 'ai, chip, processor, cpu, neural, brain, artificial intelligence, silicon, hardware',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <defs>
    <linearGradient id="tg02Chip" x1="50" y1="50" x2="150" y2="150" gradientUnits="userSpaceOnUse">
      <stop stop-color="#1e1b4b"/>
      <stop offset="1" stop-color="#0f172a"/>
    </linearGradient>
    <linearGradient id="tg02Core" x1="75" y1="75" x2="125" y2="125" gradientUnits="userSpaceOnUse">
      <stop stop-color="#a855f7"/>
      <stop offset="1" stop-color="#6366f1"/>
    </linearGradient>
  </defs>
  <!-- CPU Substrate Outer Edge -->
  <rect x="42" y="42" width="116" height="116" rx="14" fill="url(#tg02Chip)" stroke="#38bdf8" stroke-width="2.5"/>
  <!-- External Gold Pins -->
  <g stroke="#f59e0b" stroke-width="3" stroke-linecap="round">
    <line x1="60" y1="42" x2="60" y2="28"/><line x1="80" y1="42" x2="80" y2="28"/><line x1="100" y1="42" x2="100" y2="28"/><line x1="120" y1="42" x2="120" y2="28"/><line x1="140" y1="42" x2="140" y2="28"/>
    <line x1="60" y1="158" x2="60" y2="172"/><line x1="80" y1="158" x2="80" y2="172"/><line x1="100" y1="158" x2="100" y2="172"/><line x1="120" y1="158" x2="120" y2="172"/><line x1="140" y1="158" x2="140" y2="172"/>
    <line x1="42" y1="60" x2="28" y2="60"/><line x1="42" y1="80" x2="28" y2="80"/><line x1="42" y1="100" x2="28" y2="100"/><line x1="42" y1="120" x2="28" y2="120"/><line x1="42" y1="140" x2="28" y2="140"/>
    <line x1="158" y1="60" x2="172" y2="60"/><line x1="158" y1="80" x2="172" y2="80"/><line x1="158" y1="100" x2="172" y2="100"/><line x1="158" y1="120" x2="172" y2="120"/><line x1="158" y1="140" x2="172" y2="140"/>
  </g>
  <!-- Center Neural Silicon Core -->
  <rect x="72" y="72" width="56" height="56" rx="8" fill="url(#tg02Core)" stroke="#c084fc" stroke-width="2"/>
  <!-- Neural Synapse Nodes in Brain Shape -->
  <path d="M85 88 Q100 82 115 88 Q118 100 112 112 Q100 118 88 112 Q82 100 85 88 Z" fill="none" stroke="#ffffff" stroke-width="2" stroke-dasharray="3 3"/>
  <circle cx="100" cy="100" r="6" fill="#38bdf8"/>
  <circle cx="88" cy="94" r="3.5" fill="#f43f5e"/>
  <circle cx="112" cy="94" r="3.5" fill="#f43f5e"/>
  <circle cx="100" cy="112" r="3.5" fill="#34d399"/>
  <!-- Circuit Traces Connecting Nodes -->
  <line x1="88" y1="94" x2="100" y2="100" stroke="#38bdf8" stroke-width="1.5"/>
  <line x1="112" y1="94" x2="100" y2="100" stroke="#38bdf8" stroke-width="1.5"/>
  <line x1="100" y1="112" x2="100" y2="100" stroke="#38bdf8" stroke-width="1.5"/>
</svg>`
  },
  {
    id: 'tech-gadget-03',
    title: 'Foldable Smartphone',
    tags: 'phone, smartphone, mobile, foldable, dual screen, gadget, tech, oled',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <defs>
    <linearGradient id="tg03PhoneL" x1="40" y1="35" x2="100" y2="165" gradientUnits="userSpaceOnUse">
      <stop stop-color="#0f172a"/>
      <stop offset="1" stop-color="#1e293b"/>
    </linearGradient>
    <linearGradient id="tg03PhoneR" x1="100" y1="35" x2="160" y2="165" gradientUnits="userSpaceOnUse">
      <stop stop-color="#1e293b"/>
      <stop offset="1" stop-color="#0f172a"/>
    </linearGradient>
  </defs>
  <!-- Left Screen Half -->
  <rect x="36" y="32" width="62" height="136" rx="8" fill="url(#tg03PhoneL)" stroke="#475569" stroke-width="2"/>
  <!-- Right Screen Half -->
  <rect x="102" y="32" width="62" height="136" rx="8" fill="url(#tg03PhoneR)" stroke="#475569" stroke-width="2"/>
  <!-- Center Flexible Hinge Spine -->
  <line x1="99" y1="32" x2="99" y2="168" stroke="#06b6d4" stroke-width="3"/>
  <line x1="101" y1="32" x2="101" y2="168" stroke="#38bdf8" stroke-width="1"/>
  <!-- Left Display Active Interface -->
  <rect x="42" y="40" width="50" height="120" rx="4" fill="#0284c7" fill-opacity="0.15"/>
  <circle cx="54" cy="54" r="5" fill="#38bdf8"/><circle cx="70" cy="54" r="5" fill="#818cf8"/><circle cx="86" cy="54" r="5" fill="#34d399"/>
  <rect x="46" y="70" width="42" height="14" rx="3" fill="#38bdf8" fill-opacity="0.4"/>
  <rect x="46" y="90" width="42" height="60" rx="4" fill="#1e1b4b" stroke="#6366f1" stroke-width="1.5"/>
  <!-- Right Display Active Interface -->
  <rect x="108" y="40" width="50" height="120" rx="4" fill="#a855f7" fill-opacity="0.15"/>
  <circle cx="133" cy="50" r="3.5" fill="#020617"/> <!-- Selfie Camera Punch Hole -->
  <rect x="114" y="64" width="38" height="40" rx="6" fill="#a855f7" fill-opacity="0.35"/>
  <line x1="114" y1="116" x2="152" y2="116" stroke="#c084fc" stroke-width="3" stroke-linecap="round"/>
  <line x1="114" y1="126" x2="142" y2="126" stroke="#94a3b8" stroke-width="3" stroke-linecap="round"/>
  <line x1="114" y1="136" x2="130" y2="136" stroke="#94a3b8" stroke-width="3" stroke-linecap="round"/>
</svg>`
  },
  {
    id: 'tech-gadget-04',
    title: 'Biometric Fingerprint Scanner',
    tags: 'biometric, fingerprint, security, identity, touch id, scan, cyber, sensor',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <defs>
    <linearGradient id="tg04ScanBg" x1="40" y1="40" x2="160" y2="160" gradientUnits="userSpaceOnUse">
      <stop stop-color="#020617"/>
      <stop offset="1" stop-color="#0f172a"/>
    </linearGradient>
  </defs>
  <!-- Scanner Bezel Outer Ring -->
  <rect x="35" y="35" width="130" height="130" rx="28" fill="url(#tg04ScanBg)" stroke="#06b6d4" stroke-width="3"/>
  <!-- Glass Sensor Area -->
  <circle cx="100" cy="100" r="54" fill="#082f49" stroke="#0ea5e9" stroke-width="1.5" stroke-dasharray="6 4"/>
  <!-- Fingerprint Curved Ridges -->
  <g stroke="#38bdf8" stroke-width="3" stroke-linecap="round" fill="none">
    <path d="M100 68 C80 68 70 82 70 100 C70 120 78 135 90 142"/>
    <path d="M100 76 C86 76 78 86 78 100 C78 116 84 128 94 135"/>
    <path d="M100 84 C92 84 86 91 86 100 C86 112 91 122 100 128"/>
    <path d="M100 92 C97 92 94 95 94 100 C94 106 97 114 102 120"/>
    <path d="M106 100 C106 108 104 116 100 122"/>
    <path d="M114 96 C114 110 110 124 104 132"/>
    <path d="M122 92 C122 112 116 128 108 138"/>
    <path d="M130 98 C130 118 122 134 112 144"/>
  </g>
  <!-- Active Green Laser Scanning Beam Line -->
  <line x1="46" y1="100" x2="154" y2="100" stroke="#22c55e" stroke-width="3" stroke-linecap="round"/>
  <line x1="46" y1="100" x2="154" y2="100" stroke="#4ade80" stroke-width="1"/>
</svg>`
  },
  {
    id: 'tech-gadget-05',
    title: 'Quantum Cloud Server',
    tags: 'cloud, server, quantum, database, datacenter, network, computing, hosting',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <defs>
    <linearGradient id="tg05Cloud" x1="40" y1="40" x2="160" y2="140" gradientUnits="userSpaceOnUse">
      <stop stop-color="#0284c7"/>
      <stop offset="1" stop-color="#1e1b4b"/>
    </linearGradient>
  </defs>
  <!-- Modern Stylized Cloud Base -->
  <path d="M60 115 C45 115 32 103 32 88 C32 75 42 63 55 61 C60 44 76 32 95 32 C116 32 133 46 138 65 C150 66 160 76 160 88 C160 102 149 115 135 115 Z" fill="url(#tg05Cloud)" stroke="#38bdf8" stroke-width="3"/>
  <!-- Integrated Server Blade Chassis -->
  <rect x="52" y="105" width="96" height="58" rx="8" fill="#0f172a" stroke="#64748b" stroke-width="2"/>
  <!-- Blade Slot 1 -->
  <rect x="58" y="112" width="84" height="12" rx="3" fill="#1e293b"/>
  <circle cx="66" cy="118" r="2.5" fill="#22c55e"/><circle cx="74" cy="118" r="2.5" fill="#38bdf8"/>
  <line x1="86" y1="118" x2="134" y2="118" stroke="#475569" stroke-width="2" stroke-linecap="round"/>
  <!-- Blade Slot 2 -->
  <rect x="58" y="128" width="84" height="12" rx="3" fill="#1e293b"/>
  <circle cx="66" cy="134" r="2.5" fill="#22c55e"/><circle cx="74" cy="134" r="2.5" fill="#f59e0b"/>
  <line x1="86" y1="134" x2="134" y2="134" stroke="#475569" stroke-width="2" stroke-linecap="round"/>
  <!-- Blade Slot 3 -->
  <rect x="58" y="144" width="84" height="12" rx="3" fill="#1e293b"/>
  <circle cx="66" cy="150" r="2.5" fill="#38bdf8"/><circle cx="74" cy="150" r="2.5" fill="#22c55e"/>
  <line x1="86" y1="150" x2="134" y2="150" stroke="#475569" stroke-width="2" stroke-linecap="round"/>
  <!-- Network Downlink Beams -->
  <line x1="100" y1="164" x2="100" y2="182" stroke="#38bdf8" stroke-width="3" stroke-linecap="round" stroke-dasharray="3 3"/>
  <circle cx="100" cy="184" r="4" fill="#38bdf8"/>
</svg>`
  },
  {
    id: 'tech-gadget-06',
    title: 'Cybersecurity Shield Vault',
    tags: 'security, shield, cyber, vault, antivirus, protection, firewall, encrypt',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <defs>
    <linearGradient id="tg06Shield" x1="40" y1="30" x2="160" y2="170" gradientUnits="userSpaceOnUse">
      <stop stop-color="#1e1b4b"/>
      <stop offset="0.5" stop-color="#0f172a"/>
      <stop offset="1" stop-color="#0284c7"/>
    </linearGradient>
  </defs>
  <!-- Cyber Shield Silhouette -->
  <path d="M100 28 L162 52 C162 110 135 152 100 174 C65 152 38 110 38 52 Z" fill="url(#tg06Shield)" stroke="#06b6d4" stroke-width="3.5" stroke-linejoin="round"/>
  <!-- Inner Shield Glow Inset -->
  <path d="M100 40 L150 60 C150 106 128 140 100 158 C72 140 50 106 50 60 Z" fill="none" stroke="#38bdf8" stroke-width="1.5" stroke-opacity="0.6"/>
  <!-- Center Hexagonal Vault Lock -->
  <polygon points="100,74 122,86 122,112 100,124 78,112 78,86" fill="#0f172a" stroke="#22c55e" stroke-width="2.5"/>
  <!-- Center Keyhole Socket -->
  <circle cx="100" cy="95" r="7" fill="#22c55e"/>
  <polygon points="96,96 104,96 107,110 93,110" fill="#22c55e"/>
  <!-- Circuit Nodes around Shield -->
  <line x1="78" y1="99" x2="58" y2="99" stroke="#38bdf8" stroke-width="2"/>
  <circle cx="56" cy="99" r="3" fill="#38bdf8"/>
  <line x1="122" y1="99" x2="142" y2="99" stroke="#38bdf8" stroke-width="2"/>
  <circle cx="144" cy="99" r="3" fill="#38bdf8"/>
</svg>`
  },
  {
    id: 'tech-gadget-07',
    title: 'Smart Watch Ultra',
    tags: 'watch, smartwatch, wearable, apple, fitness, health, tracker, gadget, display',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <defs>
    <linearGradient id="tg07Case" x1="60" y1="50" x2="140" y2="150" gradientUnits="userSpaceOnUse">
      <stop stop-color="#334155"/>
      <stop offset="1" stop-color="#0f172a"/>
    </linearGradient>
  </defs>
  <!-- Watch Strap Top -->
  <path d="M74 48 L74 20 C74 16 78 12 82 12 L118 12 C122 12 126 16 126 20 L126 48 Z" fill="#f97316"/>
  <!-- Watch Strap Bottom -->
  <path d="M74 152 L74 180 C74 184 78 188 82 188 L118 188 C122 188 126 184 126 180 L126 152 Z" fill="#f97316"/>
  <!-- Watch Case Chassis -->
  <rect x="54" y="44" width="92" height="112" rx="28" fill="url(#tg07Case)" stroke="#64748b" stroke-width="3"/>
  <!-- Digital Crown Rotary Knob -->
  <rect x="146" y="68" width="8" height="24" rx="3" fill="#f97316" stroke="#ea580c" stroke-width="1.5"/>
  <!-- Action Button -->
  <rect x="46" y="78" width="8" height="18" rx="2" fill="#64748b"/>
  <!-- OLED Retina Display -->
  <rect x="62" y="52" width="76" height="96" rx="20" fill="#020617"/>
  <!-- Digital Clock & UI -->
  <text x="70" y="80" fill="#ffffff" font-family="monospace" font-size="20" font-weight="900">09:41</text>
  <!-- Fitness Heart-Rate Pulse Waveform -->
  <path d="M70 115 L82 115 L87 102 L93 126 L99 110 L104 118 L108 115 L128 115" stroke="#ef4444" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
  <!-- Circular Activity Rings -->
  <circle cx="100" cy="132" r="6" stroke="#22c55e" stroke-width="2" fill="none"/>
  <circle cx="116" cy="132" r="6" stroke="#06b6d4" stroke-width="2" fill="none"/>
</svg>`
  },
  {
    id: 'tech-gadget-08',
    title: 'Wireless Studio Headphones',
    tags: 'headphones, audio, music, sound, wireless, bluetooth, anc, studio, headset',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <defs>
    <linearGradient id="tg08Headband" x1="40" y1="30" x2="160" y2="30" gradientUnits="userSpaceOnUse">
      <stop stop-color="#475569"/>
      <stop offset="0.5" stop-color="#94a3b8"/>
      <stop offset="1" stop-color="#475569"/>
    </linearGradient>
  </defs>
  <!-- Steel Spring Headband -->
  <path d="M46 110 C46 54 70 32 100 32 C130 32 154 54 154 110" stroke="url(#tg08Headband)" stroke-width="8" stroke-linecap="round" fill="none"/>
  <!-- Inner Cushion Padding -->
  <path d="M60 85 C66 50 82 42 100 42 C118 42 134 50 140 85" stroke="#1e293b" stroke-width="4" stroke-linecap="round" fill="none"/>
  <!-- Left Ear Cup Pivot Hinge -->
  <rect x="36" y="98" width="16" height="12" rx="4" fill="#334155"/>
  <!-- Left Ear Cushion -->
  <rect x="30" y="108" width="28" height="54" rx="14" fill="#0f172a" stroke="#06b6d4" stroke-width="2.5"/>
  <rect x="36" y="118" width="16" height="34" rx="8" fill="#1e293b"/>
  <!-- Right Ear Cup Pivot Hinge -->
  <rect x="148" y="98" width="16" height="12" rx="4" fill="#334155"/>
  <!-- Right Ear Cushion -->
  <rect x="142" y="108" width="28" height="54" rx="14" fill="#0f172a" stroke="#06b6d4" stroke-width="2.5"/>
  <rect x="148" y="118" width="16" height="34" rx="8" fill="#1e293b"/>
  <!-- Wireless Sound Waves -->
  <path d="M14 135 C10 125 10 145 14 135" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/>
  <path d="M186 135 C190 125 190 145 186 135" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/>
</svg>`
  },
  {
    id: 'tech-gadget-09',
    title: 'Spatial VR Vision Headset',
    tags: 'vr, ar, spatial, headset, virtual reality, metaverse, gaming, vision, glasses',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <defs>
    <linearGradient id="tg09Visor" x1="30" y1="80" x2="170" y2="120" gradientUnits="userSpaceOnUse">
      <stop stop-color="#6366f1"/>
      <stop offset="0.5" stop-color="#a855f7"/>
      <stop offset="1" stop-color="#06b6d4"/>
    </linearGradient>
  </defs>
  <!-- Fabric Head Strap Left & Right -->
  <path d="M22 96 C22 90 32 86 42 86" stroke="#475569" stroke-width="8" stroke-linecap="round"/>
  <path d="M158 86 C168 86 178 90 178 96" stroke="#475569" stroke-width="8" stroke-linecap="round"/>
  <!-- Headset Aluminum Chassis -->
  <rect x="36" y="70" width="128" height="66" rx="26" fill="#0f172a" stroke="#334155" stroke-width="3"/>
  <!-- Front Curved Glass Laminated Visor -->
  <rect x="42" y="76" width="116" height="54" rx="20" fill="url(#tg09Visor)" fill-opacity="0.85" stroke="#ffffff" stroke-width="1.5" stroke-opacity="0.6"/>
  <!-- Spatial Sensor Cameras -->
  <circle cx="56" cy="116" r="4.5" fill="#0f172a" stroke="#38bdf8" stroke-width="1.5"/>
  <circle cx="144" cy="116" r="4.5" fill="#0f172a" stroke="#38bdf8" stroke-width="1.5"/>
  <!-- Top Digital Dial / Button -->
  <rect x="130" y="64" width="16" height="7" rx="3" fill="#64748b"/>
  <!-- Glass Specular Reflection Sheen -->
  <path d="M60 84 C85 80 115 80 140 84" stroke="#ffffff" stroke-width="3" stroke-linecap="round" stroke-opacity="0.7"/>
</svg>`
  },
  {
    id: 'tech-gadget-10',
    title: 'Mechanical RGB Keyboard',
    tags: 'keyboard, rgb, gaming, pc, mechanical, typing, hardware, keys, switches',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <defs>
    <linearGradient id="tg10RGB" x1="30" y1="70" x2="170" y2="130" gradientUnits="userSpaceOnUse">
      <stop stop-color="#ec4899"/>
      <stop offset="0.33" stop-color="#8b5cf6"/>
      <stop offset="0.66" stop-color="#06b6d4"/>
      <stop offset="1" stop-color="#10b981"/>
    </linearGradient>
  </defs>
  <!-- Braided USB Cable -->
  <path d="M100 48 L100 68" stroke="#38bdf8" stroke-width="4" stroke-linecap="round"/>
  <!-- Keyboard Beveled Aluminum Case -->
  <rect x="22" y="66" width="156" height="84" rx="12" fill="#0f172a" stroke="#334155" stroke-width="3"/>
  <!-- Underglow RGB Diffusion Plate -->
  <rect x="28" y="72" width="144" height="72" rx="8" fill="url(#tg10RGB)" fill-opacity="0.3"/>
  <!-- Keycaps Row 1 -->
  <g fill="#1e293b" stroke="#475569" stroke-width="1.5">
    <rect x="32" y="76" width="12" height="12" rx="2.5"/><rect x="47" y="76" width="12" height="12" rx="2.5"/><rect x="62" y="76" width="12" height="12" rx="2.5"/><rect x="77" y="76" width="12" height="12" rx="2.5"/><rect x="92" y="76" width="12" height="12" rx="2.5"/><rect x="107" y="76" width="12" height="12" rx="2.5"/><rect x="122" y="76" width="12" height="12" rx="2.5"/><rect x="137" y="76" width="12" height="12" rx="2.5"/><rect x="152" y="76" width="16" height="12" rx="2.5"/>
    <!-- Keycaps Row 2 -->
    <rect x="32" y="91" width="16" height="12" rx="2.5"/><rect x="51" y="91" width="12" height="12" rx="2.5"/><rect x="66" y="91" width="12" height="12" rx="2.5"/><rect x="81" y="91" width="12" height="12" rx="2.5"/><rect x="96" y="91" width="12" height="12" rx="2.5"/><rect x="111" y="91" width="12" height="12" rx="2.5"/><rect x="126" y="91" width="12" height="12" rx="2.5"/><rect x="141" y="91" width="12" height="12" rx="2.5"/><rect x="156" y="91" width="12" height="12" rx="2.5"/>
    <!-- Keycaps Row 3 & Spacebar -->
    <rect x="32" y="106" width="18" height="12" rx="2.5"/><rect x="53" y="106" width="12" height="12" rx="2.5"/><rect x="68" y="106" width="12" height="12" rx="2.5"/><rect x="83" y="106" width="12" height="12" rx="2.5"/><rect x="98" y="106" width="12" height="12" rx="2.5"/><rect x="113" y="106" width="12" height="12" rx="2.5"/><rect x="128" y="106" width="12" height="12" rx="2.5"/><rect x="143" y="106" width="25" height="12" rx="2.5"/>
    <!-- Spacebar Row -->
    <rect x="32" y="121" width="20" height="14" rx="2.5"/><rect x="55" y="121" width="16" height="14" rx="2.5"/><rect x="74" y="121" width="56" height="14" rx="3" fill="#0284c7" stroke="#38bdf8"/><rect x="133" y="121" width="16" height="14" rx="2.5"/><rect x="152" y="121" width="16" height="14" rx="2.5"/>
  </g>
</svg>`
  },
  {
    id: 'tech-gadget-11',
    title: 'Ergonomic Gaming Mouse',
    tags: 'mouse, gaming, optical, dpi, ergonomic, pointer, hardware, clicks',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <defs>
    <linearGradient id="tg11Mouse" x1="60" y1="30" x2="140" y2="170" gradientUnits="userSpaceOnUse">
      <stop stop-color="#1e1b4b"/>
      <stop offset="0.6" stop-color="#0f172a"/>
      <stop offset="1" stop-color="#0284c7"/>
    </linearGradient>
  </defs>
  <!-- Cord Wire -->
  <path d="M100 22 C100 32 100 36 100 46" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/>
  <!-- Ergonomic Curved Mouse Body -->
  <path d="M100 42 C70 42 56 68 56 110 C56 150 72 172 100 172 C128 172 144 150 144 110 C144 68 130 42 100 42 Z" fill="url(#tg11Mouse)" stroke="#334155" stroke-width="3"/>
  <!-- Center Split Line between Left/Right Click -->
  <line x1="100" y1="42" x2="100" y2="84" stroke="#475569" stroke-width="2"/>
  <!-- Scroll Wheel with Neon Core -->
  <rect x="94" y="56" width="12" height="24" rx="6" fill="#020617" stroke="#38bdf8" stroke-width="2"/>
  <line x1="97" y1="64" x2="103" y2="64" stroke="#38bdf8" stroke-width="2"/>
  <line x1="97" y1="72" x2="103" y2="72" stroke="#38bdf8" stroke-width="2"/>
  <!-- DPI Switch Button -->
  <polygon points="100,88 105,96 95,96" fill="#a855f7"/>
  <!-- Thumb Side Grip Ridges -->
  <path d="M57 98 C59 105 59 115 57 122" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/>
  <!-- Rear RGB Glowing Brand Emblem -->
  <polygon points="100,126 108,138 92,138" fill="none" stroke="#22c55e" stroke-width="2"/>
  <polygon points="100,146 108,134 92,134" fill="none" stroke="#22c55e" stroke-width="2"/>
</svg>`
  },
  {
    id: 'tech-gadget-12',
    title: '4K Camera Drone Quadcopter',
    tags: 'drone, quadcopter, camera, aerial, propeller, 4k, flight, robotics',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <defs>
    <linearGradient id="tg12Drone" x1="60" y1="60" x2="140" y2="140" gradientUnits="userSpaceOnUse">
      <stop stop-color="#334155"/>
      <stop offset="1" stop-color="#0f172a"/>
    </linearGradient>
  </defs>
  <!-- 4 Diagonal Rotor Arms -->
  <line x1="50" y1="50" x2="150" y2="150" stroke="#475569" stroke-width="8" stroke-linecap="round"/>
  <line x1="150" y1="50" x2="50" y2="150" stroke="#475569" stroke-width="8" stroke-linecap="round"/>
  <!-- Propeller Blades Discs -->
  <g stroke="#38bdf8" stroke-width="3" fill="none">
    <ellipse cx="46" cy="46" rx="26" ry="10" transform="rotate(-30 46 46)"/>
    <ellipse cx="154" cy="46" rx="26" ry="10" transform="rotate(30 154 46)"/>
    <ellipse cx="46" cy="154" rx="26" ry="10" transform="rotate(30 46 154)"/>
    <ellipse cx="154" cy="154" rx="26" ry="10" transform="rotate(-30 154 154)"/>
  </g>
  <!-- Motor Caps -->
  <circle cx="46" cy="46" r="6" fill="#f59e0b"/>
  <circle cx="154" cy="46" r="6" fill="#f59e0b"/>
  <circle cx="46" cy="154" r="6" fill="#f59e0b"/>
  <circle cx="154" cy="154" r="6" fill="#f59e0b"/>
  <!-- Central Drone Aerodynamic Fuselage -->
  <rect x="74" y="74" width="52" height="52" rx="16" fill="url(#tg12Drone)" stroke="#06b6d4" stroke-width="3"/>
  <!-- 4K Optical Gimbal Camera -->
  <circle cx="100" cy="100" r="14" fill="#020617" stroke="#38bdf8" stroke-width="2"/>
  <circle cx="100" cy="100" r="8" fill="#1e1b4b"/>
  <circle cx="100" cy="100" r="4" fill="#06b6d4"/>
  <!-- Green Navigation LEDs -->
  <circle cx="82" cy="82" r="2.5" fill="#22c55e"/>
  <circle cx="118" cy="82" r="2.5" fill="#22c55e"/>
</svg>`
  },
  {
    id: 'tech-gadget-13',
    title: 'Advanced Motherboard Circuit',
    tags: 'motherboard, circuit, hardware, pcb, electronics, ram, cpu, computer',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- PCB Circuit Board -->
  <rect x="30" y="30" width="140" height="140" rx="12" fill="#064e3b" stroke="#10b981" stroke-width="3"/>
  <!-- Corner Mounting Holes -->
  <circle cx="42" cy="42" r="4" fill="#022c22" stroke="#f59e0b" stroke-width="1.5"/>
  <circle cx="158" cy="42" r="4" fill="#022c22" stroke="#f59e0b" stroke-width="1.5"/>
  <circle cx="42" cy="158" r="4" fill="#022c22" stroke="#f59e0b" stroke-width="1.5"/>
  <circle cx="158" cy="158" r="4" fill="#022c22" stroke="#f59e0b" stroke-width="1.5"/>
  <!-- CPU Socket -->
  <rect x="56" y="52" width="46" height="46" rx="4" fill="#0f172a" stroke="#94a3b8" stroke-width="2"/>
  <rect x="64" y="60" width="30" height="30" fill="#334155" stroke="#f59e0b" stroke-width="1" stroke-dasharray="3 3"/>
  <!-- RAM DIMM Slots -->
  <g fill="#1e293b" stroke="#047857" stroke-width="1.5">
    <rect x="116" y="48" width="8" height="54" rx="2"/>
    <rect x="128" y="48" width="8" height="54" rx="2"/>
    <rect x="140" y="48" width="8" height="54" rx="2"/>
  </g>
  <!-- PCIe x16 GPU Slot -->
  <rect x="48" y="122" width="104" height="14" rx="3" fill="#1e1b4b" stroke="#6366f1" stroke-width="2"/>
  <line x1="56" y1="129" x2="144" y2="129" stroke="#f59e0b" stroke-width="1.5" stroke-dasharray="3 2"/>
  <!-- Electrolytic Capacitors -->
  <circle cx="50" cy="108" r="5" fill="#1e293b" stroke="#94a3b8" stroke-width="1.5"/>
  <circle cx="64" cy="108" r="5" fill="#1e293b" stroke="#94a3b8" stroke-width="1.5"/>
  <!-- Copper Circuit Traces -->
  <path d="M102 75 L116 75" stroke="#34d399" stroke-width="2" stroke-linecap="round"/>
  <path d="M79 98 L79 122" stroke="#34d399" stroke-width="2" stroke-linecap="round"/>
</svg>`
  },
  {
    id: 'tech-gadget-14',
    title: 'USB-C Thunderbolt Hub',
    tags: 'usbc, thunderbolt, hub, adapter, ports, hdmi, dongle, laptop, accessory',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- Cable to Host Device -->
  <path d="M30 100 L60 100" stroke="#38bdf8" stroke-width="6" stroke-linecap="round"/>
  <rect x="18" y="93" width="14" height="14" rx="3" fill="#94a3b8"/>
  <!-- Aluminum Hub Bar -->
  <rect x="60" y="60" width="112" height="80" rx="14" fill="#1e293b" stroke="#64748b" stroke-width="3"/>
  <!-- HDMI Port -->
  <polygon points="80,74 102,74 98,88 84,88" fill="#0f172a" stroke="#f59e0b" stroke-width="2"/>
  <!-- USB 3.0 Type-A Ports -->
  <rect x="114" y="74" width="22" height="12" rx="2" fill="#0f172a" stroke="#0284c7" stroke-width="2"/>
  <rect x="144" y="74" width="20" height="12" rx="2" fill="#0f172a" stroke="#0284c7" stroke-width="2"/>
  <!-- USB-C Thunderbolt Fast Ports -->
  <rect x="80" y="106" width="20" height="8" rx="4" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/>
  <rect x="108" y="106" width="20" height="8" rx="4" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/>
  <!-- SD Card Reader Slot -->
  <rect x="136" y="106" width="26" height="4" rx="2" fill="#0f172a" stroke="#94a3b8" stroke-width="1.5"/>
  <!-- Power LED Indicator -->
  <circle cx="160" cy="128" r="2.5" fill="#22c55e"/>
</svg>`
  },
  {
    id: 'tech-gadget-15',
    title: 'NVMe Solid State Drive',
    tags: 'ssd, nvme, storage, memory, m2, flash, speed, hardware, drive',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- M.2 PCB Stick -->
  <rect x="36" y="70" width="128" height="60" rx="6" fill="#064e3b" stroke="#10b981" stroke-width="2.5"/>
  <!-- Gold Interface Pins -->
  <g fill="#f59e0b">
    <rect x="36" y="78" width="6" height="6"/><rect x="36" y="88" width="6" height="6"/><rect x="36" y="98" width="6" height="6"/><rect x="36" y="108" width="6" height="6"/><rect x="36" y="118" width="6" height="6"/>
  </g>
  <!-- Aluminum Grooved Heat Sink Plate -->
  <rect x="52" y="76" width="102" height="48" rx="4" fill="#1e293b" stroke="#475569" stroke-width="1.5"/>
  <line x1="62" y1="84" x2="144" y2="84" stroke="#06b6d4" stroke-width="2"/>
  <line x1="62" y1="92" x2="144" y2="92" stroke="#06b6d4" stroke-width="2"/>
  <line x1="62" y1="100" x2="144" y2="100" stroke="#06b6d4" stroke-width="2"/>
  <line x1="62" y1="108" x2="144" y2="108" stroke="#06b6d4" stroke-width="2"/>
  <line x1="62" y1="116" x2="144" y2="116" stroke="#06b6d4" stroke-width="2"/>
  <!-- Mounting Half-Circle Notch -->
  <path d="M164 94 A6 6 0 0 0 164 106" stroke="#f59e0b" stroke-width="3" fill="#064e3b"/>
</svg>`
  },
  {
    id: 'tech-gadget-16',
    title: 'Satellite Dish Transceiver',
    tags: 'satellite, dish, antenna, signal, communication, space, broadcast, telecom',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- Parabolic Dish -->
  <path d="M46 60 Q100 130 154 60 C138 120 62 120 46 60 Z" fill="#1e293b" stroke="#38bdf8" stroke-width="3"/>
  <!-- Central Signal Feed Arm -->
  <line x1="100" y1="95" x2="100" y2="40" stroke="#64748b" stroke-width="3"/>
  <circle cx="100" cy="38" r="6" fill="#f43f5e" stroke="#ffffff" stroke-width="1.5"/>
  <!-- Support Strut Base -->
  <polygon points="94,116 106,116 112,150 88,150" fill="#334155"/>
  <!-- Tripod Legs Ground Mount -->
  <line x1="60" y1="174" x2="88" y2="150" stroke="#475569" stroke-width="4" stroke-linecap="round"/>
  <line x1="140" y1="174" x2="112" y2="150" stroke="#475569" stroke-width="4" stroke-linecap="round"/>
  <line x1="100" y1="150" x2="100" y2="178" stroke="#475569" stroke-width="4" stroke-linecap="round"/>
  <!-- Signal Transmission Radio Waves -->
  <path d="M80 26 C92 18 108 18 120 26" stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round" fill="none"/>
  <path d="M70 16 C90 6 110 6 130 16" stroke="#38bdf8" stroke-width="2.5" stroke-linecap="round" fill="none"/>
</svg>`
  },
  {
    id: 'tech-gadget-17',
    title: 'Wi-Fi 7 Mesh Router',
    tags: 'wifi, router, internet, network, wireless, mesh, broadband, gigabit',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- 4 High-Gain Antennas -->
  <line x1="60" y1="90" x2="48" y2="35" stroke="#475569" stroke-width="4" stroke-linecap="round"/>
  <line x1="84" y1="90" x2="80" y2="28" stroke="#475569" stroke-width="4" stroke-linecap="round"/>
  <line x1="116" y1="90" x2="120" y2="28" stroke="#475569" stroke-width="4" stroke-linecap="round"/>
  <line x1="140" y1="90" x2="152" y2="35" stroke="#475569" stroke-width="4" stroke-linecap="round"/>
  <!-- Router Stealth Chassis Body -->
  <polygon points="40,145 60,90 140,90 160,145 140,165 60,165" fill="#0f172a" stroke="#38bdf8" stroke-width="3" stroke-linejoin="round"/>
  <!-- Status LEDs Center Array -->
  <line x1="75" y1="125" x2="125" y2="125" stroke="#0284c7" stroke-width="3" stroke-linecap="round"/>
  <circle cx="85" cy="142" r="3" fill="#22c55e"/>
  <circle cx="100" cy="142" r="3" fill="#38bdf8"/>
  <circle cx="115" cy="142" r="3" fill="#22c55e"/>
</svg>`
  },
  {
    id: 'tech-gadget-18',
    title: '4K Streaming Studio Webcam',
    tags: 'webcam, camera, stream, video, youtube, zoom, call, meeting, hardware',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- Monitor Mount Clip Base -->
  <path d="M85 140 L85 170 L125 170" stroke="#475569" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
  <!-- Webcam Oval Body -->
  <rect x="36" y="60" width="128" height="68" rx="34" fill="#0f172a" stroke="#334155" stroke-width="3"/>
  <!-- Stereo Microphone Grilles -->
  <g fill="#475569">
    <circle cx="56" cy="90" r="2"/><circle cx="56" cy="98" r="2"/><circle cx="56" cy="106" r="2"/>
    <circle cx="144" cy="90" r="2"/><circle cx="144" cy="98" r="2"/><circle cx="144" cy="106" r="2"/>
  </g>
  <!-- Optical Camera Glass Lens -->
  <circle cx="100" cy="94" r="26" fill="#1e1b4b" stroke="#06b6d4" stroke-width="3"/>
  <circle cx="100" cy="94" r="16" fill="#020617" stroke="#38bdf8" stroke-width="1.5"/>
  <circle cx="95" cy="88" r="5" fill="#ffffff" fill-opacity="0.6"/>
  <!-- On-Air Privacy LED Indicator -->
  <circle cx="100" cy="74" r="2.5" fill="#ef4444"/>
</svg>`
  },
  {
    id: 'tech-gadget-19',
    title: 'Studio Podcast Microphone',
    tags: 'microphone, mic, audio, podcast, voice, sound, studio, recording, stream',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- Metallic Capsule Mesh Head -->
  <rect x="74" y="30" width="52" height="64" rx="26" fill="#1e293b" stroke="#38bdf8" stroke-width="3"/>
  <!-- Mesh Grid Lines -->
  <line x1="84" y1="36" x2="84" y2="88" stroke="#475569" stroke-width="1.5"/>
  <line x1="100" y1="32" x2="100" y2="92" stroke="#475569" stroke-width="1.5"/>
  <line x1="116" y1="36" x2="116" y2="88" stroke="#475569" stroke-width="1.5"/>
  <line x1="76" y1="58" x2="124" y2="58" stroke="#475569" stroke-width="1.5"/>
  <!-- U-Shaped Shock Mount Cradle -->
  <path d="M60 80 C60 126 140 126 140 80" stroke="#64748b" stroke-width="4" stroke-linecap="round" fill="none"/>
  <!-- Lower Mic Shaft -->
  <rect x="88" y="94" width="24" height="26" fill="#0f172a" stroke="#334155" stroke-width="2"/>
  <circle cx="100" cy="106" r="3" fill="#22c55e"/> <!-- Mute Status LED -->
  <!-- Stand Stem & Weighted Round Base -->
  <line x1="100" y1="124" x2="100" y2="164" stroke="#475569" stroke-width="6" stroke-linecap="round"/>
  <ellipse cx="100" cy="168" rx="42" ry="12" fill="#0f172a" stroke="#64748b" stroke-width="3"/>
</svg>`
  },
  {
    id: 'tech-gadget-20',
    title: 'Digital Stylus & Drawing Tablet',
    tags: 'tablet, stylus, pen, drawing, art, design, graphics, wacom, sketch',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- Drawing Tablet Board -->
  <rect x="24" y="44" width="134" height="112" rx="12" fill="#0f172a" stroke="#334155" stroke-width="3"/>
  <!-- Active Drawing Surface Area -->
  <rect x="52" y="54" width="96" height="92" rx="6" fill="#1e293b" stroke="#38bdf8" stroke-width="1.5"/>
  <!-- Express Shortcut Keys Column -->
  <circle cx="38" cy="66" r="4.5" fill="#475569"/>
  <circle cx="38" cy="84" r="4.5" fill="#475569"/>
  <circle cx="38" cy="102" r="4.5" fill="#475569"/>
  <circle cx="38" cy="120" r="4.5" fill="#475569"/>
  <!-- Diagonal Stylus Pen Hovering -->
  <g transform="rotate(35 150 90)">
    <polygon points="144,30 156,30 153,130 147,130" fill="#38bdf8" stroke="#0284c7" stroke-width="2"/>
    <polygon points="147,130 153,130 150,142" fill="#ffffff"/> <!-- Tip -->
    <rect x="146" y="70" width="8" height="16" rx="2" fill="#0f172a"/> <!-- Rocker Button -->
  </g>
</svg>`
  },
  {
    id: 'tech-gadget-21',
    title: 'Data Center Server Rack',
    tags: 'server, rack, datacenter, blade, cloud, hosting, infrastructure, network',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- Server Cabinet Tower Frame -->
  <rect x="50" y="24" width="100" height="152" rx="8" fill="#090d16" stroke="#475569" stroke-width="3.5"/>
  <!-- Unit 1 -->
  <rect x="58" y="34" width="84" height="24" rx="4" fill="#1e293b" stroke="#334155" stroke-width="1.5"/>
  <circle cx="68" cy="46" r="3" fill="#22c55e"/><circle cx="76" cy="46" r="3" fill="#38bdf8"/>
  <line x1="88" y1="46" x2="134" y2="46" stroke="#64748b" stroke-width="2" stroke-linecap="round"/>
  <!-- Unit 2 -->
  <rect x="58" y="66" width="84" height="24" rx="4" fill="#1e293b" stroke="#334155" stroke-width="1.5"/>
  <circle cx="68" cy="78" r="3" fill="#22c55e"/><circle cx="76" cy="78" r="3" fill="#f59e0b"/>
  <line x1="88" y1="78" x2="134" y2="78" stroke="#64748b" stroke-width="2" stroke-linecap="round"/>
  <!-- Unit 3 -->
  <rect x="58" y="98" width="84" height="24" rx="4" fill="#1e293b" stroke="#334155" stroke-width="1.5"/>
  <circle cx="68" cy="110" r="3" fill="#38bdf8"/><circle cx="76" cy="110" r="3" fill="#22c55e"/>
  <line x1="88" y1="110" x2="134" y2="110" stroke="#64748b" stroke-width="2" stroke-linecap="round"/>
  <!-- Unit 4 (Bottom Storage/UPS) -->
  <rect x="58" y="130" width="84" height="36" rx="4" fill="#1e1b4b" stroke="#6366f1" stroke-width="1.5"/>
  <line x1="68" y1="148" x2="134" y2="148" stroke="#a855f7" stroke-width="2" stroke-linecap="round"/>
</svg>`
  },
  {
    id: 'tech-gadget-22',
    title: 'Smart IoT Home Thermostat',
    tags: 'thermostat, smart home, iot, temperature, climate, round, digital, eco',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- Outer Stainless Rotary Bezel -->
  <circle cx="100" cy="100" r="68" fill="#1e293b" stroke="#64748b" stroke-width="4"/>
  <!-- Inner Dark OLED Face -->
  <circle cx="100" cy="100" r="56" fill="#020617"/>
  <!-- Temperature Color Arc -->
  <path d="M60 125 A50 50 0 1 1 140 125" stroke="#f97316" stroke-width="6" stroke-linecap="round" fill="none"/>
  <!-- Target Temperature Digits -->
  <text x="75" y="108" fill="#ffffff" font-family="sans-serif" font-size="34" font-weight="900">72°</text>
  <!-- Eco Leaf Indicator -->
  <path d="M100 126 C100 120 106 116 112 116 C112 122 106 126 100 126 Z" fill="#22c55e"/>
  <text x="78" y="142" fill="#94a3b8" font-family="sans-serif" font-size="10" font-weight="700">HEATING TO 72°</text>
</svg>`
  },
  {
    id: 'tech-gadget-23',
    title: 'EV Fast Charging Station',
    tags: 'ev, electric vehicle, charger, tesla, battery, power, energy, car, station',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- Station Pedestal Column -->
  <rect x="44" y="32" width="68" height="142" rx="12" fill="#0f172a" stroke="#22c55e" stroke-width="3"/>
  <!-- Station Touch Screen -->
  <rect x="54" y="46" width="48" height="36" rx="4" fill="#020617" stroke="#38bdf8" stroke-width="1.5"/>
  <polygon points="78,54 70,66 78,66 76,74 86,62 78,62" fill="#22c55e"/>
  <!-- RFID Tap Pad -->
  <rect x="62" y="94" width="32" height="16" rx="3" fill="#1e293b" stroke="#64748b" stroke-width="1"/>
  <!-- Heavy Charging Cable -->
  <path d="M104 120 C130 120 156 140 156 110 L156 70" stroke="#22c55e" stroke-width="6" stroke-linecap="round" fill="none"/>
  <!-- Charging Plug Nozzle Handle -->
  <rect x="146" y="50" width="20" height="26" rx="4" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
  <rect x="150" y="40" width="12" height="10" fill="#94a3b8"/>
</svg>`
  },
  {
    id: 'tech-gadget-24',
    title: 'Augmented Reality Smart Glasses',
    tags: 'ar, augmented reality, glasses, smart, wearable, hud, display, lens, tech',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- Eyewear Frames Top Bridge -->
  <path d="M30 84 Q100 70 170 84" stroke="#475569" stroke-width="5" stroke-linecap="round"/>
  <line x1="94" y1="78" x2="106" y2="78" stroke="#38bdf8" stroke-width="3"/>
  <!-- Left Lenses Rim -->
  <rect x="36" y="80" width="56" height="42" rx="16" fill="#0f172a" stroke="#38bdf8" stroke-width="2.5"/>
  <!-- Right Lenses Rim with Active AR Hologram HUD -->
  <rect x="108" y="80" width="56" height="42" rx="16" fill="#0f172a" stroke="#38bdf8" stroke-width="2.5"/>
  <circle cx="136" cy="101" r="12" stroke="#22c55e" stroke-width="1.5" stroke-dasharray="3 2" fill="none"/>
  <line x1="130" y1="101" x2="142" y2="101" stroke="#22c55e" stroke-width="1.5"/>
  <line x1="136" y1="95" x2="136" y2="107" stroke="#22c55e" stroke-width="1.5"/>
  <!-- Temple Frame Camera Module -->
  <circle cx="34" cy="84" r="3.5" fill="#f43f5e"/>
</svg>`
  },
  {
    id: 'tech-gadget-25',
    title: '360 Smart Pan-Tilt Security Camera',
    tags: 'cctv, camera, security, surveillance, smart home, dome, video, sensor',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- Ceiling / Wall Base Mount -->
  <rect x="65" y="30" width="70" height="14" rx="4" fill="#334155" stroke="#64748b" stroke-width="2"/>
  <!-- Rotating Arm Yoke -->
  <path d="M72 44 L72 90 C72 135 128 135 128 90 L128 44" stroke="#475569" stroke-width="6" stroke-linecap="round" fill="none"/>
  <!-- Spherical Camera Eyeball -->
  <circle cx="100" cy="90" r="38" fill="#0f172a" stroke="#0284c7" stroke-width="3"/>
  <!-- Lens Module Ring -->
  <circle cx="100" cy="90" r="22" fill="#020617" stroke="#38bdf8" stroke-width="2"/>
  <circle cx="100" cy="90" r="12" fill="#1e1b4b"/>
  <circle cx="97" cy="86" r="3.5" fill="#ffffff" fill-opacity="0.8"/>
  <!-- Infrared Night Vision Dots -->
  <circle cx="100" cy="74" r="2" fill="#ef4444"/>
  <circle cx="100" cy="106" r="2" fill="#ef4444"/>
</svg>`
  },
  {
    id: 'tech-gadget-26',
    title: 'Rugged Action Camera 4K',
    tags: 'action cam, gopro, sports, 4k, waterproof, rugged, camera, outdoor, video',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- Rugged Rubberized Body -->
  <rect x="36" y="56" width="128" height="92" rx="16" fill="#1e293b" stroke="#f59e0b" stroke-width="3.5"/>
  <!-- Top Shutter Button -->
  <rect x="52" y="46" width="22" height="10" rx="3" fill="#ef4444"/>
  <!-- Front Color Preview Screen -->
  <rect x="48" y="74" width="36" height="36" rx="6" fill="#0284c7" fill-opacity="0.2" stroke="#38bdf8" stroke-width="1.5"/>
  <!-- Large Wide-Angle Lens Bezel -->
  <circle cx="124" cy="102" r="30" fill="#0f172a" stroke="#64748b" stroke-width="4"/>
  <circle cx="124" cy="102" r="20" fill="#020617" stroke="#38bdf8" stroke-width="2"/>
  <circle cx="124" cy="102" r="10" fill="#1e1b4b"/>
  <circle cx="120" cy="98" r="3" fill="#ffffff"/>
  <!-- 4K Resolution Logo -->
  <text x="50" y="132" fill="#f59e0b" font-family="sans-serif" font-size="12" font-weight="900">4K 120</text>
</svg>`
  },
  {
    id: 'tech-gadget-27',
    title: 'Solar Micro-Inverter Unit',
    tags: 'solar, inverter, clean energy, green, power, renewable, electricity, grid',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- Inverter Heavy Cast Metal Box -->
  <rect x="42" y="48" width="116" height="104" rx="10" fill="#0f172a" stroke="#22c55e" stroke-width="3"/>
  <!-- Heat-Dissipation Vertical Cooling Fins -->
  <line x1="56" y1="62" x2="56" y2="108" stroke="#334155" stroke-width="3"/>
  <line x1="68" y1="62" x2="68" y2="108" stroke="#334155" stroke-width="3"/>
  <line x1="80" y1="62" x2="80" y2="108" stroke="#334155" stroke-width="3"/>
  <line x1="92" y1="62" x2="92" y2="108" stroke="#334155" stroke-width="3"/>
  <line x1="104" y1="62" x2="104" y2="108" stroke="#334155" stroke-width="3"/>
  <line x1="116" y1="62" x2="116" y2="108" stroke="#334155" stroke-width="3"/>
  <!-- Sun Solar Power Badge -->
  <circle cx="136" cy="74" r="10" fill="#f59e0b"/>
  <!-- Digital Output Display -->
  <rect x="52" y="120" width="96" height="20" rx="4" fill="#020617" stroke="#22c55e" stroke-width="1.5"/>
  <text x="60" y="135" fill="#22c55e" font-family="monospace" font-size="12" font-weight="700">3.8 kW GRID-ON</text>
</svg>`
  },
  {
    id: 'tech-gadget-28',
    title: 'Fiber Optic Light-Pulse Cable',
    tags: 'fiber optic, cable, speed, gigabit, internet, broadband, pulse, light, data',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- Outer Armored Jacket Tube -->
  <rect x="24" y="80" width="70" height="40" rx="8" fill="#1e293b" stroke="#64748b" stroke-width="3"/>
  <!-- Stripped Secondary Buffer -->
  <rect x="94" y="86" width="30" height="28" rx="4" fill="#f59e0b"/>
  <!-- Glowing Glass Fiber Strands with Emitted Photons -->
  <line x1="124" y1="92" x2="176" y2="70" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/>
  <circle cx="178" cy="69" r="5" fill="#38bdf8"/>
  <line x1="124" y1="100" x2="184" y2="100" stroke="#a855f7" stroke-width="3" stroke-linecap="round"/>
  <circle cx="186" cy="100" r="5" fill="#a855f7"/>
  <line x1="124" y1="108" x2="176" y2="130" stroke="#22c55e" stroke-width="3" stroke-linecap="round"/>
  <circle cx="178" cy="131" r="5" fill="#22c55e"/>
</svg>`
  },
  {
    id: 'tech-gadget-29',
    title: 'Smart Voice Assistant Speaker',
    tags: 'speaker, smart speaker, alexa, google home, voice, audio, sound, iot',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- Cylindrical Acoustic Fabric Speaker -->
  <rect x="62" y="44" width="76" height="116" rx="38" fill="#1e293b" stroke="#334155" stroke-width="3"/>
  <!-- Top Illuminated Glowing Light Ring -->
  <ellipse cx="100" cy="52" rx="30" ry="10" fill="#0f172a" stroke="#06b6d4" stroke-width="3.5"/>
  <ellipse cx="100" cy="52" rx="18" ry="6" fill="#38bdf8"/>
  <!-- Acoustic Mesh Cross Weave Lines -->
  <line x1="72" y1="80" x2="128" y2="80" stroke="#475569" stroke-width="1.5" stroke-dasharray="3 3"/>
  <line x1="72" y1="100" x2="128" y2="100" stroke="#475569" stroke-width="1.5" stroke-dasharray="3 3"/>
  <line x1="72" y1="120" x2="128" y2="120" stroke="#475569" stroke-width="1.5" stroke-dasharray="3 3"/>
  <line x1="72" y1="140" x2="128" y2="140" stroke="#475569" stroke-width="1.5" stroke-dasharray="3 3"/>
</svg>`
  },
  {
    id: 'tech-gadget-30',
    title: 'Pro Wireless Gamepad Controller',
    tags: 'gamepad, controller, joystick, gaming, console, xbox, playstation, esports',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- Gamepad Ergonomic Body -->
  <path d="M50 75 C60 55 140 55 150 75 C162 100 174 150 148 162 C132 170 120 135 100 135 C80 135 68 170 52 162 C26 150 38 100 50 75 Z" fill="#0f172a" stroke="#38bdf8" stroke-width="3" stroke-linejoin="round"/>
  <!-- Directional D-Pad Cross -->
  <polygon points="62,94 68,94 68,88 74,88 74,94 80,94 80,100 74,100 74,106 68,106 68,100 62,100" fill="#475569" stroke="#94a3b8" stroke-width="1.5"/>
  <!-- Action Buttons (A, B, X, Y) -->
  <circle cx="130" cy="90" r="4" fill="#38bdf8"/>
  <circle cx="140" cy="100" r="4" fill="#f43f5e"/>
  <circle cx="120" cy="100" r="4" fill="#22c55e"/>
  <circle cx="130" cy="110" r="4" fill="#f59e0b"/>
  <!-- Dual Analog Thumbsticks -->
  <circle cx="82" cy="116" r="10" fill="#1e293b" stroke="#64748b" stroke-width="2"/>
  <circle cx="118" cy="116" r="10" fill="#1e293b" stroke="#64748b" stroke-width="2"/>
  <!-- Center Nexus / Guide Button -->
  <circle cx="100" cy="80" r="6" fill="#06b6d4" stroke="#ffffff" stroke-width="1.5"/>
</svg>`
  },
  {
    id: 'tech-gadget-31',
    title: 'Biometric Iris Eye Scanner',
    tags: 'biometric, iris, eye, retinal, scanner, security, futuristic, hud, auth',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- Circular Target HUD Reticle -->
  <circle cx="100" cy="100" r="64" stroke="#06b6d4" stroke-width="2" stroke-dasharray="8 6"/>
  <!-- Human Eye Almond Contour -->
  <path d="M46 100 Q100 56 154 100 Q100 144 46 100 Z" fill="#0f172a" stroke="#38bdf8" stroke-width="3"/>
  <!-- Iris Circle with Radiating Pattern -->
  <circle cx="100" cy="100" r="26" fill="#1e1b4b" stroke="#a855f7" stroke-width="2.5"/>
  <!-- Dark Pupil Core -->
  <circle cx="100" cy="100" r="12" fill="#020617"/>
  <circle cx="96" cy="96" r="3" fill="#ffffff"/>
  <!-- Crosshair Target Brackets -->
  <path d="M72 80 L62 80 L62 90" stroke="#22c55e" stroke-width="3"/>
  <path d="M128 80 L138 80 L138 90" stroke="#22c55e" stroke-width="3"/>
  <path d="M72 120 L62 120 L62 110" stroke="#22c55e" stroke-width="3"/>
  <path d="M128 120 L138 120 L138 110" stroke="#22c55e" stroke-width="3"/>
</svg>`
  },
  {
    id: 'tech-gadget-32',
    title: 'Code IDE Window Terminal',
    tags: 'code, ide, developer, terminal, software, programming, bash, script, html',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- Code Editor Window Frame -->
  <rect x="28" y="40" width="144" height="120" rx="12" fill="#0f172a" stroke="#334155" stroke-width="3"/>
  <!-- Title Bar -->
  <rect x="28" y="40" width="144" height="24" rx="12" fill="#1e293b"/>
  <!-- Window Traffic Lights -->
  <circle cx="44" cy="52" r="4" fill="#ef4444"/>
  <circle cx="56" cy="52" r="4" fill="#f59e0b"/>
  <circle cx="68" cy="52" r="4" fill="#22c55e"/>
  <!-- Code Lines -->
  <text x="40" y="86" fill="#a855f7" font-family="monospace" font-size="13" font-weight="700">const</text>
  <text x="82" y="86" fill="#38bdf8" font-family="monospace" font-size="13" font-weight="700">app</text>
  <text x="110" y="86" fill="#ffffff" font-family="monospace" font-size="13">=</text>
  <text x="124" y="86" fill="#22c55e" font-family="monospace" font-size="13">new()</text>
  <text x="40" y="108" fill="#38bdf8" font-family="monospace" font-size="13">await</text>
  <text x="86" y="108" fill="#f59e0b" font-family="monospace" font-size="13">render()</text>
  <text x="40" y="130" fill="#64748b" font-family="monospace" font-size="13">// 100% vectors</text>
  <!-- Blinking Cursor -->
  <rect x="150" y="96" width="3" height="14" fill="#38bdf8"/>
</svg>`
  },
  {
    id: 'tech-gadget-33',
    title: 'Distributed Database Cluster',
    tags: 'database, cluster, sql, storage, distributed, replica, backend, data',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- Tier 1 Top Cylinder -->
  <ellipse cx="100" cy="50" rx="52" ry="16" fill="#1e1b4b" stroke="#a855f7" stroke-width="3"/>
  <path d="M48 50 L48 80 C48 90 152 90 152 80 L152 50" fill="#0f172a" stroke="#a855f7" stroke-width="3"/>
  <ellipse cx="100" cy="80" rx="52" ry="16" fill="none" stroke="#a855f7" stroke-width="3"/>
  <!-- Tier 2 Middle Cylinder -->
  <path d="M48 80 L48 110 C48 120 152 120 152 110 L152 80" fill="#0f172a" stroke="#38bdf8" stroke-width="3"/>
  <ellipse cx="100" cy="110" rx="52" ry="16" fill="none" stroke="#38bdf8" stroke-width="3"/>
  <!-- Tier 3 Bottom Cylinder -->
  <path d="M48 110 L48 140 C48 150 152 150 152 140 L152 110" fill="#0f172a" stroke="#06b6d4" stroke-width="3"/>
  <ellipse cx="100" cy="140" rx="52" ry="16" fill="none" stroke="#06b6d4" stroke-width="3"/>
  <!-- Status Lights -->
  <circle cx="68" cy="70" r="3" fill="#22c55e"/>
  <circle cx="68" cy="100" r="3" fill="#22c55e"/>
  <circle cx="68" cy="130" r="3" fill="#22c55e"/>
</svg>`
  },
  {
    id: 'tech-gadget-34',
    title: 'Network Hardware Firewall',
    tags: 'firewall, network, security, cyber, gate, protection, packet, server',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- 1U Firewall Rack Enclosure -->
  <rect x="30" y="80" width="140" height="48" rx="8" fill="#0f172a" stroke="#ef4444" stroke-width="3"/>
  <!-- Brick Pattern on Faceplate -->
  <rect x="40" y="90" width="20" height="10" rx="2" fill="#ef4444" fill-opacity="0.2" stroke="#ef4444" stroke-width="1"/>
  <rect x="64" y="90" width="20" height="10" rx="2" fill="#ef4444" fill-opacity="0.2" stroke="#ef4444" stroke-width="1"/>
  <rect x="52" y="104" width="20" height="10" rx="2" fill="#ef4444" fill-opacity="0.2" stroke="#ef4444" stroke-width="1"/>
  <!-- Flame Firewall Symbol Shield -->
  <circle cx="106" cy="104" r="14" fill="#1e1b4b" stroke="#f59e0b" stroke-width="2"/>
  <path d="M106 94 C100 102 102 108 106 112 C110 108 112 102 106 94 Z" fill="#ef4444"/>
  <!-- RJ45 Gigabit Ethernet Ports -->
  <rect x="132" y="94" width="12" height="10" fill="#1e293b" stroke="#22c55e" stroke-width="1.5"/>
  <rect x="148" y="94" width="12" height="10" fill="#1e293b" stroke="#22c55e" stroke-width="1.5"/>
</svg>`
  },
  {
    id: 'tech-gadget-35',
    title: 'Microcontroller Breadboard Unit',
    tags: 'microcontroller, arduino, esp32, circuit, breadboard, diy, electronics, chip',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- Board PCB -->
  <rect x="42" y="36" width="116" height="128" rx="10" fill="#1e3a8a" stroke="#3b82f6" stroke-width="3"/>
  <!-- Header Pins Rows (Left & Right) -->
  <g fill="#f59e0b">
    <circle cx="50" cy="50" r="2.5"/><circle cx="50" cy="62" r="2.5"/><circle cx="50" cy="74" r="2.5"/><circle cx="50" cy="86" r="2.5"/><circle cx="50" cy="98" r="2.5"/><circle cx="50" cy="110" r="2.5"/><circle cx="50" cy="122" r="2.5"/><circle cx="50" cy="134" r="2.5"/><circle cx="50" cy="146" r="2.5"/>
    <circle cx="150" cy="50" r="2.5"/><circle cx="150" cy="62" r="2.5"/><circle cx="150" cy="74" r="2.5"/><circle cx="150" cy="86" r="2.5"/><circle cx="150" cy="98" r="2.5"/><circle cx="150" cy="110" r="2.5"/><circle cx="150" cy="122" r="2.5"/><circle cx="150" cy="134" r="2.5"/><circle cx="150" cy="146" r="2.5"/>
  </g>
  <!-- Micro USB Port at Top -->
  <rect x="86" y="32" width="28" height="12" rx="3" fill="#94a3b8"/>
  <!-- Central SoC Processor -->
  <rect x="76" y="80" width="48" height="48" rx="6" fill="#0f172a" stroke="#94a3b8" stroke-width="2"/>
  <circle cx="84" cy="88" r="2" fill="#f59e0b"/>
  <!-- Reset Button -->
  <circle cx="70" cy="56" r="5" fill="#ef4444"/>
  <!-- Power LED -->
  <circle cx="130" cy="56" r="3" fill="#22c55e"/>
</svg>`
  },
  {
    id: 'tech-gadget-36',
    title: 'Precision 3D Printer Extruder',
    tags: '3d printer, extruder, hotend, filament, nozzle, manufacturing, maker, cnc',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- Stepper Motor Cube -->
  <rect x="70" y="30" width="60" height="48" rx="6" fill="#1e293b" stroke="#64748b" stroke-width="3"/>
  <!-- Heat Sink Fin Block -->
  <rect x="76" y="78" width="48" height="42" rx="4" fill="#0284c7" stroke="#38bdf8" stroke-width="2"/>
  <line x1="82" y1="88" x2="118" y2="88" stroke="#ffffff" stroke-width="2"/>
  <line x1="82" y1="98" x2="118" y2="98" stroke="#ffffff" stroke-width="2"/>
  <line x1="82" y1="108" x2="118" y2="108" stroke="#ffffff" stroke-width="2"/>
  <!-- Aluminum Heater Block -->
  <rect x="84" y="120" width="32" height="20" rx="3" fill="#dc2626" stroke="#f87171" stroke-width="1.5"/>
  <!-- Brass Pointed Nozzle -->
  <polygon points="94,140 106,140 100,154" fill="#f59e0b"/>
  <!-- Extruded Molten Filament Thread -->
  <line x1="100" y1="154" x2="100" y2="174" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/>
</svg>`
  },
  {
    id: 'tech-gadget-37',
    title: 'Laser Barcode & QR Scanner',
    tags: 'barcode, qr, scanner, pos, retail, laser, checkout, inventory, warehouse',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- Scanner Gun Head -->
  <path d="M46 56 C46 44 60 40 96 40 C132 40 146 54 146 76 L118 90 L62 90 Z" fill="#0f172a" stroke="#38bdf8" stroke-width="3"/>
  <!-- Scanner Beveled Handle -->
  <path d="M72 88 L88 160 C90 166 98 170 106 168 L118 164 C124 162 126 156 124 150 L110 88" fill="#1e293b" stroke="#475569" stroke-width="3"/>
  <!-- Trigger Button -->
  <rect x="76" y="96" width="10" height="16" rx="3" fill="#ef4444"/>
  <!-- Red Laser Scan Window -->
  <polygon points="46,56 46,72 50,72 50,56" fill="#ef4444"/>
  <line x1="16" y1="64" x2="48" y2="64" stroke="#ef4444" stroke-width="3" stroke-linecap="round" stroke-dasharray="4 2"/>
</svg>`
  },
  {
    id: 'tech-gadget-38',
    title: 'Magnetic Qi Wireless Charger',
    tags: 'wireless, charger, magsafe, qi, charging pad, battery, power, smartphone',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- Circular Charging Pad -->
  <circle cx="100" cy="100" r="64" fill="#0f172a" stroke="#38bdf8" stroke-width="3.5"/>
  <!-- Magnetic Alignment Ring -->
  <circle cx="100" cy="100" r="48" stroke="#64748b" stroke-width="4" stroke-dasharray="12 6" fill="none"/>
  <!-- Lightning Bolt Energy Symbol -->
  <polygon points="104,72 90,98 102,98 96,128 114,94 100,94" fill="#22c55e" stroke="#4ade80" stroke-width="1.5"/>
  <!-- USB-C Braided Cable Outflow -->
  <path d="M100 164 L100 188" stroke="#475569" stroke-width="6" stroke-linecap="round"/>
</svg>`
  },
  {
    id: 'tech-gadget-39',
    title: 'Laser Projection Keyboard',
    tags: 'laser, projection, holographic, keyboard, beam, sci-fi, future, typing',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- Compact Projector Tower Box -->
  <rect x="80" y="32" width="40" height="60" rx="8" fill="#0f172a" stroke="#38bdf8" stroke-width="3"/>
  <!-- Red Laser Projection Emitter Window -->
  <rect x="90" y="44" width="20" height="12" rx="3" fill="#ef4444" stroke="#f87171" stroke-width="1.5"/>
  <!-- Optical Sensor Lens -->
  <circle cx="100" cy="74" r="5" fill="#06b6d4"/>
  <!-- Projected Laser Light Fan -->
  <polygon points="100,56 36,150 164,150" fill="#ef4444" fill-opacity="0.12"/>
  <!-- Projected Glowing Red Key Matrix -->
  <g stroke="#ef4444" stroke-width="1.5" stroke-dasharray="4 3" fill="none">
    <line x1="44" y1="120" x2="156" y2="120"/>
    <line x1="38" y1="135" x2="162" y2="135"/>
    <line x1="32" y1="150" x2="168" y2="150"/>
  </g>
</svg>`
  },
  {
    id: 'tech-gadget-40',
    title: 'Smart Health Titanium Ring',
    tags: 'ring, smart ring, health, sleep, tracking, biometric, titanium, wearable',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <defs>
    <linearGradient id="tg40Ring" x1="40" y1="40" x2="160" y2="160" gradientUnits="userSpaceOnUse">
      <stop stop-color="#94a3b8"/>
      <stop offset="0.5" stop-color="#cbd5e1"/>
      <stop offset="1" stop-color="#475569"/>
    </linearGradient>
  </defs>
  <!-- Outer Titanium Metal Ring -->
  <ellipse cx="100" cy="100" rx="60" ry="46" fill="url(#tg40Ring)" stroke="#f1f5f9" stroke-width="3"/>
  <!-- Inner Finger Hole -->
  <ellipse cx="100" cy="100" rx="42" ry="32" fill="#020617" stroke="#38bdf8" stroke-width="2"/>
  <!-- Embedded Infrared Sensor Nodes -->
  <circle cx="82" cy="120" r="3.5" fill="#22c55e"/>
  <circle cx="100" cy="124" r="3.5" fill="#ef4444"/>
  <circle cx="118" cy="120" r="3.5" fill="#22c55e"/>
</svg>`
  },
  {
    id: 'tech-gadget-41',
    title: 'Digital E-Paper Tablet Reader',
    tags: 'ereader, kindle, epaper, books, read, tablet, display, paper, notes',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- Slim Beveled Slate Frame -->
  <rect x="42" y="32" width="116" height="142" rx="14" fill="#1e293b" stroke="#475569" stroke-width="3"/>
  <!-- Glare-Free E-Ink Paper Surface -->
  <rect x="52" y="42" width="96" height="122" rx="6" fill="#e2e8f0"/>
  <!-- Book Typography Layout -->
  <line x1="62" y1="58" x2="120" y2="58" stroke="#0f172a" stroke-width="3" stroke-linecap="round"/>
  <line x1="62" y1="72" x2="138" y2="72" stroke="#475569" stroke-width="2" stroke-linecap="round"/>
  <line x1="62" y1="84" x2="138" y2="84" stroke="#475569" stroke-width="2" stroke-linecap="round"/>
  <line x1="62" y1="96" x2="138" y2="96" stroke="#475569" stroke-width="2" stroke-linecap="round"/>
  <line x1="62" y1="108" x2="138" y2="108" stroke="#475569" stroke-width="2" stroke-linecap="round"/>
  <line x1="62" y1="120" x2="110" y2="120" stroke="#475569" stroke-width="2" stroke-linecap="round"/>
  <!-- Page Number -->
  <text x="96" y="152" fill="#64748b" font-family="sans-serif" font-size="10" font-weight="700">84</text>
</svg>`
  },
  {
    id: 'tech-gadget-42',
    title: 'Bi-Color Studio Ring Light',
    tags: 'ring light, studio, youtube, lighting, streaming, selfie, tripod, vlogger',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- Outer Ring Halo -->
  <circle cx="100" cy="80" r="54" fill="none" stroke="#f59e0b" stroke-width="14"/>
  <circle cx="100" cy="80" r="54" fill="none" stroke="#ffffff" stroke-width="6"/>
  <!-- Center Smartphone Bracket Mount -->
  <line x1="100" y1="108" x2="100" y2="85" stroke="#475569" stroke-width="3"/>
  <rect x="92" y="65" width="16" height="26" rx="4" fill="#0f172a" stroke="#38bdf8" stroke-width="1.5"/>
  <!-- Ball Head Joint -->
  <circle cx="100" cy="138" r="6" fill="#334155"/>
  <!-- Tripod Stand Legs -->
  <line x1="100" y1="144" x2="100" y2="182" stroke="#475569" stroke-width="5" stroke-linecap="round"/>
  <line x1="100" y1="170" x2="70" y2="190" stroke="#475569" stroke-width="4" stroke-linecap="round"/>
  <line x1="100" y1="170" x2="130" y2="190" stroke="#475569" stroke-width="4" stroke-linecap="round"/>
</svg>`
  },
  {
    id: 'tech-gadget-43',
    title: 'High-Speed Gold HDMI 2.1 Cable',
    tags: 'hdmi, cable, wire, 8k, 4k, displayport, connector, tv, video, audio',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- Heavy Braided Cable Body -->
  <path d="M100 178 C100 148 100 120 100 108" stroke="#1e293b" stroke-width="12" stroke-linecap="round"/>
  <!-- Molded Strain Relief Boot -->
  <rect x="88" y="96" width="24" height="28" rx="4" fill="#334155" stroke="#475569" stroke-width="2"/>
  <!-- Plug Connector Shell -->
  <rect x="82" y="58" width="36" height="40" rx="4" fill="#0f172a" stroke="#64748b" stroke-width="2.5"/>
  <!-- 8K Printed Label -->
  <text x="89" y="82" fill="#38bdf8" font-family="sans-serif" font-size="10" font-weight="900">8K</text>
  <!-- Gold-Plated Trapezoid HDMI Terminal -->
  <polygon points="86,30 114,30 110,58 90,58" fill="#f59e0b" stroke="#d97706" stroke-width="2"/>
  <line x1="93" y1="36" x2="107" y2="36" stroke="#78350f" stroke-width="2"/>
</svg>`
  },
  {
    id: 'tech-gadget-44',
    title: 'Industrial Robotic Arm Assembly',
    tags: 'robot, arm, automation, factory, industrial, mechanics, ai, cyber, gripper',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- Sturdy Rotating Machine Base -->
  <rect x="56" y="160" width="88" height="18" rx="4" fill="#1e293b" stroke="#f59e0b" stroke-width="2.5"/>
  <circle cx="100" cy="155" r="14" fill="#0f172a" stroke="#64748b" stroke-width="3"/>
  <!-- First Joint Beam Arm -->
  <line x1="100" y1="155" x2="68" y2="100" stroke="#f59e0b" stroke-width="10" stroke-linecap="round"/>
  <!-- Elbow Hydraulic Joint Pivot -->
  <circle cx="68" cy="100" r="10" fill="#0f172a" stroke="#38bdf8" stroke-width="3"/>
  <!-- Second Forearm Beam -->
  <line x1="68" y1="100" x2="128" y2="60" stroke="#f59e0b" stroke-width="8" stroke-linecap="round"/>
  <!-- Wrist Swivel Joint -->
  <circle cx="128" cy="60" r="7" fill="#0f172a" stroke="#38bdf8" stroke-width="2.5"/>
  <!-- Two-Finger Precision Gripper Claw -->
  <path d="M128 60 L146 50 L146 62" stroke="#94a3b8" stroke-width="3.5" stroke-linecap="round" fill="none"/>
  <path d="M128 60 L146 70 L146 58" stroke="#94a3b8" stroke-width="3.5" stroke-linecap="round" fill="none"/>
  <!-- Micro Glowing Part Being Handled -->
  <circle cx="152" cy="60" r="4" fill="#06b6d4"/>
</svg>`
  },
  {
    id: 'tech-gadget-45',
    title: 'Hardware Crypto Cold Wallet',
    tags: 'crypto, wallet, bitcoin, ledger, hardware, cold storage, blockchain, secure',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- Swiveling Steel Protective Cover -->
  <path d="M38 70 L110 35 L124 60 L52 95 Z" fill="#475569" stroke="#94a3b8" stroke-width="2"/>
  <!-- Main Secure USB Key Body -->
  <rect x="58" y="70" width="104" height="60" rx="8" fill="#0f172a" stroke="#06b6d4" stroke-width="3"/>
  <!-- Monochrome OLED Crypto Screen -->
  <rect x="68" y="80" width="60" height="26" rx="4" fill="#020617" stroke="#38bdf8" stroke-width="1"/>
  <text x="74" y="98" fill="#22c55e" font-family="monospace" font-size="11" font-weight="700">1.45 BTC</text>
  <!-- Dual Hardware Navigation Buttons -->
  <rect x="136" y="82" width="16" height="8" rx="2" fill="#334155"/>
  <rect x="136" y="96" width="16" height="8" rx="2" fill="#334155"/>
  <!-- Keyring Loop -->
  <circle cx="48" cy="100" r="6" stroke="#94a3b8" stroke-width="3" fill="none"/>
</svg>`
  },
  {
    id: 'tech-gadget-46',
    title: 'Quantum Cryogenic Processor',
    tags: 'quantum, qubit, cryostat, physics, computing, supercomputer, future, science',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- Golden Chandelier Plate 1 (Top) -->
  <ellipse cx="100" cy="40" rx="60" ry="12" fill="#f59e0b" stroke="#d97706" stroke-width="2"/>
  <!-- Coaxial Gold Cooling Cables -->
  <line x1="60" y1="40" x2="70" y2="90" stroke="#f59e0b" stroke-width="2.5"/>
  <line x1="80" y1="40" x2="85" y2="90" stroke="#f59e0b" stroke-width="2.5"/>
  <line x1="120" y1="40" x2="115" y2="90" stroke="#f59e0b" stroke-width="2.5"/>
  <line x1="140" y1="40" x2="130" y2="90" stroke="#f59e0b" stroke-width="2.5"/>
  <!-- Golden Chandelier Plate 2 (Middle) -->
  <ellipse cx="100" cy="90" rx="44" ry="10" fill="#f59e0b" stroke="#d97706" stroke-width="2"/>
  <!-- Central Cryostat Stage Rod -->
  <rect x="94" y="90" width="12" height="40" fill="#64748b"/>
  <!-- Golden Chandelier Plate 3 (Base) -->
  <ellipse cx="100" cy="130" rx="30" ry="8" fill="#f59e0b" stroke="#d97706" stroke-width="2"/>
  <!-- Quantum Qubit Core Chamber (Sub-Zero Kelvins) -->
  <rect x="86" y="136" width="28" height="30" rx="4" fill="#020617" stroke="#38bdf8" stroke-width="2"/>
  <circle cx="100" cy="151" r="5" fill="#a855f7"/>
</svg>`
  },
  {
    id: 'tech-gadget-47',
    title: 'Smart Biometric Door Lock',
    tags: 'smart lock, door, biometric, keyless, security, keypad, smart home, pin',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- Heavy Escutcheon Faceplate -->
  <rect x="64" y="24" width="72" height="152" rx="16" fill="#0f172a" stroke="#64748b" stroke-width="3"/>
  <!-- Touch Keypad Array -->
  <g fill="#38bdf8">
    <circle cx="82" cy="48" r="3.5"/><circle cx="100" cy="48" r="3.5"/><circle cx="118" cy="48" r="3.5"/>
    <circle cx="82" cy="62" r="3.5"/><circle cx="100" cy="62" r="3.5"/><circle cx="118" cy="62" r="3.5"/>
    <circle cx="82" cy="76" r="3.5"/><circle cx="100" cy="76" r="3.5"/><circle cx="118" cy="76" r="3.5"/>
    <circle cx="100" cy="90" r="3.5"/>
  </g>
  <!-- Handle Lever with Thumbprint Sensor -->
  <rect x="40" y="116" width="60" height="18" rx="6" fill="#1e293b" stroke="#475569" stroke-width="2"/>
  <circle cx="90" cy="125" r="5" fill="#06b6d4" stroke="#22c55e" stroke-width="1.5"/>
  <!-- Emergency Mechanical Keyhole -->
  <circle cx="100" cy="156" r="3" fill="#94a3b8"/>
</svg>`
  },
  {
    id: 'tech-gadget-48',
    title: 'Handheld Retro Gaming Deck',
    tags: 'retro, gameboy, handheld, console, gaming, portable, game, deck, buttons',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- Handheld Console Case -->
  <rect x="52" y="26" width="96" height="148" rx="16" fill="#3b82f6" stroke="#1d4ed8" stroke-width="3"/>
  <!-- Retro Screen Bezel with Glass -->
  <rect x="64" y="42" width="72" height="56" rx="8" fill="#1e293b" stroke="#0f172a" stroke-width="2"/>
  <rect x="70" y="48" width="60" height="44" rx="4" fill="#a3e635"/>
  <text x="80" y="74" fill="#14532d" font-family="monospace" font-size="12" font-weight="900">READY</text>
  <!-- D-Pad Directional Cross -->
  <polygon points="72,120 78,120 78,114 84,114 84,120 90,120 90,126 84,126 84,132 78,132 78,126 72,126" fill="#1e293b"/>
  <!-- Diagonal A & B Round Buttons -->
  <circle cx="126" cy="116" r="6" fill="#ef4444"/>
  <circle cx="114" cy="126" r="6" fill="#ef4444"/>
  <!-- Start & Select Angled Strips -->
  <rect x="88" y="148" width="10" height="3" transform="rotate(-30 88 148)" fill="#1e293b"/>
  <rect x="104" y="148" width="10" height="3" transform="rotate(-30 104 148)" fill="#1e293b"/>
</svg>`
  },
  {
    id: 'tech-gadget-49',
    title: 'Fast-Charge Power Bank',
    tags: 'power bank, battery, charging, portable, charger, mobile, mah, usb, electric',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- Heavy Anodized Aluminum Power Block -->
  <rect x="54" y="32" width="92" height="140" rx="14" fill="#0f172a" stroke="#0284c7" stroke-width="3"/>
  <!-- Digital Percentage LED Screen -->
  <rect x="66" y="46" width="68" height="30" rx="6" fill="#020617" stroke="#38bdf8" stroke-width="1.5"/>
  <text x="78" y="66" fill="#22c55e" font-family="sans-serif" font-size="14" font-weight="900">98%</text>
  <!-- Dual USB-A & USB-C High-Output Ports -->
  <rect x="68" y="144" width="18" height="10" rx="2" fill="#1e293b" stroke="#94a3b8" stroke-width="1.5"/>
  <rect x="94" y="146" width="14" height="6" rx="3" fill="#38bdf8"/>
  <rect x="116" y="144" width="18" height="10" rx="2" fill="#1e293b" stroke="#94a3b8" stroke-width="1.5"/>
  <!-- 20,000 mAh Label -->
  <text x="74" y="106" fill="#64748b" font-family="sans-serif" font-size="10" font-weight="700">20,000 mAh</text>
</svg>`
  },
  {
    id: 'tech-gadget-50',
    title: 'Multi-Channel Audio Mixer',
    tags: 'mixer, audio, sound, dj, music, volume, fader, studio, equalizer, produce',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- Mixer Deck Surface -->
  <rect x="28" y="38" width="144" height="124" rx="12" fill="#0f172a" stroke="#64748b" stroke-width="3"/>
  <!-- Channel 1 Rotary Pots -->
  <circle cx="54" cy="56" r="6" fill="#1e293b" stroke="#ef4444" stroke-width="2"/>
  <circle cx="54" cy="74" r="6" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
  <!-- Channel 1 Slider Track & Knob -->
  <line x1="54" y1="94" x2="54" y2="142" stroke="#334155" stroke-width="3" stroke-linecap="round"/>
  <rect x="46" y="112" width="16" height="8" rx="2" fill="#f87171"/>
  <!-- Channel 2 Rotary Pots -->
  <circle cx="85" cy="56" r="6" fill="#1e293b" stroke="#ef4444" stroke-width="2"/>
  <circle cx="85" cy="74" r="6" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
  <!-- Channel 2 Slider Track & Knob -->
  <line x1="85" y1="94" x2="85" y2="142" stroke="#334155" stroke-width="3" stroke-linecap="round"/>
  <rect x="77" y="102" width="16" height="8" rx="2" fill="#38bdf8"/>
  <!-- Master VU Meter LED Bars -->
  <g fill="#22c55e">
    <rect x="122" y="54" width="8" height="4" rx="1"/><rect x="134" y="54" width="8" height="4" rx="1"/>
    <rect x="122" y="62" width="8" height="4" rx="1"/><rect x="134" y="62" width="8" height="4" rx="1"/>
    <rect x="122" y="70" width="8" height="4" rx="1"/><rect x="134" y="70" width="8" height="4" rx="1"/>
  </g>
  <g fill="#f59e0b">
    <rect x="122" y="78" width="8" height="4" rx="1"/><rect x="134" y="78" width="8" height="4" rx="1"/>
  </g>
  <g fill="#ef4444">
    <rect x="122" y="86" width="8" height="4" rx="1"/><rect x="134" y="86" width="8" height="4" rx="1"/>
  </g>
  <!-- Master Crossfader Horizontal -->
  <line x1="116" y1="126" x2="152" y2="126" stroke="#475569" stroke-width="3" stroke-linecap="round"/>
  <rect x="130" y="118" width="8" height="16" rx="2" fill="#ffffff"/>
</svg>`
  }
];

// Enrich each item with standard category & pack metadata
const fullElements = TECH_ELEMENTS.map(item => ({
  id: item.id,
  title: item.title,
  category: 'Tech Gadgets',
  pack: 'Tech Gadgets',
  tags: item.tags,
  svgCode: item.svgCode
}));

const fileContent = `// Iconderry Tech & Modern UI Gadgets Mega Pack
// 50 High-Definition, Production-Ready Vector Gadgets & Electronics
export const TECH_GADGETS_ELEMENTS = ${JSON.stringify(fullElements, null, 2)};
`;

const outputPath = path.resolve(__dirname, '../src/techGadgetsData.js');
fs.writeFileSync(outputPath, fileContent, 'utf8');
console.log('SUCCESS: Written', fullElements.length, 'Tech Gadgets to', outputPath);
