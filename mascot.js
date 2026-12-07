// Kara — Interactive 3D-Shaded AI Mascot for Kariantara 2.0
// Features: 3D specular shading, floating animation, cursor eye-tracking, blinking, and state reactions

export function renderMascotSVG({ size = 132, mood = 'happy', idPrefix = 'kara' } = {}) {
  const eyeColor = mood === 'celebrate' ? '#4ADE80' : mood === 'thinking' ? '#60A5FA' : '#FDB800';
  const mouthPath =
    mood === 'celebrate'
      ? 'M 88 103 Q 100 116 112 103'
      : mood === 'thinking'
      ? 'M 93 106 Q 100 104 107 106'
      : 'M 90 103 Q 100 112 110 103';

  return `
  <svg class="kara-svg kara-mood-${mood}" width="${size}" height="${size}" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <!-- 3D Ceramic White Head Gradient -->
      <radialGradient id="${idPrefix}-white3d" cx="35%" cy="28%" r="72%">
        <stop offset="0%" stop-color="#FFFFFF" />
        <stop offset="55%" stop-color="#EEF4FF" />
        <stop offset="100%" stop-color="#C7D7F6" />
      </radialGradient>
      <!-- 3D Royal Blue Body Gradient -->
      <radialGradient id="${idPrefix}-blue3d" cx="32%" cy="24%" r="75%">
        <stop offset="0%" stop-color="#3B82F6" />
        <stop offset="48%" stop-color="#1E3993" />
        <stop offset="100%" stop-color="#091847" />
      </radialGradient>
      <!-- Dark Sapphire Glass Visor -->
      <linearGradient id="${idPrefix}-visor" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#0F172A" />
        <stop offset="55%" stop-color="#112255" />
        <stop offset="100%" stop-color="#050B1E" />
      </linearGradient>
      <!-- Gold Accent 3D -->
      <radialGradient id="${idPrefix}-gold3d" cx="30%" cy="30%" r="70%">
        <stop offset="0%" stop-color="#FFF3B0" />
        <stop offset="50%" stop-color="#FDB800" />
        <stop offset="100%" stop-color="#B45309" />
      </radialGradient>
      <!-- Soft Eye Glow -->
      <filter id="${idPrefix}-glow" x="-40%" y="-40%" width="180%" height="180%">
        <feGaussianBlur stdDeviation="3.2" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
      <!-- Soft Ground Shadow -->
      <radialGradient id="${idPrefix}-shadow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#0B1F5C" stop-opacity="0.28" />
        <stop offset="100%" stop-color="#0B1F5C" stop-opacity="0" />
      </radialGradient>
    </defs>

    <!-- Floating Ground Shadow -->
    <ellipse class="kara-shadow" cx="100" cy="184" rx="44" ry="9" fill="url(#${idPrefix}-shadow)" />

    <g class="kara-float">
      <!-- Orbiting Golden AI Ring (Back) -->
      <path d="M 30 105 C 24 85, 62 68, 100 66 C 138 64, 176 76, 170 96" stroke="url(#${idPrefix}-gold3d)" stroke-width="2.5" stroke-dasharray="5 5" opacity="0.55" fill="none" />

      <!-- Floating Sparkle Star Top-Right -->
      <g class="kara-sparkle" filter="url(#${idPrefix}-glow)">
        <path d="M162 28 L165.5 38.5 L176 42 L165.5 45.5 L162 56 L158.5 45.5 L148 42 L158.5 38.5 Z" fill="url(#${idPrefix}-gold3d)" />
      </g>
      <circle cx="38" cy="48" r="4" fill="url(#${idPrefix}-gold3d)" opacity="0.85" />

      <!-- Torso / Floating Capsule Body -->
      <path d="M 68 128 C 68 118, 132 118, 132 128 L 126 154 C 122 167, 78 167, 74 154 Z" fill="url(#${idPrefix}-blue3d)" />
      <!-- Chest Core Emblem -->
      <rect x="86" y="133" width="28" height="14" rx="7" fill="#0B1F5C" opacity="0.6" />
      <circle cx="100" cy="140" r="4.5" fill="url(#${idPrefix}-gold3d)" filter="url(#${idPrefix}-glow)" />

      <!-- Left & Right 3D Floating Hands -->
      <ellipse cx="52" cy="136" rx="11" ry="15" transform="rotate(24 52 136)" fill="url(#${idPrefix}-white3d)" />
      <g class="kara-wave-hand">
        <ellipse cx="150" cy="120" rx="11" ry="16" transform="rotate(-32 150 120)" fill="url(#${idPrefix}-white3d)" />
        <ellipse cx="147" cy="115" rx="4" ry="7" transform="rotate(-32 147 115)" fill="#FFFFFF" opacity="0.7" />
      </g>

      <!-- Ear Pods (Royal Blue 3D) -->
      <rect x="35" y="72" width="16" height="34" rx="8" fill="url(#${idPrefix}-blue3d)" />
      <rect x="149" y="72" width="16" height="34" rx="8" fill="url(#${idPrefix}-blue3d)" />
      <rect x="38" y="81" width="4" height="16" rx="2" fill="url(#${idPrefix}-gold3d)" />
      <rect x="158" y="81" width="4" height="16" rx="2" fill="url(#${idPrefix}-gold3d)" />

      <!-- Antenna Crown -->
      <rect x="97" y="28" width="6" height="18" rx="3" fill="url(#${idPrefix}-blue3d)" />
      <circle cx="100" cy="24" r="8" fill="url(#${idPrefix}-gold3d)" filter="url(#${idPrefix}-glow)" />
      <circle cx="97.5" cy="21.5" r="2.5" fill="#FFFFFF" opacity="0.85" />

      <!-- Main 3D Rounded Head -->
      <rect x="44" y="42" width="112" height="84" rx="40" fill="url(#${idPrefix}-white3d)" />
      <!-- Top Specular Highlight on Head -->
      <ellipse cx="86" cy="54" rx="32" ry="9" fill="#FFFFFF" opacity="0.82" />

      <!-- Dark Sapphire Glass Visor -->
      <rect x="55" y="56" width="90" height="60" rx="28" fill="url(#${idPrefix}-visor)" />
      <!-- Glass Diagonal Reflection -->
      <path d="M 68 62 C 82 59, 102 60, 118 65 C 102 69, 80 71, 64 78 C 63 70, 64 64, 68 62 Z" fill="#FFFFFF" opacity="0.16" />

      <!-- Interactive Eyes Group (tracks cursor!) -->
      <g class="kara-eyes" filter="url(#${idPrefix}-glow)">
        <rect class="kara-eye" x="74" y="76" width="14" height="18" rx="7" fill="${eyeColor}" />
        <rect class="kara-eye" x="112" y="76" width="14" height="18" rx="7" fill="${eyeColor}" />
        <!-- Specular Eye Catchlights -->
        <circle cx="78.5" cy="81" r="2.6" fill="#FFFFFF" opacity="0.9" />
        <circle cx="116.5" cy="81" r="2.6" fill="#FFFFFF" opacity="0.9" />
      </g>

      <!-- Expressive Smile -->
      <path d="${mouthPath}" stroke="${eyeColor}" stroke-width="3.2" stroke-linecap="round" fill="none" filter="url(#${idPrefix}-glow)" />

      <!-- Subtle Blush Cheeks -->
      <ellipse cx="67" cy="98" rx="5.5" ry="3" fill="#60A5FA" opacity="0.35" />
      <ellipse cx="133" cy="98" rx="5.5" ry="3" fill="#60A5FA" opacity="0.35" />
    </g>
  </svg>
  `;
}

// Smooth eye-tracking across all rendered Kara mascots
export function initMascotEyeTracking() {
  window.addEventListener('pointermove', (e) => {
    const eyes = document.querySelectorAll('.kara-eyes');
    if (!eyes.length) return;
    const nx = (e.clientX / window.innerWidth - 0.5) * 2; // -1 to 1
    const ny = (e.clientY / window.innerHeight - 0.5) * 2;
    const tx = (nx * 4.5).toFixed(2);
    const ty = (ny * 3.2).toFixed(2);
    eyes.forEach((g) => {
      g.style.transform = `translate(${tx}px, ${ty}px)`;
    });
  });
}
