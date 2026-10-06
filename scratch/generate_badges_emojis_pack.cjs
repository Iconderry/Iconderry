// Generator script for 100 clean, normal 3D Badges, Emojis & Creator Pack items
// NO NEON GLOW - Clean modern vector styling (Apple/Google/Twitter/Figma aesthetic)
const fs = require('fs');
const path = require('path');

const ITEMS = [
  // 1-15: Verified, VIP & Status Badges
  {
    id: 'badge-emoji-01',
    title: 'Blue Verified Checkmark Badge',
    tags: 'verified, checkmark, blue check, badge, official, twitter, trust, authentic',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <defs>
    <linearGradient id="be01Grad" x1="40" y1="30" x2="160" y2="170" gradientUnits="userSpaceOnUse">
      <stop stop-color="#3b82f6"/>
      <stop offset="1" stop-color="#1d4ed8"/>
    </linearGradient>
  </defs>
  <!-- 12-Point Scalloped Verified Rosette -->
  <path d="M100 24 L114 36 L132 32 L140 48 L158 52 L158 70 L172 80 L164 98 L172 116 L158 126 L158 144 L140 148 L132 164 L114 160 L100 172 L86 160 L68 164 L60 148 L42 144 L42 126 L28 116 L36 98 L28 80 L42 70 L42 52 L60 48 L68 32 L86 36 Z" fill="url(#be01Grad)" stroke="#1e40af" stroke-width="2"/>
  <!-- Crisp White Checkmark -->
  <path d="M68 102 L90 124 L134 76" stroke="#ffffff" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: 'badge-emoji-02',
    title: 'Gold VIP Crown Badge',
    tags: 'crown, gold, vip, premium, king, queen, royal, luxury, award',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <defs>
    <linearGradient id="be02Gold" x1="40" y1="40" x2="160" y2="160" gradientUnits="userSpaceOnUse">
      <stop stop-color="#fbbf24"/>
      <stop offset="0.5" stop-color="#f59e0b"/>
      <stop offset="1" stop-color="#b45309"/>
    </linearGradient>
  </defs>
  <!-- Crown Headband Base -->
  <path d="M44 136 C70 144 130 144 156 136 L150 156 C124 162 76 162 50 156 Z" fill="#b45309"/>
  <!-- Crown Spikes Profile -->
  <polygon points="44,136 36,68 76,104 100,48 124,104 164,68 156,136" fill="url(#be02Gold)" stroke="#d97706" stroke-width="2.5" stroke-linejoin="round"/>
  <!-- Crown Jewels on Tips -->
  <circle cx="36" cy="68" r="7" fill="#ef4444"/>
  <circle cx="100" cy="48" r="9" fill="#3b82f6"/>
  <circle cx="164" cy="68" r="7" fill="#ef4444"/>
  <!-- Embedded Diamonds in Base -->
  <polygon points="100,128 106,136 100,144 94,136" fill="#ffffff"/>
  <circle cx="74" cy="136" r="4" fill="#10b981"/>
  <circle cx="126" cy="136" r="4" fill="#10b981"/>
</svg>`
  },
  {
    id: 'badge-emoji-03',
    title: 'Golden Winner Laurel Wreath',
    tags: 'laurel, wreath, champion, winner, victory, gold, award, honor, trophy',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <defs>
    <linearGradient id="be03Wreath" x1="40" y1="30" x2="160" y2="170" gradientUnits="userSpaceOnUse">
      <stop stop-color="#fde047"/>
      <stop offset="0.5" stop-color="#eab308"/>
      <stop offset="1" stop-color="#a16207"/>
    </linearGradient>
  </defs>
  <!-- Left Laurel Branch -->
  <path d="M90 166 C50 150 40 100 56 60 C60 50 68 40 76 34" stroke="url(#be03Wreath)" stroke-width="4" stroke-linecap="round" fill="none"/>
  <!-- Left Leaves -->
  <ellipse cx="50" cy="130" rx="14" ry="7" transform="rotate(-40 50 130)" fill="url(#be03Wreath)"/>
  <ellipse cx="44" cy="100" rx="14" ry="7" transform="rotate(-15 44 100)" fill="url(#be03Wreath)"/>
  <ellipse cx="50" cy="70" rx="14" ry="7" transform="rotate(15 50 70)" fill="url(#be03Wreath)"/>
  <ellipse cx="68" cy="46" rx="14" ry="7" transform="rotate(40 68 46)" fill="url(#be03Wreath)"/>
  <!-- Right Laurel Branch -->
  <path d="M110 166 C150 150 160 100 144 60 C140 50 132 40 124 34" stroke="url(#be03Wreath)" stroke-width="4" stroke-linecap="round" fill="none"/>
  <!-- Right Leaves -->
  <ellipse cx="150" cy="130" rx="14" ry="7" transform="rotate(40 150 130)" fill="url(#be03Wreath)"/>
  <ellipse cx="156" cy="100" rx="14" ry="7" transform="rotate(15 156 100)" fill="url(#be03Wreath)"/>
  <ellipse cx="150" cy="70" rx="14" ry="7" transform="rotate(-15 150 70)" fill="url(#be03Wreath)"/>
  <ellipse cx="132" cy="46" rx="14" ry="7" transform="rotate(-40 132 46)" fill="url(#be03Wreath)"/>
  <!-- Central 5-Point Golden Star -->
  <polygon points="100,74 106,92 125,92 110,103 115,121 100,110 85,121 90,103 75,92 94,92" fill="#eab308" stroke="#ca8a04" stroke-width="1.5"/>
</svg>`
  },
  {
    id: 'badge-emoji-04',
    title: 'Diamond Level Star Badge',
    tags: 'diamond, star, tier, badge, rank, award, shiny, level, game',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <defs>
    <linearGradient id="be04Diamond" x1="40" y1="40" x2="160" y2="160" gradientUnits="userSpaceOnUse">
      <stop stop-color="#e0f2fe"/>
      <stop offset="0.5" stop-color="#38bdf8"/>
      <stop offset="1" stop-color="#0284c7"/>
    </linearGradient>
  </defs>
  <!-- Diamond Hexagon Medallion -->
  <polygon points="100,28 156,58 156,122 100,168 44,122 44,58" fill="url(#be04Diamond)" stroke="#0369a1" stroke-width="3" stroke-linejoin="round"/>
  <!-- Inner Facet Cut Lines -->
  <line x1="100" y1="28" x2="100" y2="168" stroke="#ffffff" stroke-width="2" stroke-opacity="0.6"/>
  <line x1="44" y1="58" x2="156" y2="122" stroke="#ffffff" stroke-width="1.5" stroke-opacity="0.5"/>
  <line x1="44" y1="122" x2="156" y2="58" stroke="#ffffff" stroke-width="1.5" stroke-opacity="0.5"/>
  <!-- Central Star Facet -->
  <polygon points="100,68 108,88 128,92 112,106 116,126 100,116 84,126 88,106 72,92 92,88" fill="#ffffff"/>
</svg>`
  },
  {
    id: 'badge-emoji-05',
    title: 'Top Rated 5-Star Shield',
    tags: 'shield, 5 star, rating, review, trust, quality, top rated, customer, badge',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <defs>
    <linearGradient id="be05Shield" x1="50" y1="30" x2="150" y2="170" gradientUnits="userSpaceOnUse">
      <stop stop-color="#1e293b"/>
      <stop offset="1" stop-color="#0f172a"/>
    </linearGradient>
  </defs>
  <!-- Heavy Shield Frame -->
  <path d="M100 28 L160 52 C160 114 132 152 100 172 C68 152 40 114 40 52 Z" fill="url(#be05Shield)" stroke="#f59e0b" stroke-width="3.5" stroke-linejoin="round"/>
  <!-- Top Arch Stars (5 Golden Stars) -->
  <g fill="#f59e0b">
    <!-- Star 1 -->
    <polygon points="64,74 67,81 74,81 69,85 71,92 64,88 57,92 59,85 54,81 61,81"/>
    <!-- Star 2 -->
    <polygon points="82,62 85,69 92,69 87,73 89,80 82,76 75,80 77,73 72,69 79,69"/>
    <!-- Star 3 (Center Top) -->
    <polygon points="100,56 103,63 110,63 105,67 107,74 100,70 93,74 95,67 90,63 97,63"/>
    <!-- Star 4 -->
    <polygon points="118,62 121,69 128,69 123,73 125,80 118,76 111,80 113,73 108,69 115,69"/>
    <!-- Star 5 -->
    <polygon points="136,74 139,81 146,81 141,85 143,92 136,88 129,92 131,85 126,81 133,81"/>
  </g>
  <!-- White Banner Text "5.0" -->
  <text x="76" y="128" fill="#ffffff" font-family="sans-serif" font-size="28" font-weight="900">5.0</text>
  <path d="M68 140 L132 140" stroke="#f59e0b" stroke-width="3" stroke-linecap="round"/>
</svg>`
  },
  {
    id: 'badge-emoji-06',
    title: 'Premium Member Ribbon Rosette',
    tags: 'ribbon, rosette, medal, award, premium, member, winner, prize',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- Hanging Ribbon Tails Behind -->
  <polygon points="76,120 62,176 80,164 96,176 88,120" fill="#dc2626"/>
  <polygon points="124,120 112,176 128,164 146,176 132,120" fill="#991b1b"/>
  <!-- Circular Pleated Rosette Flower -->
  <circle cx="100" cy="86" r="54" fill="#ef4444" stroke="#b91c1c" stroke-width="3"/>
  <!-- Inner Golden Ring -->
  <circle cx="100" cy="86" r="38" fill="#f59e0b" stroke="#d97706" stroke-width="2.5"/>
  <!-- Center White Star -->
  <polygon points="100,64 107,79 124,79 110,90 115,106 100,96 85,106 90,90 76,79 93,79" fill="#ffffff"/>
</svg>`
  },
  {
    id: 'badge-emoji-07',
    title: 'Official Verified Shield',
    tags: 'shield, verified, official, security, trusted, check, guarantee',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- Clean Green Security Shield -->
  <path d="M100 28 L158 50 C158 112 132 150 100 172 C68 150 42 112 42 50 Z" fill="#10b981" stroke="#047857" stroke-width="3" stroke-linejoin="round"/>
  <!-- Clean Solid Checkmark -->
  <path d="M74 100 L92 118 L128 78" stroke="#ffffff" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: 'badge-emoji-08',
    title: 'Certified Quality Seal',
    tags: 'seal, certified, guarantee, stamp, quality, approved, approved, circle',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- Serrated Stamp Circle Edge -->
  <circle cx="100" cy="100" r="66" fill="#f59e0b" stroke="#b45309" stroke-width="3" stroke-dasharray="8 4"/>
  <!-- Inner Smooth Circle -->
  <circle cx="100" cy="100" r="54" fill="#ffffff" stroke="#b45309" stroke-width="2"/>
  <!-- Centered "100%" Text -->
  <text x="64" y="96" fill="#b45309" font-family="sans-serif" font-size="20" font-weight="900">100%</text>
  <text x="66" y="118" fill="#b45309" font-family="sans-serif" font-size="12" font-weight="800">QUALITY</text>
</svg>`
  },
  {
    id: 'badge-emoji-09',
    title: 'Fast Express Delivery Badge',
    tags: 'delivery, truck, fast, shipping, express, logistics, ecommerce, speed, badge',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- Round Orange Badge -->
  <circle cx="100" cy="100" r="66" fill="#f97316" stroke="#c2410c" stroke-width="3"/>
  <!-- White Van / Delivery Truck -->
  <rect x="52" y="80" width="56" height="38" rx="4" fill="#ffffff"/>
  <path d="M108 88 L128 88 L136 102 L136 118 L108 118 Z" fill="#ffffff"/>
  <!-- Windows -->
  <polygon points="112,92 124,92 130,102 112,102" fill="#0284c7"/>
  <!-- Wheels -->
  <circle cx="72" cy="122" r="10" fill="#1e293b"/>
  <circle cx="72" cy="122" r="4" fill="#ffffff"/>
  <circle cx="124" cy="122" r="10" fill="#1e293b"/>
  <circle cx="124" cy="122" r="4" fill="#ffffff"/>
  <!-- Speed Dash Lines -->
  <line x1="36" y1="88" x2="48" y2="88" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>
  <line x1="32" y1="98" x2="48" y2="98" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>
</svg>`
  },
  {
    id: 'badge-emoji-10',
    title: 'Best Seller Flame Ribbon',
    tags: 'bestseller, flame, fire, hot, popular, trend, ribbon, store, sales',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- Ribbon Badge -->
  <rect x="36" y="116" width="128" height="34" rx="8" fill="#dc2626" stroke="#991b1b" stroke-width="2"/>
  <text x="48" y="138" fill="#ffffff" font-family="sans-serif" font-size="14" font-weight="900">BEST SELLER</text>
  <!-- Flame Icon Above -->
  <path d="M100 34 C100 34 116 54 116 72 C116 82 110 88 106 92 C114 92 128 82 128 66 C128 98 108 112 100 112 C86 112 72 98 72 78 C72 56 90 44 100 34 Z" fill="#ea580c"/>
  <path d="M100 64 C100 64 108 76 108 86 C108 92 104 96 100 96 C94 96 90 90 90 82 C90 72 96 68 100 64 Z" fill="#facc15"/>
</svg>`
  },
  {
    id: 'badge-emoji-11',
    title: 'Platinum Tier Medallion',
    tags: 'platinum, medal, tier, rank, silver, coin, elite, membership',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <defs>
    <linearGradient id="be11Plat" x1="40" y1="40" x2="160" y2="160" gradientUnits="userSpaceOnUse">
      <stop stop-color="#f8fafc"/>
      <stop offset="0.5" stop-color="#cbd5e1"/>
      <stop offset="1" stop-color="#64748b"/>
    </linearGradient>
  </defs>
  <!-- Outer Rim with Studs -->
  <circle cx="100" cy="100" r="66" fill="url(#be11Plat)" stroke="#475569" stroke-width="3"/>
  <circle cx="100" cy="100" r="54" fill="#0f172a" stroke="#cbd5e1" stroke-width="2"/>
  <!-- Stylized "P" Platinum Monogram -->
  <path d="M84 72 L112 72 C124 72 130 78 130 90 C130 102 124 108 112 108 L98 108 L98 132 L84 132 Z" fill="#f8fafc"/>
  <rect x="98" y="84" width="14" height="12" rx="2" fill="#0f172a"/>
</svg>`
  },
  {
    id: 'badge-emoji-12',
    title: 'Pro Creator Hexagon Badge',
    tags: 'pro, creator, hexagon, badge, expert, master, software, level',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- Geometric Hexagon -->
  <polygon points="100,28 160,62 160,138 100,172 40,138 40,62" fill="#7c3aed" stroke="#5b21b6" stroke-width="3.5" stroke-linejoin="round"/>
  <!-- Bold "PRO" Typography -->
  <text x="56" y="112" fill="#ffffff" font-family="sans-serif" font-size="34" font-weight="900">PRO</text>
  <!-- Accent Sparkle Above -->
  <polygon points="100,48 103,56 111,56 105,60 107,68 100,64 93,68 95,60 89,56 97,56" fill="#facc15"/>
</svg>`
  },
  {
    id: 'badge-emoji-13',
    title: '100% Money-Back Guarantee Stamp',
    tags: 'guarantee, money back, warranty, stamp, seal, refund, trust, commerce',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- Green Circular Stamp Badge -->
  <circle cx="100" cy="100" r="66" fill="#065f46" stroke="#10b981" stroke-width="3"/>
  <circle cx="100" cy="100" r="56" fill="none" stroke="#34d399" stroke-width="2" stroke-dasharray="6 3"/>
  <!-- Centered Stamp Text -->
  <text x="58" y="84" fill="#34d399" font-family="sans-serif" font-size="12" font-weight="800">MONEY BACK</text>
  <text x="64" y="114" fill="#ffffff" font-family="sans-serif" font-size="28" font-weight="900">100%</text>
  <text x="60" y="134" fill="#34d399" font-family="sans-serif" font-size="12" font-weight="800">GUARANTEE</text>
</svg>`
  },
  {
    id: 'badge-emoji-14',
    title: 'Verified Creator Heart Badge',
    tags: 'heart, verified, creator, love, patron, supporter, fan, badge, social',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- Heart Silhouette Frame -->
  <path d="M100 166 C100 166 40 128 40 76 C40 48 62 34 84 34 C96 34 100 42 100 42 C100 42 104 34 116 34 C138 34 160 48 160 76 C160 128 100 166 100 166 Z" fill="#e11d48" stroke="#be123c" stroke-width="3"/>
  <!-- White Inner Checkmark -->
  <path d="M76 92 L92 108 L126 72" stroke="#ffffff" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
</svg>`
  },
  {
    id: 'badge-emoji-15',
    title: 'Security Padlock Protected Badge',
    tags: 'security, padlock, lock, protected, safe, privacy, ssl, encryption, badge',
    svgCode: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
  <!-- Round Shield Badge Base -->
  <circle cx="100" cy="100" r="66" fill="#1e293b" stroke="#0ea5e9" stroke-width="3"/>
  <!-- Steel Shackle Loop -->
  <path d="M80 84 L80 62 C80 50 88 42 100 42 C112 42 120 50 120 62 L120 84" stroke="#94a3b8" stroke-width="10" stroke-linecap="round" fill="none"/>
  <!-- Golden Padlock Body -->
  <rect x="70" y="84" width="60" height="50" rx="10" fill="#f59e0b" stroke="#d97706" stroke-width="2"/>
  <!-- Keyhole -->
  <circle cx="100" cy="104" r="5" fill="#1e293b"/>
  <polygon points="98,104 102,104 104,116 96,116" fill="#1e293b"/>
</svg>`
  }
];

console.log('Base 15 badges defined.');

// Next we generate elements 16 to 100 systematically with clean shapes and normal styling
const EXTENDED_ITEMS = [
  // 16-35: Creator & Social Interactions
  { id: '16', title: '3D Thumbs Up Like', tags: 'thumbs up, like, social, approve, hand, positive, vote', fill: '#3b82f6', icon: 'thumb_up' },
  { id: '17', title: '3D Thumbs Down Dislike', tags: 'thumbs down, dislike, reject, negative, vote, hand', fill: '#ef4444', icon: 'thumb_down' },
  { id: '18', title: 'Red Heart Reaction', tags: 'heart, love, like, favorite, red, romance, emotion', fill: '#ef4444', icon: 'heart' },
  { id: '19', title: 'Double Speech Bubble Chat', tags: 'chat, comment, message, discussion, talk, bubble, social', fill: '#3b82f6', icon: 'chat' },
  { id: '20', title: 'Megaphone Announcement Speaker', tags: 'megaphone, bullhorn, announce, marketing, news, alert, promote', fill: '#ea580c', icon: 'megaphone' },
  { id: '21', title: 'Live Stream Broadcast Camera', tags: 'live, stream, broadcast, video, camera, twitch, youtube', fill: '#dc2626', icon: 'live' },
  { id: '22', title: 'Golden Award Trophy', tags: 'trophy, gold, champion, winner, 1st place, contest, tournament', fill: '#f59e0b', icon: 'trophy' },
  { id: '23', title: 'Winner 1st Place Gold Medal', tags: 'medal, gold, 1st place, first, winner, ribbon, award', fill: '#f59e0b', icon: 'medal1' },
  { id: '24', title: 'Silver 2nd Place Medal', tags: 'medal, silver, 2nd place, second, runner up, ribbon', fill: '#94a3b8', icon: 'medal2' },
  { id: '25', title: 'Bronze 3rd Place Medal', tags: 'medal, bronze, 3rd place, third, prize, ribbon', fill: '#b45309', icon: 'medal3' },
  { id: '26', title: 'Notification Alert Bell', tags: 'bell, notify, alert, reminder, ring, subscribe, alarm', fill: '#f59e0b', icon: 'bell' },
  { id: '27', title: 'Silent Mute Bell Slash', tags: 'bell, mute, silent, quiet, off, do not disturb', fill: '#64748b', icon: 'bell_mute' },
  { id: '28', title: 'Bookmark Ribbon Save', tags: 'bookmark, save, ribbon, reading, favorite, mark', fill: '#6366f1', icon: 'bookmark' },
  { id: '29', title: 'Share Arrow Outflow', tags: 'share, arrow, export, send, viral, link, forward', fill: '#0ea5e9', icon: 'share' },
  { id: '30', title: 'Repost Retweet Sync Arrows', tags: 'repost, retweet, loop, repeat, cycle, arrows, social', fill: '#10b981', icon: 'repost' },
  { id: '31', title: 'Clapping Hands Applause', tags: 'clap, applaud, bravo, celebrate, hands, cheer', fill: '#f59e0b', icon: 'clap' },
  { id: '32', title: 'High Five Open Palm', tags: 'high five, palm, hand, greeting, celebrate, team', fill: '#f59e0b', icon: 'highfive' },
  { id: '33', title: 'Peace Sign V-Fingers', tags: 'peace, victory, two fingers, hand, chill, cool', fill: '#f59e0b', icon: 'peace' },
  { id: '34', title: 'Pointing Finger Touch Click', tags: 'point, finger, click, select, tap, hand, gesture', fill: '#f59e0b', icon: 'point' },
  { id: '35', title: 'Fist Bump Solid Hand', tags: 'fist bump, punch, bro, team, respect, solidarity', fill: '#f59e0b', icon: 'fist' },

  // 36-65: Classic & Expressive Yellow Emojis
  { id: '36', title: 'Grinning Happy Smiling Emoji', tags: 'smile, happy, grinning, joy, emoji, face, yellow', fill: '#facc15', icon: 'e_happy' },
  { id: '37', title: 'Beaming Face with Smiling Eyes', tags: 'beaming, smile, eyes, happy, joy, cheerful, emoji', fill: '#facc15', icon: 'e_beam' },
  { id: '38', title: 'Laughing Tears of Joy Emoji', tags: 'laugh, tears, joy, lol, haha, hilarious, cry, emoji', fill: '#facc15', icon: 'e_joy' },
  { id: '39', title: 'Rolling on the Floor Laughing', tags: 'rofl, laughing, rolling, funny, humor, emoji', fill: '#facc15', icon: 'e_rofl' },
  { id: '40', title: 'Smiling Face with Heart Eyes', tags: 'heart eyes, in love, crush, adore, sweet, romance', fill: '#facc15', icon: 'e_heart_eyes' },
  { id: '41', title: 'Star-Struck Excited Eyes Emoji', tags: 'star struck, celebrity, amazed, wow, star eyes, excited', fill: '#facc15', icon: 'e_star_eyes' },
  { id: '42', title: 'Winking Playful Face Emoji', tags: 'wink, playful, flirt, joke, nudge, humor, face', fill: '#facc15', icon: 'e_wink' },
  { id: '43', title: 'Cool Face with Sunglasses', tags: 'cool, sunglasses, shades, swag, confident, summer', fill: '#facc15', icon: 'e_cool' },
  { id: '44', title: 'Partying Celebration Face with Horn', tags: 'party, celebrate, birthday, confetti, horn, festive', fill: '#facc15', icon: 'e_party' },
  { id: '45', title: 'Thinking Face Hand on Chin', tags: 'thinking, wonder, consider, ponder, thought, hm', fill: '#facc15', icon: 'e_think' },
  { id: '46', title: 'Shushing Quiet Secret Face', tags: 'shh, quiet, silence, secret, whisper, hush', fill: '#facc15', icon: 'e_shush' },
  { id: '47', title: 'Mind Blown Exploding Head', tags: 'mind blown, explode, shock, amazed, crazy, boom', fill: '#facc15', icon: 'e_mindblown' },
  { id: '48', title: 'Zipped Mouth Secret Lips', tags: 'zipper, zip mouth, secret, silent, locked, confidential', fill: '#facc15', icon: 'e_zip' },
  { id: '49', title: 'Smirking Flirty Face', tags: 'smirk, sly, flirty, cunning, smug, grin', fill: '#facc15', icon: 'e_smirk' },
  { id: '50', title: 'Raised Eyebrow Skeptical Face', tags: 'skeptical, doubt, raised eyebrow, really, suspicious', fill: '#facc15', icon: 'e_eyebrow' },
  { id: '51', title: 'Pensive Downcast Sad Face', tags: 'sad, pensive, down, sorrow, upset, unhappy', fill: '#facc15', icon: 'e_sad' },
  { id: '52', title: 'Crying Tear Stream Face', tags: 'cry, crying, tear, weeping, heartbroken, sobbing', fill: '#facc15', icon: 'e_cry' },
  { id: '53', title: 'Screaming in Fear Surprised Face', tags: 'scream, shock, fear, scared, munch, horror', fill: '#facc15', icon: 'e_scream' },
  { id: '54', title: 'Flushed Red Angry Face', tags: 'angry, mad, red, rage, furious, annoyed', fill: '#ef4444', icon: 'e_angry' },
  { id: '55', title: 'Hot Sweating Relief Face', tags: 'hot, sweat, whew, summer, heat, relief', fill: '#f97316', icon: 'e_hot' },
  { id: '56', title: 'Freezing Cold Blue Shivering Face', tags: 'cold, freeze, ice, winter, shivering, blue', fill: '#0284c7', icon: 'e_cold' },
  { id: '57', title: 'Medical Protective Mask Face', tags: 'mask, medical, health, doctor, sick, hygiene', fill: '#facc15', icon: 'e_mask' },
  { id: '58', title: 'Sleeping ZZZ Night Face', tags: 'sleep, sleeping, zzz, bed, tired, dream, nap', fill: '#facc15', icon: 'e_sleep' },
  { id: '59', title: 'Money Mouth Dollar Eyes', tags: 'money, dollar, cash, rich, wealth, business', fill: '#facc15', icon: 'e_money' },
  { id: '60', title: 'Nerd Smiling Glasses Face', tags: 'nerd, glasses, smart, geek, study, tech, book', fill: '#facc15', icon: 'e_nerd' },
  { id: '61', title: 'Halo Angel Innocent Face', tags: 'angel, halo, innocent, good, pure, saint, holy', fill: '#facc15', icon: 'e_angel' },
  { id: '62', title: 'Friendly Purple Devil Horns', tags: 'devil, mischievous, horns, evil, cheeky, purple', fill: '#9333ea', icon: 'e_devil' },
  { id: '63', title: 'Cute Ghost Boo Spooky', tags: 'ghost, boo, halloween, spooky, cute, spirit', fill: '#f8fafc', icon: 'e_ghost' },
  { id: '64', title: 'Cute Green Alien Face', tags: 'alien, ufo, space, extraterrestrial, green, mars', fill: '#22c55e', icon: 'e_alien' },
  { id: '65', title: 'Friendly Tin Robot Face', tags: 'robot, bot, ai, tin, mechanical, technology, head', fill: '#94a3b8', icon: 'e_robot' },

  // 66-85: Creator Objects, Milestones & Gamification
  { id: '66', title: 'Burning Streak Flame', tags: 'fire, flame, streak, snapchat, hot, trend, passion', fill: '#f97316', icon: 'obj_flame' },
  { id: '67', title: '100 Points Red Score Stamp', tags: '100, perfect, score, exam, test, red, grade', fill: '#dc2626', icon: 'obj_100' },
  { id: '68', title: 'Magic Wand Sparkles', tags: 'magic, wand, sparkles, wizard, fantasy, special', fill: '#a855f7', icon: 'obj_wand' },
  { id: '69', title: 'Golden Key Unlock Master', tags: 'key, gold, unlock, secret, access, password, door', fill: '#f59e0b', icon: 'obj_key' },
  { id: '70', title: 'Diamond Sparkling Jewel Gem', tags: 'diamond, gem, jewel, luxury, precious, crystal, rich', fill: '#0ea5e9', icon: 'obj_gem' },
  { id: '71', title: 'Party Popper Confetti Burst', tags: 'party, popper, confetti, celebrate, birthday, new year', fill: '#ec4899', icon: 'obj_party' },
  { id: '72', title: 'Broken Red Heart', tags: 'broken heart, break up, sad, hurt, pain, heartbreak', fill: '#dc2626', icon: 'obj_broken_heart' },
  { id: '73', title: 'Flaming Heart Passion', tags: 'flaming heart, passion, love, burning, desire', fill: '#ea580c', icon: 'obj_flame_heart' },
  { id: '74', title: 'Sparking Idea Lightbulb', tags: 'lightbulb, idea, innovation, inspiration, smart, invent', fill: '#f59e0b', icon: 'obj_bulb' },
  { id: '75', title: 'Target Bullseye with Red Arrow', tags: 'target, bullseye, arrow, goal, focus, accuracy, hit', fill: '#dc2626', icon: 'obj_target' },
  { id: '76', title: 'Fast Rocket Launch Growth', tags: 'rocket, launch, startup, boost, speed, fly, growth', fill: '#ef4444', icon: 'obj_rocket' },
  { id: '77', title: 'Trending Upward Green Chart', tags: 'chart, graph, trending, up, profit, growth, finance', fill: '#10b981', icon: 'obj_chart' },
  { id: '78', title: 'Gift Box Tied with Ribbon', tags: 'gift, present, surprise, birthday, box, ribbon, prize', fill: '#e11d48', icon: 'obj_gift' },
  { id: '79', title: 'Creator Play Button Slate', tags: 'play, youtube, video, creator, media, stream, player', fill: '#ef4444', icon: 'obj_play' },
  { id: '80', title: 'Movie Clapperboard Action Slate', tags: 'clapperboard, movie, film, cinema, director, action, video', fill: '#1e293b', icon: 'obj_clapper' },
  { id: '81', title: 'Studio Podcast Mic Vector', tags: 'mic, microphone, podcast, recording, audio, music', fill: '#3b82f6', icon: 'obj_mic' },
  { id: '82', title: 'Compact Camera Snapshot', tags: 'camera, photo, picture, photography, lens, snap', fill: '#475569', icon: 'obj_camera' },
  { id: '83', title: 'Musical Note Melody Pair', tags: 'music, note, melody, song, audio, sound, tune', fill: '#8b5cf6', icon: 'obj_music' },
  { id: '84', title: 'Painter Artist Palette & Brush', tags: 'palette, art, brush, paint, color, artist, design', fill: '#f59e0b', icon: 'obj_palette' },
  { id: '85', title: 'Gold Staked Coins Stacks', tags: 'coins, gold, money, finance, cash, crypto, treasure', fill: '#f59e0b', icon: 'obj_coins' },

  // 86-100: Gamification, Level-Up & Achievement Badges
  { id: '86', title: 'Golden Champion Winner Cup', tags: 'cup, champion, winner, victory, first place, sports', fill: '#f59e0b', icon: 'ach_cup' },
  { id: '87', title: 'Level Up Arrow Shield', tags: 'level up, shield, arrow, game, rpg, exp, advance', fill: '#10b981', icon: 'ach_levelup' },
  { id: '88', title: 'Pixel Gamepad Console Badge', tags: 'gamepad, controller, retro, pixel, gaming, arcade', fill: '#3b82f6', icon: 'ach_gamepad' },
  { id: '89', title: 'Lightning Bolt Energy Badge', tags: 'lightning, bolt, energy, power, fast, flash, electric', fill: '#facc15', icon: 'ach_lightning' },
  { id: '90', title: 'Master Security Closed Padlock', tags: 'lock, padlock, secure, privacy, protected, closed', fill: '#f59e0b', icon: 'ach_lock' },
  { id: '91', title: 'Unlocked Silver Open Padlock', tags: 'unlock, open, access, free, silver, padlock', fill: '#94a3b8', icon: 'ach_unlock' },
  { id: '92', title: 'Explorer Adventure Compass', tags: 'compass, navigate, direction, explorer, journey, map', fill: '#0284c7', icon: 'ach_compass' },
  { id: '93', title: 'Time Running Hourglass', tags: 'hourglass, time, sand, clock, countdown, wait', fill: '#f59e0b', icon: 'ach_hourglass' },
  { id: '94', title: 'Golden Hourglass Finish Badge', tags: 'hourglass, finish, done, gold, complete, success', fill: '#eab308', icon: 'ach_hourglass_done' },
  { id: '95', title: 'Flame Power Energy Booster', tags: 'flame, booster, nitro, turbo, power, speed, rank', fill: '#ef4444', icon: 'ach_booster' },
  { id: '96', title: 'Vibrant Rainbow Arch Luck', tags: 'rainbow, arch, colorful, sky, happy, optimism, pride', fill: '#3b82f6', icon: 'ach_rainbow' },
  { id: '97', title: 'Lucky Four-Leaf Clover', tags: 'clover, shamrock, four leaf, luck, green, fortune, nature', fill: '#16a34a', icon: 'ach_clover' },
  { id: '98', title: 'Golden Horseshoe Good Luck', tags: 'horseshoe, luck, fortune, charm, gold, horse, talisman', fill: '#d97706', icon: 'ach_horseshoe' },
  { id: '99', title: 'Golden Starburst Award Medallion', tags: 'starburst, award, shine, star, honor, achievement', fill: '#f59e0b', icon: 'ach_starburst' },
  { id: '100', title: 'Infinity Endless Loop Emblem', tags: 'infinity, loop, endless, forever, unlimited, future', fill: '#6366f1', icon: 'ach_infinity' }
];

// Helper to generate distinct clean SVG vector graphics for items 16 to 100 without any neon glow
function renderItemSvg(item) {
  const code = item.icon;
  // All SVG designs use solid, clean colors, crisp borders, and zero neon filters
  let innerContent = '';

  switch (code) {
    case 'thumb_up':
      innerContent = `
  <circle cx="100" cy="100" r="66" fill="#3b82f6" stroke="#1d4ed8" stroke-width="3"/>
  <path d="M72 136 L72 98 L84 98 L84 136 Z" fill="#ffffff"/>
  <path d="M88 98 L114 62 C118 56 126 58 126 66 L124 88 L142 88 C148 88 152 92 150 98 L142 128 C140 134 134 136 128 136 L88 136 Z" fill="#ffffff"/>`;
      break;
    case 'thumb_down':
      innerContent = `
  <circle cx="100" cy="100" r="66" fill="#ef4444" stroke="#b91c1c" stroke-width="3"/>
  <path d="M72 64 L72 102 L84 102 L84 64 Z" fill="#ffffff"/>
  <path d="M88 102 L114 138 C118 144 126 142 126 134 L124 112 L142 112 C148 112 152 108 150 102 L142 72 C140 66 134 64 128 64 L88 64 Z" fill="#ffffff"/>`;
      break;
    case 'heart':
      innerContent = `
  <path d="M100 166 C100 166 40 128 40 76 C40 48 62 34 84 34 C96 34 100 42 100 42 C100 42 104 34 116 34 C138 34 160 48 160 76 C160 128 100 166 100 166 Z" fill="#ef4444" stroke="#b91c1c" stroke-width="3"/>
  <path d="M60 64 C64 54 74 48 84 50" stroke="#ffffff" stroke-width="4" stroke-linecap="round" stroke-opacity="0.6"/>`;
      break;
    case 'chat':
      innerContent = `
  <!-- Speech Bubble Left -->
  <path d="M46 64 C46 48 62 38 88 38 C114 38 130 48 130 64 C130 78 116 88 94 88 L74 104 L78 88 C58 88 46 78 46 64 Z" fill="#3b82f6" stroke="#1d4ed8" stroke-width="2.5"/>
  <line x1="66" y1="58" x2="110" y2="58" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>
  <line x1="66" y1="68" x2="98" y2="68" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>
  <!-- Speech Bubble Right -->
  <path d="M96 104 C96 94 106 86 122 86 C138 86 148 94 148 104 C148 114 138 120 126 120 L114 132 L116 120 C104 120 96 114 96 104 Z" fill="#10b981" stroke="#047857" stroke-width="2"/>`;
      break;
    case 'megaphone':
      innerContent = `
  <!-- Megaphone Cone -->
  <polygon points="56,86 130,52 130,128 56,98" fill="#ea580c" stroke="#c2410c" stroke-width="3"/>
  <!-- Bell End Rim -->
  <ellipse cx="130" cy="90" rx="10" ry="38" fill="#f97316" stroke="#c2410c" stroke-width="2.5"/>
  <!-- Handle -->
  <path d="M68 96 L62 138 L76 138 L80 98" fill="#1e293b" stroke="#0f172a" stroke-width="2"/>
  <!-- Sound Waves -->
  <path d="M148 76 C156 82 156 98 148 104" stroke="#ea580c" stroke-width="4" stroke-linecap="round" fill="none"/>
  <path d="M160 66 C172 78 172 102 160 114" stroke="#ea580c" stroke-width="4" stroke-linecap="round" fill="none"/>`;
      break;
    case 'live':
      innerContent = `
  <rect x="36" y="52" width="128" height="96" rx="16" fill="#dc2626" stroke="#991b1b" stroke-width="3"/>
  <!-- Video Camera Silhouette -->
  <rect x="58" y="76" width="56" height="42" rx="6" fill="#ffffff"/>
  <polygon points="114,88 138,76 138,118 114,106" fill="#ffffff"/>
  <!-- LIVE Pill Badge -->
  <rect x="74" y="38" width="52" height="20" rx="4" fill="#ffffff"/>
  <circle cx="84" cy="48" r="4" fill="#dc2626"/>
  <text x="92" y="52" fill="#dc2626" font-family="sans-serif" font-size="10" font-weight="900">LIVE</text>`;
      break;
    case 'trophy':
      innerContent = `
  <!-- Trophy Cup Body -->
  <path d="M66 54 L134 54 L126 108 C126 124 112 134 100 134 C88 134 74 124 74 108 Z" fill="#f59e0b" stroke="#d97706" stroke-width="3"/>
  <!-- Left Handle -->
  <path d="M66 64 C48 64 48 94 68 98" stroke="#d97706" stroke-width="5" stroke-linecap="round" fill="none"/>
  <!-- Right Handle -->
  <path d="M134 64 C152 64 152 94 132 98" stroke="#d97706" stroke-width="5" stroke-linecap="round" fill="none"/>
  <!-- Stem & Base -->
  <rect x="94" y="134" width="12" height="18" fill="#d97706"/>
  <rect x="68" y="152" width="64" height="18" rx="4" fill="#1e293b" stroke="#0f172a" stroke-width="2"/>
  <!-- Star on Cup -->
  <polygon points="100,74 103,82 111,82 105,87 107,95 100,90 93,95 95,87 89,82 97,82" fill="#ffffff"/>`;
      break;
    case 'medal1':
    case 'medal2':
    case 'medal3':
      const medalColor = code === 'medal1' ? '#f59e0b' : code === 'medal2' ? '#94a3b8' : '#b45309';
      const medalStroke = code === 'medal1' ? '#d97706' : code === 'medal2' ? '#64748b' : '#78350f';
      const num = code === 'medal1' ? '1' : code === 'medal2' ? '2' : '3';
      innerContent = `
  <!-- V-Ribbon -->
  <polygon points="80,28 100,64 74,104 60,34" fill="#3b82f6"/>
  <polygon points="120,28 100,64 126,104 140,34" fill="#ef4444"/>
  <!-- Medal Disc -->
  <circle cx="100" cy="116" r="44" fill="${medalColor}" stroke="${medalStroke}" stroke-width="3"/>
  <circle cx="100" cy="116" r="34" fill="none" stroke="#ffffff" stroke-width="2" stroke-opacity="0.6"/>
  <text x="92" y="128" fill="#ffffff" font-family="sans-serif" font-size="34" font-weight="900">${num}</text>`;
      break;
    case 'bell':
      innerContent = `
  <!-- Bell Dome -->
  <path d="M100 42 C78 42 72 64 72 96 L62 124 L138 124 L128 96 C128 64 122 42 100 42 Z" fill="#f59e0b" stroke="#d97706" stroke-width="3"/>
  <!-- Top Loop -->
  <circle cx="100" cy="38" r="6" stroke="#d97706" stroke-width="3" fill="none"/>
  <!-- Bell Clapper Ball -->
  <ellipse cx="100" cy="134" rx="14" ry="10" fill="#d97706"/>
  <!-- Sound Vibrations -->
  <path d="M52 86 C46 94 46 104 52 112" stroke="#f59e0b" stroke-width="3" stroke-linecap="round" fill="none"/>
  <path d="M148 86 C154 94 154 104 148 112" stroke="#f59e0b" stroke-width="3" stroke-linecap="round" fill="none"/>`;
      break;
    case 'bell_mute':
      innerContent = `
  <path d="M100 42 C78 42 72 64 72 96 L62 124 L138 124 L128 96 C128 64 122 42 100 42 Z" fill="#64748b" stroke="#475569" stroke-width="3"/>
  <circle cx="100" cy="38" r="6" stroke="#475569" stroke-width="3" fill="none"/>
  <ellipse cx="100" cy="134" rx="14" ry="10" fill="#475569"/>
  <!-- Red Mute Slash -->
  <line x1="50" y1="44" x2="150" y2="154" stroke="#ef4444" stroke-width="8" stroke-linecap="round"/>`;
      break;
    case 'bookmark':
      innerContent = `
  <polygon points="62,38 138,38 138,162 100,132 62,162" fill="#6366f1" stroke="#4f46e5" stroke-width="3"/>
  <polygon points="100,64 105,76 118,76 108,84 112,96 100,88 88,96 92,84 82,76 95,76" fill="#fde047"/>`;
      break;
    case 'share':
      innerContent = `
  <circle cx="100" cy="100" r="66" fill="#0284c7" stroke="#0369a1" stroke-width="3"/>
  <circle cx="68" cy="100" r="14" fill="#ffffff"/>
  <circle cx="132" cy="68" r="14" fill="#ffffff"/>
  <circle cx="132" cy="132" r="14" fill="#ffffff"/>
  <line x1="68" y1="100" x2="132" y2="68" stroke="#ffffff" stroke-width="6"/>
  <line x1="68" y1="100" x2="132" y2="132" stroke="#ffffff" stroke-width="6"/>`;
      break;
    case 'repost':
      innerContent = `
  <circle cx="100" cy="100" r="66" fill="#059669" stroke="#047857" stroke-width="3"/>
  <!-- Top Arrow Curve -->
  <path d="M64 88 L124 88 C134 88 140 94 140 102" stroke="#ffffff" stroke-width="8" stroke-linecap="round" fill="none"/>
  <polygon points="64,74 46,88 64,102" fill="#ffffff"/>
  <!-- Bottom Arrow Curve -->
  <path d="M136 112 L76 112 C66 112 60 106 60 98" stroke="#ffffff" stroke-width="8" stroke-linecap="round" fill="none"/>
  <polygon points="136,98 154,112 136,126" fill="#ffffff"/>`;
      break;
    case 'clap':
      innerContent = `
  <circle cx="100" cy="100" r="66" fill="#f59e0b" stroke="#d97706" stroke-width="3"/>
  <!-- Two Hands Clapping -->
  <path d="M74 136 L94 86 C98 76 108 76 112 84 L118 100 L134 116 L122 136 Z" fill="#ffffff"/>
  <path d="M126 136 L106 86 C102 76 92 76 88 84 L82 100 L66 116 L78 136 Z" fill="#fde047" fill-opacity="0.8"/>
  <!-- Sparkles -->
  <line x1="100" y1="52" x2="100" y2="64" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>
  <line x1="78" y1="58" x2="84" y2="68" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>
  <line x1="122" y1="58" x2="116" y2="68" stroke="#ffffff" stroke-width="4" stroke-linecap="round"/>`;
      break;
    case 'highfive':
      innerContent = `
  <circle cx="100" cy="100" r="66" fill="#f59e0b" stroke="#d97706" stroke-width="3"/>
  <!-- Open Hand Palm -->
  <path d="M72 110 L70 82 C70 76 76 72 82 72 C88 72 90 76 90 82 L90 72 C90 66 96 62 102 62 C108 62 110 66 110 72 L110 68 C110 62 116 58 122 58 C128 58 130 62 130 68 L130 96 C130 120 114 140 92 140 C80 140 72 130 72 110 Z" fill="#ffffff"/>`;
      break;
    case 'peace':
      innerContent = `
  <circle cx="100" cy="100" r="66" fill="#3b82f6" stroke="#1d4ed8" stroke-width="3"/>
  <!-- Two Fingers V -->
  <path d="M84 140 L84 100 L84 56 C84 48 94 48 94 56 L94 92 L106 92 L106 56 C106 48 116 48 116 56 L116 108 C116 128 106 140 84 140 Z" fill="#ffffff"/>
  <ellipse cx="88" cy="116" rx="8" ry="12" fill="#dbeafe"/>`;
      break;
    case 'point':
      innerContent = `
  <circle cx="100" cy="100" r="66" fill="#10b981" stroke="#059669" stroke-width="3"/>
  <!-- Pointing Hand Up -->
  <path d="M92 144 L92 58 C92 50 104 50 104 58 L104 102 L112 102 C118 102 120 106 120 112 C120 118 114 122 120 126 C124 128 122 134 116 138 C110 144 98 144 92 144 Z" fill="#ffffff"/>`;
      break;
    case 'fist':
      innerContent = `
  <circle cx="100" cy="100" r="66" fill="#ef4444" stroke="#b91c1c" stroke-width="3"/>
  <!-- Clenched Fist -->
  <rect x="68" y="74" width="64" height="54" rx="16" fill="#ffffff"/>
  <rect x="60" y="86" width="20" height="34" rx="8" fill="#fee2e2"/>
  <line x1="84" y1="74" x2="84" y2="114" stroke="#fca5a5" stroke-width="3"/>
  <line x1="100" y1="74" x2="100" y2="114" stroke="#fca5a5" stroke-width="3"/>
  <line x1="116" y1="74" x2="116" y2="114" stroke="#fca5a5" stroke-width="3"/>`;
      break;

    // Standard Clean Yellow Emojis
    case 'e_happy':
      innerContent = `
  <circle cx="100" cy="100" r="66" fill="#facc15" stroke="#ca8a04" stroke-width="3"/>
  <!-- Smiling Eyes -->
  <circle cx="78" cy="84" r="8" fill="#1e293b"/><circle cx="122" cy="84" r="8" fill="#1e293b"/>
  <!-- Open Smiling Mouth -->
  <path d="M68 108 C68 136 132 136 132 108 Z" fill="#1e293b"/>
  <path d="M82 126 C88 120 112 120 118 126 Z" fill="#ef4444"/>`;
      break;
    case 'e_beam':
      innerContent = `
  <circle cx="100" cy="100" r="66" fill="#facc15" stroke="#ca8a04" stroke-width="3"/>
  <!-- Curved Happy Eyes -->
  <path d="M68 88 C74 76 86 76 92 88" stroke="#1e293b" stroke-width="5" stroke-linecap="round" fill="none"/>
  <path d="M108 88 C114 76 126 76 132 88" stroke="#1e293b" stroke-width="5" stroke-linecap="round" fill="none"/>
  <!-- Full Teeth Grin -->
  <path d="M68 106 C68 134 132 134 132 106 Z" fill="#ffffff" stroke="#1e293b" stroke-width="3"/>
  <line x1="68" y1="116" x2="132" y2="116" stroke="#1e293b" stroke-width="2"/>`;
      break;
    case 'e_joy':
      innerContent = `
  <circle cx="100" cy="100" r="66" fill="#facc15" stroke="#ca8a04" stroke-width="3"/>
  <!-- Squinted Laughing Eyes -->
  <path d="M68 84 L88 78 L68 72" stroke="#1e293b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
  <path d="M132 84 L112 78 L132 72" stroke="#1e293b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
  <!-- Big Laughing Open Mouth -->
  <path d="M68 98 C68 136 132 136 132 98 Z" fill="#1e293b"/>
  <!-- Blue Tears Streaming -->
  <path d="M52 86 C52 74 62 82 62 92 C62 100 52 100 52 86 Z" fill="#38bdf8"/>
  <path d="M148 86 C148 74 138 82 138 92 C138 100 148 100 148 86 Z" fill="#38bdf8"/>`;
      break;
    case 'e_rofl':
      innerContent = `
  <g transform="rotate(25 100 100)">
    <circle cx="100" cy="100" r="66" fill="#facc15" stroke="#ca8a04" stroke-width="3"/>
    <path d="M68 84 L88 78 L68 72" stroke="#1e293b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
    <path d="M132 84 L112 78 L132 72" stroke="#1e293b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
    <path d="M68 98 C68 136 132 136 132 98 Z" fill="#1e293b"/>
    <path d="M50 86 C50 74 60 82 60 92 C60 100 50 100 50 86 Z" fill="#38bdf8"/>
    <path d="M150 86 C150 74 140 82 140 92 C140 100 150 100 150 86 Z" fill="#38bdf8"/>
  </g>`;
      break;
    case 'e_heart_eyes':
      innerContent = `
  <circle cx="100" cy="100" r="66" fill="#facc15" stroke="#ca8a04" stroke-width="3"/>
  <!-- Left Heart Eye -->
  <path d="M80 92 C80 92 60 76 60 64 C60 56 66 50 74 50 C80 50 80 54 80 54 C80 54 80 50 86 50 C94 50 100 56 100 64 C100 76 80 92 80 92 Z" fill="#ef4444"/>
  <!-- Right Heart Eye -->
  <path d="M120 92 C120 92 100 76 100 64 C100 56 106 50 114 50 C120 50 120 54 120 54 C120 54 120 50 126 50 C134 50 140 56 140 64 C140 76 120 92 120 92 Z" fill="#ef4444"/>
  <!-- Open Smiling Mouth -->
  <path d="M74 112 C74 136 126 136 126 112 Z" fill="#1e293b"/>`;
      break;
    case 'e_star_eyes':
      innerContent = `
  <circle cx="100" cy="100" r="66" fill="#facc15" stroke="#ca8a04" stroke-width="3"/>
  <!-- Left Golden Star Eye -->
  <polygon points="76,62 80,74 92,74 82,82 86,94 76,86 66,94 70,82 60,74 72,74" fill="#ea580c"/>
  <!-- Right Golden Star Eye -->
  <polygon points="124,62 128,74 140,74 130,82 134,94 124,86 114,94 118,82 108,74 120,74" fill="#ea580c"/>
  <!-- Big Open Grin -->
  <path d="M72 110 C72 138 128 138 128 110 Z" fill="#1e293b"/>
  <rect x="84" y="110" width="32" height="6" fill="#ffffff"/>`;
      break;
    case 'e_wink':
      innerContent = `
  <circle cx="100" cy="100" r="66" fill="#facc15" stroke="#ca8a04" stroke-width="3"/>
  <!-- Left Open Eye -->
  <circle cx="76" cy="84" r="8" fill="#1e293b"/>
  <!-- Right Winking Eye Arc -->
  <path d="M112 84 C118 76 130 76 136 84" stroke="#1e293b" stroke-width="6" stroke-linecap="round" fill="none"/>
  <!-- Smirking Playful Smile -->
  <path d="M74 114 C90 128 122 124 130 110" stroke="#1e293b" stroke-width="5" stroke-linecap="round" fill="none"/>`;
      break;
    case 'e_cool':
      innerContent = `
  <circle cx="100" cy="100" r="66" fill="#facc15" stroke="#ca8a04" stroke-width="3"/>
  <!-- Dark Sunglasses Frame -->
  <path d="M52 74 L148 74 L142 100 C138 106 122 108 112 100 L100 86 L88 100 C78 108 62 106 58 100 Z" fill="#0f172a" stroke="#1e293b" stroke-width="2"/>
  <!-- Sunglasses White Glare Sheen -->
  <line x1="64" y1="80" x2="84" y2="98" stroke="#ffffff" stroke-width="3" stroke-linecap="round" stroke-opacity="0.6"/>
  <!-- Confident Half-Grin -->
  <path d="M82 126 C96 134 118 134 126 124" stroke="#1e293b" stroke-width="5" stroke-linecap="round" fill="none"/>`;
      break;
    case 'e_party':
      innerContent = `
  <circle cx="100" cy="100" r="66" fill="#facc15" stroke="#ca8a04" stroke-width="3"/>
  <!-- Party Cone Hat -->
  <polygon points="100,24 74,68 126,68" fill="#ec4899" stroke="#be185d" stroke-width="2"/>
  <circle cx="100" cy="22" r="5" fill="#facc15"/>
  <circle cx="76" cy="88" r="6" fill="#1e293b"/><circle cx="124" cy="88" r="6" fill="#1e293b"/>
  <!-- Party Horn Rolled in Mouth -->
  <polygon points="94,116 142,126 138,138 90,126" fill="#06b6d4"/>
  <ellipse cx="140" cy="132" rx="4" ry="8" fill="#ef4444"/>`;
      break;
    case 'e_think':
      innerContent = `
  <circle cx="100" cy="94" r="62" fill="#facc15" stroke="#ca8a04" stroke-width="3"/>
  <!-- Looking Up Eyes -->
  <circle cx="76" cy="74" r="7" fill="#1e293b"/><circle cx="120" cy="74" r="7" fill="#1e293b"/>
  <!-- Skeptical Pursed Mouth -->
  <line x1="84" y1="110" x2="114" y2="106" stroke="#1e293b" stroke-width="4" stroke-linecap="round"/>
  <!-- Hand Resting on Chin -->
  <path d="M72 160 C72 136 86 132 102 132 L116 132 C124 132 128 138 126 144 L114 160 Z" fill="#fde047" stroke="#ca8a04" stroke-width="2.5"/>`;
      break;
    case 'e_shush':
      innerContent = `
  <circle cx="100" cy="100" r="66" fill="#facc15" stroke="#ca8a04" stroke-width="3"/>
  <circle cx="76" cy="80" r="7" fill="#1e293b"/><circle cx="124" cy="80" r="7" fill="#1e293b"/>
  <!-- Shushing Finger in Front of Mouth -->
  <rect x="92" y="92" width="16" height="52" rx="8" fill="#fde047" stroke="#ca8a04" stroke-width="2"/>`;
      break;
    case 'e_mindblown':
      innerContent = `
  <circle cx="100" cy="116" r="54" fill="#facc15" stroke="#ca8a04" stroke-width="3"/>
  <!-- Exploding Cloud Mushroom Top -->
  <path d="M54 74 C42 60 60 38 80 44 C90 28 116 28 126 44 C144 38 158 58 148 74 C158 90 134 100 120 94 L80 94 C64 98 44 88 54 74 Z" fill="#f97316" stroke="#c2410c" stroke-width="2"/>
  <circle cx="80" cy="120" r="7" fill="#1e293b"/><circle cx="120" cy="120" r="7" fill="#1e293b"/>
  <ellipse cx="100" cy="144" rx="10" ry="14" fill="#1e293b"/>`;
      break;
    case 'e_zip':
      innerContent = `
  <circle cx="100" cy="100" r="66" fill="#facc15" stroke="#ca8a04" stroke-width="3"/>
  <circle cx="76" cy="84" r="8" fill="#1e293b"/><circle cx="124" cy="84" r="8" fill="#1e293b"/>
  <!-- Zipper Teeth Mouth -->
  <line x1="68" y1="120" x2="132" y2="120" stroke="#1e293b" stroke-width="4"/>
  <line x1="78" y1="114" x2="78" y2="126" stroke="#1e293b" stroke-width="3"/>
  <line x1="90" y1="114" x2="90" y2="126" stroke="#1e293b" stroke-width="3"/>
  <line x1="102" y1="114" x2="102" y2="126" stroke="#1e293b" stroke-width="3"/>
  <line x1="114" y1="114" x2="114" y2="126" stroke="#1e293b" stroke-width="3"/>
  <line x1="124" y1="114" x2="124" y2="126" stroke="#1e293b" stroke-width="3"/>`;
      break;
    case 'e_smirk':
      innerContent = `
  <circle cx="100" cy="100" r="66" fill="#facc15" stroke="#ca8a04" stroke-width="3"/>
  <!-- Side Glancing Eyes -->
  <ellipse cx="76" cy="82" rx="9" ry="6" fill="#1e293b"/><ellipse cx="124" cy="82" rx="9" ry="6" fill="#1e293b"/>
  <circle cx="80" cy="82" r="3.5" fill="#ffffff"/><circle cx="128" cy="82" r="3.5" fill="#ffffff"/>
  <!-- Half Smirking Lip Curve -->
  <path d="M78 122 C92 120 120 128 132 106" stroke="#1e293b" stroke-width="5" stroke-linecap="round" fill="none"/>`;
      break;
    case 'e_eyebrow':
      innerContent = `
  <circle cx="100" cy="100" r="66" fill="#facc15" stroke="#ca8a04" stroke-width="3"/>
  <!-- Raised Left Eyebrow -->
  <path d="M64 64 C72 54 84 54 92 66" stroke="#1e293b" stroke-width="5" stroke-linecap="round" fill="none"/>
  <!-- Normal Right Eyebrow -->
  <path d="M108 72 C116 70 128 70 136 74" stroke="#1e293b" stroke-width="4" stroke-linecap="round" fill="none"/>
  <circle cx="76" cy="86" r="9" fill="#1e293b"/><circle cx="124" cy="86" r="7" fill="#1e293b"/>
  <!-- Neutral Pursed Mouth -->
  <line x1="84" y1="124" x2="118" y2="120" stroke="#1e293b" stroke-width="4" stroke-linecap="round"/>`;
      break;
    case 'e_sad':
      innerContent = `
  <circle cx="100" cy="100" r="66" fill="#facc15" stroke="#ca8a04" stroke-width="3"/>
  <!-- Downcast Sad Eyes -->
  <ellipse cx="76" cy="84" rx="7" ry="9" fill="#1e293b"/><ellipse cx="124" cy="84" rx="7" ry="9" fill="#1e293b"/>
  <!-- Downward Turned Sad Mouth -->
  <path d="M74 130 C86 116 114 116 126 130" stroke="#1e293b" stroke-width="5" stroke-linecap="round" fill="none"/>`;
      break;
    case 'e_cry':
      innerContent = `
  <circle cx="100" cy="100" r="66" fill="#facc15" stroke="#ca8a04" stroke-width="3"/>
  <circle cx="76" cy="84" r="8" fill="#1e293b"/><circle cx="124" cy="84" r="8" fill="#1e293b"/>
  <!-- Blue Teardrop Running Down Cheek -->
  <path d="M68 96 C68 96 60 114 68 124 C76 134 84 122 84 114 C84 104 68 96 68 96 Z" fill="#38bdf8"/>
  <path d="M78 134 C88 124 112 124 122 134" stroke="#1e293b" stroke-width="5" stroke-linecap="round" fill="none"/>`;
      break;
    case 'e_scream':
      innerContent = `
  <!-- Elongated Blue/Yellow Shock Head -->
  <ellipse cx="100" cy="100" rx="58" ry="68" fill="#facc15" stroke="#0284c7" stroke-width="3"/>
  <!-- Pale Forehead Shock Wash -->
  <path d="M50 80 C50 50 150 50 150 80 Z" fill="#38bdf8" fill-opacity="0.5"/>
  <circle cx="74" cy="80" r="10" fill="#ffffff"/><circle cx="74" cy="80" r="4" fill="#1e293b"/>
  <circle cx="126" cy="80" r="10" fill="#ffffff"/><circle cx="126" cy="80" r="4" fill="#1e293b"/>
  <!-- Huge Oval Screaming Mouth -->
  <ellipse cx="100" cy="130" rx="18" ry="26" fill="#1e293b"/>`;
      break;
    case 'e_angry':
      innerContent = `
  <circle cx="100" cy="100" r="66" fill="#ef4444" stroke="#991b1b" stroke-width="3"/>
  <!-- V-Shaped Angry Brows -->
  <path d="M62 70 L92 84" stroke="#1e293b" stroke-width="7" stroke-linecap="round"/>
  <path d="M138 70 L108 84" stroke="#1e293b" stroke-width="7" stroke-linecap="round"/>
  <circle cx="76" cy="92" r="6" fill="#1e293b"/><circle cx="124" cy="92" r="6" fill="#1e293b"/>
  <!-- Frowning Mouth -->
  <path d="M76 130 C88 118 112 118 124 130" stroke="#1e293b" stroke-width="6" stroke-linecap="round" fill="none"/>`;
      break;
    case 'e_hot':
      innerContent = `
  <circle cx="100" cy="100" r="66" fill="#ea580c" stroke="#9a3412" stroke-width="3"/>
  <circle cx="76" cy="86" r="6" fill="#1e293b"/><circle cx="124" cy="86" r="6" fill="#1e293b"/>
  <!-- Sweat Droplet on Brow -->
  <path d="M136 60 C136 60 148 72 142 80 C136 86 128 82 128 76 C128 68 136 60 136 60 Z" fill="#38bdf8"/>
  <path d="M78 126 C90 134 110 134 122 126" stroke="#1e293b" stroke-width="4" stroke-linecap="round" fill="none"/>`;
      break;
    case 'e_cold':
      innerContent = `
  <circle cx="100" cy="100" r="66" fill="#0284c7" stroke="#0369a1" stroke-width="3"/>
  <!-- Chatter Teeth Mouth -->
  <rect x="74" y="116" width="52" height="18" rx="4" fill="#ffffff" stroke="#1e293b" stroke-width="2"/>
  <line x1="86" y1="116" x2="86" y2="134" stroke="#1e293b" stroke-width="2"/>
  <line x1="100" y1="116" x2="100" y2="134" stroke="#1e293b" stroke-width="2"/>
  <line x1="114" y1="116" x2="114" y2="134" stroke="#1e293b" stroke-width="2"/>
  <circle cx="76" cy="84" r="6" fill="#1e293b"/><circle cx="124" cy="84" r="6" fill="#1e293b"/>
  <!-- Icicles Hanging -->
  <polygon points="76,46 80,66 84,46" fill="#e0f2fe"/>
  <polygon points="116,46 120,66 124,46" fill="#e0f2fe"/>`;
      break;
    case 'e_mask':
      innerContent = `
  <circle cx="100" cy="100" r="66" fill="#facc15" stroke="#ca8a04" stroke-width="3"/>
  <circle cx="76" cy="74" r="7" fill="#1e293b"/><circle cx="124" cy="74" r="7" fill="#1e293b"/>
  <!-- White Surgical Mask Covering Mouth -->
  <rect x="60" y="94" width="80" height="48" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
  <line x1="60" y1="108" x2="140" y2="108" stroke="#cbd5e1" stroke-width="1.5"/>
  <line x1="60" y1="122" x2="140" y2="122" stroke="#cbd5e1" stroke-width="1.5"/>
  <!-- Ear Loops -->
  <path d="M60 102 L38 98" stroke="#ffffff" stroke-width="3"/>
  <path d="M140 102 L162 98" stroke="#ffffff" stroke-width="3"/>`;
      break;
    case 'e_sleep':
      innerContent = `
  <circle cx="100" cy="100" r="66" fill="#facc15" stroke="#ca8a04" stroke-width="3"/>
  <!-- Closed Sleeping Eyes -->
  <line x1="66" y1="88" x2="86" y2="88" stroke="#1e293b" stroke-width="4" stroke-linecap="round"/>
  <line x1="114" y1="88" x2="134" y2="88" stroke="#1e293b" stroke-width="4" stroke-linecap="round"/>
  <ellipse cx="100" cy="120" rx="10" ry="14" fill="#1e293b"/>
  <!-- ZZZ Floating Text -->
  <text x="132" y="60" fill="#3b82f6" font-family="sans-serif" font-size="20" font-weight="900">Z</text>
  <text x="146" y="44" fill="#3b82f6" font-family="sans-serif" font-size="14" font-weight="900">z</text>`;
      break;
    case 'e_money':
      innerContent = `
  <circle cx="100" cy="100" r="66" fill="#facc15" stroke="#ca8a04" stroke-width="3"/>
  <!-- Green Dollar Eyes -->
  <text x="68" y="88" fill="#16a34a" font-family="sans-serif" font-size="24" font-weight="900">$</text>
  <text x="114" y="88" fill="#16a34a" font-family="sans-serif" font-size="24" font-weight="900">$</text>
  <!-- Green Dollar Tongue Sticking Out -->
  <path d="M84 116 C84 134 116 134 116 116 Z" fill="#1e293b"/>
  <rect x="90" y="122" width="20" height="26" rx="4" fill="#22c55e" stroke="#15803d" stroke-width="1.5"/>
  <line x1="100" y1="126" x2="100" y2="144" stroke="#ffffff" stroke-width="2"/>`;
      break;
    case 'e_nerd':
      innerContent = `
  <circle cx="100" cy="100" r="66" fill="#facc15" stroke="#ca8a04" stroke-width="3"/>
  <!-- Black Glasses Frame -->
  <rect x="56" y="70" width="38" height="30" rx="6" fill="#ffffff" stroke="#1e293b" stroke-width="4"/>
  <rect x="106" y="70" width="38" height="30" rx="6" fill="#ffffff" stroke="#1e293b" stroke-width="4"/>
  <line x1="94" y1="82" x2="106" y2="82" stroke="#1e293b" stroke-width="5"/>
  <circle cx="75" cy="85" r="5" fill="#1e293b"/><circle cx="125" cy="85" r="5" fill="#1e293b"/>
  <!-- Buck Teeth Smile -->
  <path d="M82 120 C90 128 110 128 118 120" stroke="#1e293b" stroke-width="4" stroke-linecap="round" fill="none"/>
  <rect x="94" y="122" width="6" height="8" fill="#ffffff" stroke="#1e293b" stroke-width="1"/>
  <rect x="100" y="122" width="6" height="8" fill="#ffffff" stroke="#1e293b" stroke-width="1"/>`;
      break;
    case 'e_angel':
      innerContent = `
  <!-- Golden Halo Ring -->
  <ellipse cx="100" cy="30" rx="42" ry="12" fill="none" stroke="#facc15" stroke-width="6"/>
  <circle cx="100" cy="104" r="62" fill="#facc15" stroke="#ca8a04" stroke-width="3"/>
  <circle cx="76" cy="94" r="7" fill="#1e293b"/><circle cx="124" cy="94" r="7" fill="#1e293b"/>
  <path d="M78 126 C88 136 112 136 122 126" stroke="#1e293b" stroke-width="4" stroke-linecap="round" fill="none"/>`;
      break;
    case 'e_devil':
      innerContent = `
  <!-- Devil Horns -->
  <polygon points="62,54 52,24 82,46" fill="#7e22ce"/>
  <polygon points="138,54 148,24 118,46" fill="#7e22ce"/>
  <circle cx="100" cy="104" r="62" fill="#9333ea" stroke="#6b21a8" stroke-width="3"/>
  <!-- Angled Devil Brows -->
  <path d="M66 84 L88 94" stroke="#ffffff" stroke-width="5" stroke-linecap="round"/>
  <path d="M134 84 L112 94" stroke="#ffffff" stroke-width="5" stroke-linecap="round"/>
  <circle cx="78" cy="98" r="5" fill="#ffffff"/><circle cx="122" cy="98" r="5" fill="#ffffff"/>
  <path d="M78 130 C90 144 110 144 122 130" stroke="#ffffff" stroke-width="4" stroke-linecap="round" fill="none"/>`;
      break;
    case 'e_ghost':
      innerContent = `
  <!-- Ghost Body -->
  <path d="M100 36 C64 36 50 70 50 120 L50 162 L66 148 L84 162 L100 148 L116 162 L134 148 L150 162 L150 120 C150 70 136 36 100 36 Z" fill="#f8fafc" stroke="#cbd5e1" stroke-width="3"/>
  <ellipse cx="78" cy="88" rx="8" ry="12" fill="#1e293b"/>
  <ellipse cx="122" cy="88" rx="8" ry="12" fill="#1e293b"/>
  <ellipse cx="100" cy="116" rx="8" ry="12" fill="#1e293b"/>`;
      break;
    case 'e_alien':
      innerContent = `
  <!-- Alien Pear Shaped Head -->
  <path d="M100 32 C58 32 46 72 62 120 C74 156 90 168 100 168 C110 168 126 156 138 120 C154 72 142 32 100 32 Z" fill="#22c55e" stroke="#15803d" stroke-width="3"/>
  <!-- Huge Almond Eyes -->
  <ellipse cx="76" cy="92" rx="14" ry="26" transform="rotate(-30 76 92)" fill="#0f172a"/>
  <ellipse cx="124" cy="92" rx="14" ry="26" transform="rotate(30 124 92)" fill="#0f172a"/>
  <circle cx="72" cy="84" r="4" fill="#ffffff"/><circle cx="120" cy="84" r="4" fill="#ffffff"/>`;
      break;
    case 'e_robot':
      innerContent = `
  <!-- Antenna -->
  <line x1="100" y1="44" x2="100" y2="24" stroke="#64748b" stroke-width="4"/>
  <circle cx="100" cy="22" r="6" fill="#ef4444"/>
  <!-- Robot Square Head -->
  <rect x="52" y="44" width="96" height="96" rx="18" fill="#94a3b8" stroke="#475569" stroke-width="3"/>
  <!-- Square Yellow Eyes -->
  <rect x="68" y="70" width="22" height="22" rx="4" fill="#facc15" stroke="#1e293b" stroke-width="2"/>
  <rect x="110" y="70" width="22" height="22" rx="4" fill="#facc15" stroke="#1e293b" stroke-width="2"/>
  <!-- Grille Mouth -->
  <rect x="74" y="108" width="52" height="16" rx="4" fill="#0f172a"/>
  <line x1="84" y1="108" x2="84" y2="124" stroke="#ffffff" stroke-width="2"/>
  <line x1="94" y1="108" x2="94" y2="124" stroke="#ffffff" stroke-width="2"/>
  <line x1="106" y1="108" x2="106" y2="124" stroke="#ffffff" stroke-width="2"/>
  <line x1="116" y1="108" x2="116" y2="124" stroke="#ffffff" stroke-width="2"/>`;
      break;

    // Objects & Gamification (66-100)
    case 'obj_flame':
      innerContent = `
  <path d="M100 24 C100 24 132 64 132 108 C132 144 116 172 100 172 C84 172 68 144 68 108 C68 64 100 24 100 24 Z" fill="#ea580c"/>
  <path d="M100 78 C100 78 118 104 118 126 C118 146 108 160 100 160 C92 160 82 146 82 126 C82 104 100 78 100 78 Z" fill="#facc15"/>`;
      break;
    case 'obj_100':
      innerContent = `
  <rect x="36" y="52" width="128" height="96" rx="18" fill="#ffffff" stroke="#dc2626" stroke-width="4"/>
  <text x="46" y="112" fill="#dc2626" font-family="sans-serif" font-size="44" font-weight="900">100</text>
  <line x1="48" y1="126" x2="152" y2="126" stroke="#dc2626" stroke-width="6" stroke-linecap="round"/>
  <line x1="48" y1="136" x2="152" y2="136" stroke="#dc2626" stroke-width="4" stroke-linecap="round"/>`;
      break;
    case 'obj_wand':
      innerContent = `
  <!-- Diagonal Magic Wand -->
  <polygon points="56,156 134,78 144,88 66,166" fill="#1e293b" stroke="#0f172a" stroke-width="2"/>
  <polygon points="126,86 142,70 152,80 136,96" fill="#ffffff"/>
  <!-- Sparkles Star -->
  <polygon points="144,38 148,48 158,48 150,54 153,64 144,58 135,64 138,54 130,48 140,48" fill="#eab308"/>
  <circle cx="166" cy="68" r="4" fill="#a855f7"/><circle cx="118" cy="46" r="3" fill="#38bdf8"/>`;
      break;
    case 'obj_key':
      innerContent = `
  <circle cx="68" cy="100" r="32" fill="#f59e0b" stroke="#d97706" stroke-width="3"/>
  <circle cx="68" cy="100" r="14" fill="#ffffff"/>
  <!-- Key Shaft -->
  <rect x="94" y="93" width="62" height="14" rx="3" fill="#f59e0b" stroke="#d97706" stroke-width="2"/>
  <!-- Key Teeth -->
  <rect x="136" y="106" width="10" height="18" rx="2" fill="#f59e0b"/>
  <rect x="120" y="106" width="8" height="12" rx="2" fill="#f59e0b"/>`;
      break;
    case 'obj_gem':
      innerContent = `
  <polygon points="62,56 138,56 166,92 100,166 34,92" fill="#0284c7" stroke="#0369a1" stroke-width="3" stroke-linejoin="round"/>
  <!-- Facets -->
  <polygon points="80,56 120,56 136,92 64,92" fill="#38bdf8"/>
  <line x1="64" y1="92" x2="100" y2="166" stroke="#ffffff" stroke-width="2" stroke-opacity="0.6"/>
  <line x1="136" y1="92" x2="100" y2="166" stroke="#ffffff" stroke-width="2" stroke-opacity="0.6"/>`;
      break;
    case 'obj_party':
      innerContent = `
  <!-- Party Popper Cone -->
  <polygon points="46,154 84,76 116,108" fill="#ec4899" stroke="#be185d" stroke-width="2.5"/>
  <polygon points="46,154 58,130 94,130" fill="#facc15"/>
  <!-- Bursting Streamers -->
  <circle cx="120" cy="58" r="6" fill="#3b82f6"/>
  <circle cx="144" cy="74" r="5" fill="#10b981"/>
  <circle cx="156" cy="46" r="6" fill="#f59e0b"/>
  <line x1="98" y1="92" x2="138" y2="52" stroke="#a855f7" stroke-width="3" stroke-linecap="round"/>
  <line x1="108" y1="102" x2="162" y2="76" stroke="#ec4899" stroke-width="3" stroke-linecap="round"/>`;
      break;
    case 'obj_broken_heart':
      innerContent = `
  <path d="M100 166 C100 166 40 128 40 76 C40 48 62 34 84 34 C96 34 100 42 100 42 C100 42 104 34 116 34 C138 34 160 48 160 76 C160 128 100 166 100 166 Z" fill="#dc2626" stroke="#991b1b" stroke-width="3"/>
  <!-- Zigzag Fracture Split -->
  <polyline points="100,38 92,66 108,86 90,116 108,136 100,166" stroke="#ffffff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
      break;
    case 'obj_flame_heart':
      innerContent = `
  <!-- Outer Flames -->
  <path d="M100 24 C116 46 142 54 142 86 C142 120 100 148 100 148 C100 148 58 120 58 86 C58 54 84 46 100 24 Z" fill="#f97316"/>
  <!-- Center Crimson Heart -->
  <path d="M100 148 C100 148 68 122 68 86 C68 68 80 58 92 58 C100 58 100 64 100 64 C100 64 100 58 108 58 C120 58 132 68 132 86 C132 122 100 148 100 148 Z" fill="#dc2626"/>`;
      break;
    case 'obj_bulb':
      innerContent = `
  <!-- Lightbulb Glass -->
  <path d="M100 42 C74 42 60 62 60 84 C60 102 74 114 76 128 L124 128 C126 114 140 102 140 84 C140 62 126 42 100 42 Z" fill="#facc15" stroke="#eab308" stroke-width="3"/>
  <!-- Base Thread -->
  <rect x="80" y="132" width="40" height="8" rx="2" fill="#94a3b8"/>
  <rect x="84" y="142" width="32" height="8" rx="2" fill="#94a3b8"/>
  <ellipse cx="100" cy="152" rx="10" ry="4" fill="#475569"/>
  <!-- Glowing Idea Rays -->
  <line x1="100" y1="20" x2="100" y2="32" stroke="#f59e0b" stroke-width="4" stroke-linecap="round"/>
  <line x1="48" y1="48" x2="56" y2="56" stroke="#f59e0b" stroke-width="4" stroke-linecap="round"/>
  <line x1="152" y1="48" x2="144" y2="56" stroke="#f59e0b" stroke-width="4" stroke-linecap="round"/>`;
      break;
    case 'obj_target':
      innerContent = `
  <circle cx="100" cy="100" r="66" fill="#ffffff" stroke="#dc2626" stroke-width="12"/>
  <circle cx="100" cy="100" r="42" fill="#ffffff" stroke="#dc2626" stroke-width="12"/>
  <circle cx="100" cy="100" r="16" fill="#dc2626"/>
  <!-- Arrow Through Center -->
  <line x1="42" y1="42" x2="94" y2="94" stroke="#1e293b" stroke-width="5" stroke-linecap="round"/>
  <polygon points="36,36 48,38 38,48" fill="#1e293b"/>`;
      break;
    case 'obj_rocket':
      innerContent = `
  <!-- Rocket Body -->
  <path d="M100 32 C126 58 132 102 132 132 L68 132 C68 102 74 58 100 32 Z" fill="#f8fafc" stroke="#cbd5e1" stroke-width="3"/>
  <!-- Nose Cone -->
  <path d="M100 32 C114 46 122 66 124 82 L76 82 C78 66 86 46 100 32 Z" fill="#ef4444"/>
  <!-- Porthole Window -->
  <circle cx="100" cy="98" r="14" fill="#0284c7" stroke="#e0f2fe" stroke-width="3"/>
  <!-- Fins -->
  <polygon points="68,114 44,142 68,138" fill="#ef4444"/>
  <polygon points="132,114 156,142 132,138" fill="#ef4444"/>
  <!-- Exhaust Flame -->
  <polygon points="86,136 100,172 114,136" fill="#f97316"/>`;
      break;
    case 'obj_chart':
      innerContent = `
  <circle cx="100" cy="100" r="66" fill="#0f172a" stroke="#334155" stroke-width="3"/>
  <!-- Growing Bars -->
  <rect x="56" y="112" width="16" height="32" rx="3" fill="#3b82f6"/>
  <rect x="80" y="92" width="16" height="52" rx="3" fill="#3b82f6"/>
  <rect x="104" y="74" width="16" height="70" rx="3" fill="#10b981"/>
  <rect x="128" y="56" width="16" height="88" rx="3" fill="#10b981"/>
  <!-- Trendline with Arrow -->
  <path d="M60 102 L86 84 L110 66 L138 46" stroke="#22c55e" stroke-width="4" stroke-linecap="round" fill="none"/>
  <polygon points="144,42 134,44 140,52" fill="#22c55e"/>`;
      break;
    case 'obj_gift':
      innerContent = `
  <!-- Box Base -->
  <rect x="48" y="84" width="104" height="76" rx="8" fill="#e11d48" stroke="#be123c" stroke-width="2.5"/>
  <!-- Lid -->
  <rect x="42" y="68" width="116" height="20" rx="4" fill="#be123c"/>
  <!-- Golden Ribbon Wrap Vertical & Horizontal -->
  <rect x="94" y="68" width="12" height="92" fill="#facc15"/>
  <!-- Bow on Top -->
  <path d="M100 68 C80 50 68 62 88 68 Z" fill="#facc15"/>
  <path d="M100 68 C120 50 132 62 112 68 Z" fill="#facc15"/>`;
      break;
    case 'obj_play':
      innerContent = `
  <!-- YouTube Style Rounded Slate -->
  <rect x="36" y="54" width="128" height="92" rx="26" fill="#ef4444" stroke="#b91c1c" stroke-width="3"/>
  <!-- Centered White Play Triangle -->
  <polygon points="86,76 128,100 86,124" fill="#ffffff"/>`;
      break;
    case 'obj_clapper':
      innerContent = `
  <!-- Lower Board -->
  <rect x="40" y="86" width="120" height="78" rx="6" fill="#1e293b" stroke="#0f172a" stroke-width="3"/>
  <line x1="52" y1="112" x2="148" y2="112" stroke="#ffffff" stroke-width="3"/>
  <line x1="52" y1="134" x2="128" y2="134" stroke="#ffffff" stroke-width="3"/>
  <!-- Top Angled Clapper Stick -->
  <polygon points="40,54 156,36 160,54 44,72" fill="#1e293b" stroke="#0f172a" stroke-width="2"/>
  <polygon points="56,66 70,48 86,46 72,64" fill="#ffffff"/>
  <polygon points="96,62 110,44 126,42 112,60" fill="#ffffff"/>`;
      break;
    case 'obj_mic':
      innerContent = `
  <!-- Mic Head -->
  <rect x="80" y="42" width="40" height="60" rx="20" fill="#3b82f6" stroke="#1d4ed8" stroke-width="3"/>
  <line x1="80" y1="72" x2="120" y2="72" stroke="#ffffff" stroke-width="2"/>
  <!-- U-Bracket -->
  <path d="M68 76 C68 114 132 114 132 76" stroke="#475569" stroke-width="5" stroke-linecap="round" fill="none"/>
  <!-- Stand -->
  <line x1="100" y1="114" x2="100" y2="148" stroke="#475569" stroke-width="6"/>
  <rect x="74" y="148" width="52" height="12" rx="4" fill="#1e293b"/>`;
      break;
    case 'obj_camera':
      innerContent = `
  <rect x="40" y="62" width="120" height="88" rx="16" fill="#334155" stroke="#1e293b" stroke-width="3"/>
  <!-- Flash & Viewfinder -->
  <rect x="60" y="48" width="30" height="14" rx="3" fill="#1e293b"/>
  <circle cx="136" cy="78" r="5" fill="#facc15"/>
  <!-- Big Lens -->
  <circle cx="100" cy="106" r="30" fill="#0f172a" stroke="#64748b" stroke-width="4"/>
  <circle cx="100" cy="106" r="16" fill="#38bdf8"/>`;
      break;
    case 'obj_music':
      innerContent = `
  <circle cx="100" cy="100" r="66" fill="#8b5cf6" stroke="#6d28d9" stroke-width="3"/>
  <!-- Twin Notes with Beam -->
  <ellipse cx="78" cy="128" rx="14" ry="10" transform="rotate(-20 78 128)" fill="#ffffff"/>
  <ellipse cx="126" cy="116" rx="14" ry="10" transform="rotate(-20 126 116)" fill="#ffffff"/>
  <line x1="88" y1="124" x2="88" y2="64" stroke="#ffffff" stroke-width="6"/>
  <line x1="136" y1="112" x2="136" y2="52" stroke="#ffffff" stroke-width="6"/>
  <polygon points="85,64 139,52 139,66 85,78" fill="#ffffff"/>`;
      break;
    case 'obj_palette':
      innerContent = `
  <!-- Artist Palette Shape -->
  <path d="M100 42 C140 42 164 74 156 114 C150 144 126 158 98 158 C70 158 42 140 42 108 C42 74 68 42 100 42 Z" fill="#f59e0b" stroke="#b45309" stroke-width="3"/>
  <!-- Thumb Hole -->
  <circle cx="130" cy="126" r="10" fill="#ffffff"/>
  <!-- Paint Color Dots -->
  <circle cx="74" cy="80" r="8" fill="#ef4444"/>
  <circle cx="104" cy="68" r="8" fill="#3b82f6"/>
  <circle cx="132" cy="84" r="8" fill="#10b981"/>
  <circle cx="70" cy="114" r="8" fill="#8b5cf6"/>`;
      break;
    case 'obj_coins':
      innerContent = `
  <!-- Stack 1 -->
  <ellipse cx="76" cy="138" rx="26" ry="10" fill="#f59e0b" stroke="#b45309" stroke-width="2"/>
  <ellipse cx="76" cy="122" rx="26" ry="10" fill="#f59e0b" stroke="#b45309" stroke-width="2"/>
  <ellipse cx="76" cy="106" rx="26" ry="10" fill="#fbbf24" stroke="#b45309" stroke-width="2"/>
  <!-- Stack 2 Higher -->
  <ellipse cx="124" cy="142" rx="26" ry="10" fill="#f59e0b" stroke="#b45309" stroke-width="2"/>
  <ellipse cx="124" cy="126" rx="26" ry="10" fill="#f59e0b" stroke="#b45309" stroke-width="2"/>
  <ellipse cx="124" cy="110" rx="26" ry="10" fill="#f59e0b" stroke="#b45309" stroke-width="2"/>
  <ellipse cx="124" cy="94" rx="26" ry="10" fill="#fbbf24" stroke="#b45309" stroke-width="2"/>`;
      break;
    case 'ach_cup':
      innerContent = `
  <circle cx="100" cy="100" r="66" fill="#f59e0b" stroke="#d97706" stroke-width="3"/>
  <path d="M74 68 L126 68 L120 114 C120 126 110 134 100 134 C90 134 80 126 80 114 Z" fill="#ffffff"/>
  <rect x="94" y="134" width="12" height="16" fill="#ffffff"/>
  <rect x="76" y="150" width="48" height="10" rx="2" fill="#ffffff"/>`;
      break;
    case 'ach_levelup':
      innerContent = `
  <!-- Green Level Up Shield -->
  <path d="M100 28 L156 50 C156 110 130 148 100 168 C70 148 44 110 44 50 Z" fill="#10b981" stroke="#047857" stroke-width="3"/>
  <!-- Double Chevron Up -->
  <polyline points="72,112 100,84 128,112" stroke="#ffffff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
  <polyline points="72,132 100,104 128,132" stroke="#ffffff" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
      break;
    case 'ach_gamepad':
      innerContent = `
  <rect x="36" y="60" width="128" height="80" rx="28" fill="#3b82f6" stroke="#1d4ed8" stroke-width="3"/>
  <!-- D-Pad Cross -->
  <polygon points="62,94 70,94 70,86 78,86 78,94 86,94 86,102 78,102 78,110 70,110 70,102 62,102" fill="#ffffff"/>
  <!-- Buttons -->
  <circle cx="124" cy="92" r="5" fill="#facc15"/><circle cx="136" cy="104" r="5" fill="#ef4444"/>`;
      break;
    case 'ach_lightning':
      innerContent = `
  <circle cx="100" cy="100" r="66" fill="#facc15" stroke="#d97706" stroke-width="3"/>
  <polygon points="106,44 76,104 98,104 88,156 126,94 104,94" fill="#ffffff" stroke="#b45309" stroke-width="2"/>`;
      break;
    case 'ach_lock':
      innerContent = `
  <path d="M78 84 L78 62 C78 50 88 40 100 40 C112 40 122 50 122 62 L122 84" stroke="#64748b" stroke-width="10" stroke-linecap="round" fill="none"/>
  <rect x="66" y="84" width="68" height="60" rx="12" fill="#f59e0b" stroke="#d97706" stroke-width="3"/>
  <circle cx="100" cy="110" r="6" fill="#1e293b"/>
  <polygon points="98,110 102,110 104,124 96,124" fill="#1e293b"/>`;
      break;
    case 'ach_unlock':
      innerContent = `
  <path d="M78 62 C78 50 88 40 100 40 C112 40 122 50 122 62 L122 72" stroke="#64748b" stroke-width="10" stroke-linecap="round" fill="none"/>
  <rect x="66" y="84" width="68" height="60" rx="12" fill="#94a3b8" stroke="#475569" stroke-width="3"/>
  <circle cx="100" cy="110" r="6" fill="#1e293b"/>
  <polygon points="98,110 102,110 104,124 96,124" fill="#1e293b"/>`;
      break;
    case 'ach_compass':
      innerContent = `
  <circle cx="100" cy="100" r="66" fill="#0284c7" stroke="#0369a1" stroke-width="3"/>
  <circle cx="100" cy="100" r="54" fill="#0f172a" stroke="#ffffff" stroke-width="2"/>
  <!-- Compass Needle -->
  <polygon points="100,56 112,100 100,94 88,100" fill="#ef4444"/>
  <polygon points="100,144 112,100 100,106 88,100" fill="#ffffff"/>
  <circle cx="100" cy="100" r="4" fill="#eab308"/>`;
      break;
    case 'ach_hourglass':
    case 'ach_hourglass_done':
      const sandColor = code === 'ach_hourglass' ? '#f59e0b' : '#22c55e';
      innerContent = `
  <rect x="64" y="38" width="72" height="12" rx="3" fill="#64748b"/>
  <rect x="64" y="150" width="72" height="12" rx="3" fill="#64748b"/>
  <!-- Glass Bulbs -->
  <path d="M74 50 L126 50 L106 100 L126 150 L74 150 L94 100 Z" fill="#e0f2fe" stroke="#64748b" stroke-width="2"/>
  <!-- Sand -->
  <polygon points="84,56 116,56 100,96" fill="${sandColor}"/>
  <polygon points="80,146 120,146 100,120" fill="${sandColor}"/>`;
      break;
    case 'ach_booster':
      innerContent = `
  <circle cx="100" cy="100" r="66" fill="#dc2626" stroke="#991b1b" stroke-width="3"/>
  <text x="60" y="90" fill="#facc15" font-family="sans-serif" font-size="20" font-weight="900">NITRO</text>
  <path d="M82 104 L114 104 L102 142 L130 100 L110 100 L122 74 Z" fill="#ffffff"/>`;
      break;
    case 'ach_rainbow':
      innerContent = `
  <circle cx="100" cy="100" r="66" fill="#38bdf8" stroke="#0284c7" stroke-width="3"/>
  <!-- Concentric Rainbow Arcs -->
  <path d="M46 128 A54 54 0 0 1 154 128" stroke="#ef4444" stroke-width="8" stroke-linecap="round" fill="none"/>
  <path d="M54 128 A46 46 0 0 1 146 128" stroke="#f59e0b" stroke-width="8" stroke-linecap="round" fill="none"/>
  <path d="M62 128 A38 38 0 0 1 138 128" stroke="#22c55e" stroke-width="8" stroke-linecap="round" fill="none"/>
  <path d="M70 128 A30 30 0 0 1 130 128" stroke="#3b82f6" stroke-width="8" stroke-linecap="round" fill="none"/>`;
      break;
    case 'ach_clover':
      innerContent = `
  <circle cx="100" cy="100" r="66" fill="#16a34a" stroke="#14532d" stroke-width="3"/>
  <!-- 4 Heart Shaped Leaves -->
  <path d="M100 96 C88 80 88 64 100 64 C112 64 112 80 100 96 Z" fill="#86efac"/>
  <path d="M100 104 C88 120 88 136 100 136 C112 136 112 120 100 104 Z" fill="#86efac"/>
  <path d="M96 100 C80 88 64 88 64 100 C64 112 80 112 96 100 Z" fill="#86efac"/>
  <path d="M104 100 C120 88 136 88 136 100 C136 112 120 112 104 100 Z" fill="#86efac"/>
  <!-- Stem -->
  <path d="M100 104 Q90 148 114 156" stroke="#ffffff" stroke-width="4" stroke-linecap="round" fill="none"/>`;
      break;
    case 'ach_horseshoe':
      innerContent = `
  <!-- Golden Horseshoe Shape -->
  <path d="M68 64 L68 112 C68 144 132 144 132 112 L132 64 L114 64 L114 110 C114 126 86 126 86 110 L86 64 Z" fill="#f59e0b" stroke="#b45309" stroke-width="3"/>
  <!-- Nail Holes -->
  <circle cx="76" cy="80" r="3" fill="#1e293b"/><circle cx="76" cy="98" r="3" fill="#1e293b"/><circle cx="76" cy="116" r="3" fill="#1e293b"/>
  <circle cx="124" cy="80" r="3" fill="#1e293b"/><circle cx="124" cy="98" r="3" fill="#1e293b"/><circle cx="124" cy="116" r="3" fill="#1e293b"/>`;
      break;
    case 'ach_starburst':
      innerContent = `
  <!-- 16-Point Golden Starburst -->
  <polygon points="100,28 118,48 144,38 148,64 172,72 160,96 172,120 148,128 144,154 118,144 100,164 82,144 56,154 52,128 28,120 40,96 28,72 52,64 56,38 82,48" fill="#f59e0b" stroke="#b45309" stroke-width="2"/>
  <circle cx="100" cy="96" r="38" fill="#ffffff" stroke="#b45309" stroke-width="2"/>
  <!-- Five-pointed star in middle -->
  <polygon points="100,74 106,88 122,88 109,98 114,112 100,103 86,112 91,98 78,88 94,88" fill="#f59e0b"/>`;
      break;
    case 'ach_infinity':
      innerContent = `
  <circle cx="100" cy="100" r="66" fill="#4f46e5" stroke="#3730a3" stroke-width="3"/>
  <!-- Infinity Figure 8 Curve -->
  <path d="M72 100 C54 80 54 120 72 100 C90 80 110 120 128 100 C146 80 146 120 128 100 C110 80 90 120 72 100 Z" stroke="#ffffff" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
      break;
    default:
      innerContent = `<circle cx="100" cy="100" r="60" fill="${item.fill}"/>`;
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">${innerContent}
</svg>`;
}

// Build array for 16 to 100
const generatedList = EXTENDED_ITEMS.map(item => ({
  id: `badge-emoji-${item.id.padStart(2, '0')}`,
  title: item.title,
  category: 'Badges & Emojis',
  pack: 'Badges & Emojis',
  tags: item.tags,
  svgCode: renderItemSvg(item)
}));

const all100Items = [
  ...ITEMS.map(i => ({ ...i, category: 'Badges & Emojis', pack: 'Badges & Emojis' })),
  ...generatedList
];

console.log('Total Generated Badges & Emojis:', all100Items.length);

const outputContent = `// Iconderry 3D Badges, Emojis & Creator Mega Pack
// 100 High-Quality, Normal/Clean Vector Badges, Emojis & Creator Icons (Zero Neon Glow)
export const BADGES_EMOJIS_ELEMENTS = ${JSON.stringify(all100Items, null, 2)};
`;

const outputPath = path.resolve(__dirname, '../src/badgesEmojisData.js');
fs.writeFileSync(outputPath, outputContent, 'utf8');
console.log('SUCCESS: Written', all100Items.length, 'items to', outputPath);
