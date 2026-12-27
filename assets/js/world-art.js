// Museum-grade 2D Editorial Biblical Art & Articulated Character Rig Library
// Exact Palette:
// Cream #F8F5F0 | Warm White #FFFDF9 | Deep Blue #253B4D | Slate Blue #607D8B
// Sage #A7B7A2 | Soft Gold #D8B36A | Muted Terracotta #B97863 | Warm Grey #77716B | Soft Black #202124
(function () {
  const PAL = {
    cream: "#F8F5F0",
    warmWhite: "#FFFDF9",
    deepBlue: "#253B4D",
    slateBlue: "#607D8B",
    sage: "#A7B7A2",
    softGold: "#D8B36A",
    terracotta: "#B97863",
    warmGrey: "#77716B",
    softBlack: "#202124",
    skinLight: "#D1A98B",
    skinMid: "#B88B6D",
    skinShadow: "#8B644D",
    plasterLight: "#F3EDE3",
    plasterMid: "#DFD5C5",
    plasterShade: "#B6A896",
    woodDark: "#534137",
    woodMid: "#745B4B",
    oliveDark: "#5A6B5C",
    oliveDeep: "#3C4B44",
    blueDark: "#1B2C3A",
    blueMid: "#355066",
  };

  function sharedDefs(prefix = "g") {
    return `
      <defs>
        <filter id="${prefix}-soft-glow" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="14" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="${prefix}-strong-glow" x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="28" result="b1" />
          <feGaussianBlur stdDeviation="10" result="b2" />
          <feMerge>
            <feMergeNode in="b1" />
            <feMergeNode in="b2" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="${prefix}-fg-blur" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
        <filter id="${prefix}-shadow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="10" stdDeviation="10" flood-color="#202124" flood-opacity="0.28" />
        </filter>

        <!-- Warm golden interior / lamp glow -->
        <radialGradient id="${prefix}-warm-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#FFFDF9" stop-opacity="0.98" />
          <stop offset="32%" stop-color="#D8B36A" stop-opacity="0.78" />
          <stop offset="68%" stop-color="#B97863" stop-opacity="0.28" />
          <stop offset="100%" stop-color="#D8B36A" stop-opacity="0" />
        </radialGradient>

        <!-- Soft sunlit wall plaster gradient -->
        <linearGradient id="${prefix}-wall-warm" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#F8F5F0" />
          <stop offset="55%" stop-color="#E4DAC9" />
          <stop offset="100%" stop-color="#C4B49F" />
        </linearGradient>

        <!-- Shaded wall plaster gradient -->
        <linearGradient id="${prefix}-wall-shade" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#C9BAA6" />
          <stop offset="100%" stop-color="#8C7E70" />
        </linearGradient>

        <!-- Father deep-blue mantle gradient -->
        <linearGradient id="${prefix}-father-cloak" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#365369" />
          <stop offset="48%" stop-color="#253B4D" />
          <stop offset="100%" stop-color="#192936" />
        </linearGradient>

        <!-- Son clean cream tunic gradient -->
        <linearGradient id="${prefix}-son-tunic" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#FFFDF9" />
          <stop offset="62%" stop-color="#EBE4D6" />
          <stop offset="100%" stop-color="#C9BDA9" />
        </linearGradient>

        <!-- Son worn dusty tunic gradient -->
        <linearGradient id="${prefix}-son-tunic-worn" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#ADA69C" />
          <stop offset="55%" stop-color="#827B74" />
          <stop offset="100%" stop-color="#5B5957" />
        </linearGradient>

        <!-- Son sage cloak gradient -->
        <linearGradient id="${prefix}-son-cloak" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#B9C7B4" />
          <stop offset="55%" stop-color="#96A891" />
          <stop offset="100%" stop-color="#6A7C6A" />
        </linearGradient>

        <!-- Son worn slate cloak gradient -->
        <linearGradient id="${prefix}-son-cloak-worn" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#768791" />
          <stop offset="55%" stop-color="#536571" />
          <stop offset="100%" stop-color="#344552" />
        </linearGradient>
      </defs>
    `;
  }

  // Sculptural gnarled ancient Judean olive tree
  function oliveTree({ x = 0, y = 0, scale = 1, flip = 1, shade = "warm", id = "" }) {
    const c1 = shade === "cold" ? "#475B66" : shade === "dawn" ? "#9EB29A" : "#A7B7A2";
    const c2 = shade === "cold" ? "#344652" : shade === "dawn" ? "#778B78" : "#7E907C";
    const c3 = shade === "cold" ? "#223340" : shade === "dawn" ? "#4D5F54" : "#556657";
    const trunk = shade === "cold" ? "#2D3840" : "#5E4F45";
    const trunkHi = shade === "cold" ? "#495863" : "#877363";
    const rim = shade === "dawn" ? "#D8B36A" : shade === "warm" ? "#E2C383" : "#7A93A1";

    return `
      <g ${id ? `id="${id}"` : ""} transform="translate(${x}, ${y}) scale(${scale * flip}, ${scale})">
        <!-- Ground soft shadow -->
        <ellipse cx="10" cy="4" rx="95" ry="18" fill="#202124" opacity="0.22" />
        <!-- Gnarled sculptural trunk -->
        <path d="M-24 6 C-22 -42 -12 -98 -28 -155 C-36 -184 -62 -208 -86 -225 L-74 -235 C-45 -216 -18 -196 -8 -166 C-2 -194 12 -224 44 -244 L54 -232 C28 -212 16 -182 14 -148 C18 -96 28 -42 32 6 Z" fill="${trunk}" />
        <path d="M-12 4 C-11 -45 -4 -98 -16 -150 C-19 -166 -38 -190 -58 -210" fill="none" stroke="${trunkHi}" stroke-width="5" stroke-linecap="round" opacity="0.65" />
        <path d="M6 -20 C8 -75 10 -128 18 -175 C24 -198 34 -216 48 -230" fill="none" stroke="${trunkHi}" stroke-width="3.5" stroke-linecap="round" opacity="0.55" />
        <!-- Layered painterly foliage clouds -->
        <g class="olive-canopy">
          <ellipse cx="-68" cy="-248" rx="74" ry="44" fill="${c3}" />
          <ellipse cx="48" cy="-254" rx="78" ry="48" fill="${c3}" />
          <ellipse cx="-8" cy="-282" rx="94" ry="56" fill="${c2}" />
          <ellipse cx="-52" cy="-264" rx="64" ry="38" fill="${c2}" />
          <ellipse cx="56" cy="-272" rx="62" ry="38" fill="${c1}" />
          <ellipse cx="-4" cy="-302" rx="76" ry="42" fill="${c1}" />
          <!-- Rim highlight along upper sunlit foliage -->
          <path d="M-74 -304 C-32 -346 38 -346 84 -304 C56 -324 -36 -324 -74 -304 Z" fill="${rim}" opacity="0.46" />
          <path d="M22 -296 C58 -314 96 -298 112 -274 C88 -290 52 -294 22 -296 Z" fill="${rim}" opacity="0.38" />
        </g>
      </g>
    `;
  }

  // Foreground out-of-focus silhouette olive branch for depth parallax
  function foregroundBranch({ id = "fg-branch", side = "left", y = 120, color = "#253B4D", opacity = 0.72 }) {
    const isRight = side === "right";
    const tx = isRight ? 1080 : 0;
    const sx = isRight ? -1 : 1;
    return `
      <g id="${id}" opacity="${opacity}">
        <g transform="translate(${tx}, ${y}) scale(${sx}, 1)">
          <path d="M-30 40 C65 18 158 58 265 92 C310 106 355 112 395 104" fill="none" stroke="${color}" stroke-width="10" stroke-linecap="round" />
          <path d="M110 42 C145 8 188 -12 242 -16" fill="none" stroke="${color}" stroke-width="6" stroke-linecap="round" />
          <path d="M210 74 C248 116 286 146 335 162" fill="none" stroke="${color}" stroke-width="5" stroke-linecap="round" />
          <!-- Delicate elongated olive leaves -->
          <ellipse cx="75" cy="18" rx="34" ry="11" transform="rotate(-24 75 18)" fill="${color}" />
          <ellipse cx="142" cy="68" rx="38" ry="12" transform="rotate(28 142 68)" fill="${color}" />
          <ellipse cx="184" cy="12" rx="36" ry="11" transform="rotate(-32 184 12)" fill="${color}" />
          <ellipse cx="235" cy="-14" rx="32" ry="10" transform="rotate(-12 235 -14)" fill="${color}" />
          <ellipse cx="268" cy="66" rx="38" ry="11" transform="rotate(-16 268 66)" fill="${color}" />
          <ellipse cx="328" cy="108" rx="34" ry="10" transform="rotate(14 328 108)" fill="${color}" />
          <ellipse cx="294" cy="148" rx="34" ry="10" transform="rotate(34 294 148)" fill="${color}" />
          <ellipse cx="386" cy="96" rx="30" ry="9" transform="rotate(-8 386 96)" fill="${color}" />
        </g>
      </g>
    `;
  }

  // Iconic Consistent Father's House (Ancient Judean plaster-stone home with glowing arched doorway)
  function fathersHouse({
    x = 540,
    y = 1040,
    scale = 1,
    prefix = "g",
    doorOpen = false,
    doorId = "house-door-leaf",
    glowOpacity = 0.9,
    nightWarmth = false,
  }) {
    const wallFill = nightWarmth ? "#D7C9B4" : `url(#${prefix}-wall-warm)`;
    const sideFill = nightWarmth ? "#8E7E6D" : `url(#${prefix}-wall-shade)`;
    return `
      <g transform="translate(${x}, ${y}) scale(${scale})">
        <!-- Soft foundation shadow -->
        <ellipse cx="0" cy="14" rx="280" ry="30" fill="#202124" opacity="0.28" />

        <!-- Right recessed annex / courtyard wall -->
        <polygon points="140,-185 268,-178 268,6 140,6" fill="${sideFill}" />
        <rect x="136" y="-192" width="136" height="12" rx="3" fill="#B6A58F" />
        <!-- Roof timber beam ends -->
        <g fill="#5E4A3E">
          <rect x="155" y="-175" width="14" height="8" rx="2" />
          <rect x="190" y="-175" width="14" height="8" rx="2" />
          <rect x="225" y="-175" width="14" height="8" rx="2" />
        </g>

        <!-- Main dignified house facade -->
        <path d="M-215 8 L-215 -262 C-215 -270 -208 -274 -200 -274 L148 -274 C156 -274 162 -268 162 -260 L162 8 Z" fill="${wallFill}" />
        <!-- Subtle architectural stone plaster texture shadows -->
        <rect x="-220" y="-282" width="388" height="16" rx="4" fill="#EDE5D8" />
        <rect x="-220" y="-268" width="388" height="7" fill="#C2B19B" opacity="0.65" />
        <g fill="#5E4A3E">
          <rect x="-185" y="-254" width="16" height="9" rx="2" />
          <rect x="-125" y="-254" width="16" height="9" rx="2" />
          <rect x="-65" y="-254" width="16" height="9" rx="2" />
          <rect x="-5" y="-254" width="16" height="9" rx="2" />
          <rect x="55" y="-254" width="16" height="9" rx="2" />
          <rect x="115" y="-254" width="16" height="9" rx="2" />
        </g>

        <!-- Left shadowed wall bevel for 3D architectural depth -->
        <polygon points="-215,-272 -246,-258 -246,8 -215,8" fill="${sideFill}" />

        <!-- Small glowing arched upper window -->
        <g transform="translate(-128, -162)">
          <path d="M-24 26 L-24 -8 C-24 -24 -13 -34 0 -34 C13 -34 24 -24 24 -8 L24 26 Z" fill="#5E4A3E" />
          <path d="M-19 22 L-19 -6 C-19 -19 -10 -28 0 -28 C10 -28 19 -19 19 -6 L19 22 Z" fill="#D8B36A" opacity="${glowOpacity}" />
          <circle cx="0" cy="2" r="34" fill="url(#${prefix}-warm-glow)" opacity="${glowOpacity * 0.65}" />
          <line x1="0" y1="-28" x2="0" y2="22" stroke="#5E4A3E" stroke-width="3.5" />
          <line x1="-19" y1="0" x2="19" y2="0" stroke="#5E4A3E" stroke-width="3.5" />
          <rect x="-28" y="22" width="56" height="8" rx="2" fill="#C9BAA5" />
        </g>

        <!-- Warm light spill onto stone threshold steps -->
        <polygon points="-44,8 76,8 148,78 -116,78" fill="url(#${prefix}-warm-glow)" opacity="${glowOpacity * 0.72}" />

        <!-- Arched Main Doorway Frame -->
        <g transform="translate(16, 8)">
          <!-- Stone arch voussoir surround -->
          <path d="M-64 0 L-64 -144 C-64 -188 -36 -214 0 -214 C36 -214 64 -188 64 -144 L64 0 Z" fill="#C4B39D" />
          <!-- Warm golden lit interior behind doorway -->
          <path d="M-52 0 L-52 -140 C-52 -176 -29 -198 0 -198 C29 -198 52 -176 52 -140 L52 0 Z" fill="#3B2B22" />
          <path d="M-52 0 L-52 -140 C-52 -176 -29 -198 0 -198 C29 -198 52 -176 52 -140 L52 0 Z" fill="url(#${prefix}-warm-glow)" opacity="${glowOpacity}" />
          <ellipse cx="0" cy="-96" rx="120" ry="135" fill="url(#${prefix}-warm-glow)" opacity="${glowOpacity * 0.65}" />

          <!-- Animatable Heavy Wooden Door Panel (hinged on left at x=-52) -->
          <g id="${doorId}" transform="${doorOpen ? "translate(-52, 0) scale(0.28, 1) translate(52, 0)" : ""}">
            <path d="M-52 0 L-52 -140 C-52 -176 -29 -198 0 -198 C29 -198 52 -176 52 -140 L52 0 Z" fill="#634B3E" />
            <path d="M-44 -4 L-44 -138 C-44 -168 -24 -188 0 -188 C24 -188 44 -168 44 -138 L44 -4 Z" fill="#775B4B" opacity="0.65" />
            <line x1="-18" y1="-186" x2="-18" y2="-2" stroke="#4D3A30" stroke-width="2.5" opacity="0.6" />
            <line x1="18" y1="-186" x2="18" y2="-2" stroke="#4D3A30" stroke-width="2.5" opacity="0.6" />
            <rect x="-48" y="-128" width="96" height="10" fill="#4D3A30" opacity="0.7" />
            <rect x="-48" y="-42" width="96" height="10" fill="#4D3A30" opacity="0.7" />
            <circle cx="34" cy="-92" r="5" fill="#D8B36A" />
          </g>
        </g>

        <!-- Stone threshold steps -->
        <rect x="-66" y="4" width="164" height="12" rx="3" fill="#DDD3C3" />
        <rect x="-82" y="14" width="196" height="12" rx="3" fill="#C9BAA5" />

        <!-- Two handcrafted terracotta amphora jars beside doorway -->
        <g transform="translate(-148, 8)">
          <ellipse cx="0" cy="-22" rx="19" ry="26" fill="#B97863" />
          <ellipse cx="-5" cy="-25" rx="6" ry="15" fill="#D4957F" opacity="0.45" />
          <rect x="-8" y="-54" width="16" height="11" rx="3" fill="#A36451" />
          <ellipse cx="0" cy="-54" rx="11" ry="3.5" fill="#7C4A3B" />
        </g>
        <g transform="translate(114, 10) scale(0.76)">
          <ellipse cx="0" cy="-22" rx="19" ry="26" fill="#A76B58" />
          <rect x="-8" y="-54" width="16" height="11" rx="3" fill="#8E5847" />
        </g>
      </g>
    `;
  }

  // =========================================================================
  // ARTICULATED 2D CHARACTER RIG: THE YOUNG SON (Consistent across all scenes!)
  // Origin (0, 0) = ground between feet; height ~310px at scale=1
  // =========================================================================
  function sonRig({
    id = "son",
    prefix = "g",
    worn = false,
    hasBag = true,
    bagFull = true,
    mood = "eager", // eager | weary | repentant | relieved
    facing = 1, // 1 = right, -1 = left
    rimColor = "#D8B36A",
  }) {
    const tunicFill = worn ? `url(#${prefix}-son-tunic-worn)` : `url(#${prefix}-son-tunic)`;
    const cloakFill = worn ? `url(#${prefix}-son-cloak-worn)` : `url(#${prefix}-son-cloak)`;
    const sashColor = worn ? "#77716B" : "#B97863";
    const sashShadow = worn ? "#58534F" : "#8F5848";
    const skin = worn ? "#B89075" : PAL.skinLight;
    const skinShade = worn ? "#8A6751" : PAL.skinMid;
    const headTilt = mood === "repentant" ? 20 : mood === "weary" ? 14 : mood === "eager" ? -4 : 0;
    const browPath =
      mood === "weary" || mood === "repentant"
        ? "M7 -10 Q15 -14 21 -9"
        : mood === "eager"
          ? "M8 -13 Q15 -16 22 -12"
          : "M8 -12 Q15 -14 21 -11";

    return `
      <g id="${id}" class="char-son">
        <g id="${id}-flip" transform="scale(${facing}, 1)">
          <!-- Ground contact shadow -->
          <ellipse id="${id}-shadow" cx="0" cy="4" rx="44" ry="10" fill="#202124" opacity="0.28" />

          <g id="${id}-body">
            <!-- Flowing cloak back hem (sways with motion & wind!) -->
            <g id="${id}-cloak-back" transform="translate(-8, -214)">
              <path d="M-12 0 C-36 44 -54 102 -64 160 C-42 164 -18 158 6 146 C4 92 4 42 -2 0 Z" fill="${cloakFill}" opacity="0.9" />
              ${worn ? `<path d="M-64 160 L-52 146 L-40 162 L-24 148 L-8 156 L6 146" fill="none" stroke="#344552" stroke-width="2" opacity="0.55" />` : ""}
            </g>

            <!-- Back leg (pivot at hip: -4, -108) -->
            <g id="${id}-back-leg" transform="translate(-4, -108)">
              <path d="M-12 0 L-8 56 L-12 102 L12 102 L8 52 L12 0 Z" fill="${skinShade}" />
              <!-- Leather sandal -->
              <path d="M-14 98 L22 98 C25 103 23 108 18 108 L-14 108 Z" fill="#534137" />
              <path d="M-8 94 L12 102 M-6 86 L8 96" stroke="#745B4B" stroke-width="2.2" />
            </g>

            <!-- Front leg (pivot at hip: 6, -108) -->
            <g id="${id}-front-leg" transform="translate(6, -108)">
              <path d="M-12 0 L-7 56 L-11 102 L13 102 L9 52 L13 0 Z" fill="${skin}" />
              <!-- Leather sandal -->
              <path d="M-13 98 L24 98 C27 103 25 108 20 108 L-13 108 Z" fill="#5E483C" />
              <path d="M-8 94 L13 102 M-6 86 L9 96" stroke="#8A6E5B" stroke-width="2.2" />
            </g>

            <!-- Back arm (pivot at shoulder: 12, -214) -->
            <g id="${id}-back-arm" transform="translate(12, -214)">
              <path d="M-8 -4 C2 24 10 56 14 88 L2 92 C-4 60 -10 28 -16 2 Z" fill="${skinShade}" />
              <path d="M-14 -8 C-2 -8 10 6 12 28 L-6 34 C-12 18 -16 4 -14 -8 Z" fill="${tunicFill}" opacity="0.88" />
              <ellipse cx="9" cy="92" rx="7" ry="9" fill="${skinShade}" />
            </g>

            <!-- Torso & Knee-Length Linen Tunic -->
            <g id="${id}-torso">
              <!-- Tunic skirt with draped pleats -->
              <path d="M-24 -152 L28 -152 L38 -74 C14 -64 -16 -64 -38 -74 Z" fill="${tunicFill}" />
              ${worn ? `<path d="M-38 -74 L-26 -82 L-12 -70 L4 -79 L20 -68 L38 -74" fill="none" stroke="#4D4A47" stroke-width="2.5" opacity="0.6" />` : ""}
              <path d="M-8 -148 L-14 -72 M10 -148 L15 -72" stroke="#202124" stroke-width="1.6" opacity="0.14" />

              <!-- Upper tunic torso -->
              <path d="M-28 -226 C-12 -236 16 -236 28 -222 L28 -150 L-26 -150 Z" fill="${tunicFill}" />
              <!-- Soft sunlit rim along front chest -->
              <path d="M26 -222 L28 -150 L36 -74" fill="none" stroke="${rimColor}" stroke-width="2.4" opacity="0.55" />

              <!-- Muted terracotta waist sash -->
              <path d="M-27 -164 L30 -164 L29 -146 L-26 -146 Z" fill="${sashColor}" />
              <path d="M-26 -153 L29 -153" stroke="${sashShadow}" stroke-width="3" opacity="0.55" />
              <!-- Dangling woven sash end -->
              <path d="M-16 -148 L-24 -102 L-10 -100 L-4 -148 Z" fill="${sashColor}" />

              <!-- Draped shoulder cloak wrap -->
              <path d="M-30 -226 C-12 -238 14 -236 26 -224 C10 -206 -10 -196 -26 -184 Z" fill="${cloakFill}" />
              <path d="M-30 -224 C-38 -196 -36 -166 -26 -144 L-12 -156 C-16 -178 -14 -202 -6 -220 Z" fill="${cloakFill}" />

              ${
                hasBag
                  ? `
              <!-- Cross-body leather travel satchel -->
              <g id="${id}-satchel">
                <path d="M18 -226 L-26 -144" stroke="#6E4E3D" stroke-width="7" stroke-linecap="round" />
                ${
                  bagFull
                    ? `<path d="M-48 -154 C-54 -132 -52 -106 -34 -100 C-16 -96 -6 -112 -10 -138 C-12 -150 -28 -158 -48 -154 Z" fill="#8C5B44" />
                       <path d="M-48 -152 C-34 -140 -18 -140 -10 -148" fill="none" stroke="#5B3A2B" stroke-width="3.5" />
                       <circle cx="-29" cy="-136" r="3.2" fill="#D8B36A" />`
                    : `<path d="M-46 -150 C-50 -134 -42 -118 -28 -116 C-18 -116 -14 -128 -18 -144 Z" fill="#705344" />`
                }
              </g>
              `
                  : ""
              }
            </g>

            <!-- Neck & Expressive Stylized Head (pivot at 2, -234) -->
            <g id="${id}-head" transform="translate(2, -234) rotate(${headTilt})">
              <!-- Neck -->
              <rect x="-10" y="-12" width="18" height="22" rx="7" fill="${skinShade}" />
              <!-- Stylized graceful head silhouette (three-quarter/profile) -->
              <path d="M-16 -44 C-16 -64 4 -72 18 -64 C28 -58 30 -44 29 -32 L33 -24 L27 -20 C26 -10 18 -3 6 -3 C-8 -3 -18 -16 -16 -44 Z" fill="${skin}" />
              <!-- Soft sunlit highlight on forehead & nose bridge -->
              <path d="M18 -62 C26 -56 28 -44 27 -33 L31 -25" fill="none" stroke="${rimColor}" stroke-width="2" opacity="0.6" />
              <!-- Expressive editorial brow & quiet stylized eye -->
              <path d="${browPath}" fill="none" stroke="#202124" stroke-width="2.8" stroke-linecap="round" />
              <path d="M12 -26 Q17 -28 22 -25" fill="none" stroke="#202124" stroke-width="2.4" stroke-linecap="round" />
              <!-- Subtle mouth line (serene, warm smile when eager, never deformed!) -->
              <path d="${mood === "eager" ? "M17 -13 Q22 -10 26 -14" : "M18 -11 Q22 -13 25 -11"}" fill="none" stroke="#7A5240" stroke-width="2" stroke-linecap="round" />

              <!-- Medium-dark wavy swept biblical hair -->
              <path d="M-24 -38 C-26 -64 -6 -80 18 -74 C30 -70 34 -56 28 -48 C18 -54 4 -54 -6 -44 C-10 -34 -8 -18 -12 -6 C-20 -10 -24 -22 -24 -38 Z" fill="#202124" />
              <path d="M-16 -66 C-4 -74 12 -74 22 -66" fill="none" stroke="#4D4E52" stroke-width="2.5" stroke-linecap="round" opacity="0.55" />
            </g>

            <!-- Front arm (pivot at shoulder: -14, -212) -->
            <g id="${id}-front-arm" transform="translate(-14, -212)">
              <!-- Sleeved upper arm -->
              <path d="M-12 -4 C-18 16 -16 34 -10 48 L12 44 C12 24 10 8 4 -6 Z" fill="${tunicFill}" />
              <!-- Forearm & hand -->
              <path d="M-8 44 C-6 68 -2 88 2 104 L14 102 C12 82 10 64 10 42 Z" fill="${skin}" />
              <ellipse cx="8" cy="107" rx="7.5" ry="9.5" fill="${skin}" />
            </g>
          </g>
        </g>
      </g>
    `;
  }

  // =========================================================================
  // ARTICULATED 2D CHARACTER RIG: THE ELDERLY FATHER (Consistent across all scenes!)
  // Origin (0, 0) = ground between feet; height ~318px at scale=1
  // =========================================================================
  function fatherRig({
    id = "father",
    prefix = "g",
    facing = 1, // 1 = right, -1 = left
    running = false,
    rimColor = "#D8B36A",
  }) {
    const mantlePath = running
      ? "M-18 -226 C-62 -200 -116 -156 -162 -112 C-122 -76 -84 -52 -36 -46 C-16 -96 -6 -162 -4 -224 Z"
      : "M-26 -228 C-46 -166 -54 -88 -52 -16 C-24 -10 10 -10 34 -18 C36 -94 34 -168 24 -226 Z";

    return `
      <g id="${id}" class="char-father">
        <g id="${id}-flip" transform="scale(${facing}, 1)">
          <!-- Ground contact shadow -->
          <ellipse id="${id}-shadow" cx="0" cy="4" rx="${running ? 62 : 48}" ry="11" fill="#202124" opacity="0.28" />

          <g id="${id}-body">
            <!-- Flowing Deep-Blue Outer Mantle (Billows dramatically when running!) -->
            <g id="${id}-mantle">
              <path d="${mantlePath}" fill="url(#${prefix}-father-cloak)" />
              <path d="${running ? "M-22 -218 C-62 -192 -110 -150 -154 -112" : "M-24 -224 C-42 -162 -48 -88 -46 -20"}" fill="none" stroke="${rimColor}" stroke-width="2.6" opacity="0.58" />
            </g>

            <!-- Back leg (pivot at hip: -6, -98) -->
            <g id="${id}-back-leg" transform="translate(-6, -98)">
              <path d="M-12 0 L-8 54 L-12 96 L12 96 L8 50 L12 0 Z" fill="#9E775D" />
              <path d="M-14 92 L22 92 C25 97 23 102 18 102 L-14 102 Z" fill="#4D3B31" />
            </g>

            <!-- Front leg (pivot at hip: 8, -98) -->
            <g id="${id}-front-leg" transform="translate(8, -98)">
              <path d="M-12 0 L-7 54 L-11 96 L13 96 L9 50 L13 0 Z" fill="${PAL.skinMid}" />
              <path d="M-13 92 L24 92 C27 97 25 102 20 102 L-13 102 Z" fill="#5A4539" />
            </g>

            <!-- Back arm (pivot at shoulder: 16, -216) -->
            <g id="${id}-back-arm" transform="translate(16, -216)">
              <path d="M-8 -6 C10 18 22 46 32 76 L18 82 C6 54 -6 26 -16 4 Z" fill="#253B4D" />
              <ellipse cx="27" cy="82" rx="8" ry="9" fill="${PAL.skinMid}" />
            </g>

            <!-- Long Humble Warm-Cream Inner Robe -->
            <g id="${id}-robe">
              <path d="M-26 -228 C-10 -238 18 -238 30 -224 L40 -20 C14 -10 -18 -10 -40 -22 Z" fill="url(#${prefix}-son-tunic)" />
              <!-- Draped outer deep-blue cloak shoulders & front lapel -->
              <path d="M-30 -226 C-16 -240 16 -240 30 -224 L26 -162 C12 -176 -4 -178 -16 -162 L-24 -22 L-44 -26 C-44 -102 -40 -174 -30 -226 Z" fill="url(#${prefix}-father-cloak)" />
              <!-- Soft muted gold sash -->
              <path d="M-18 -162 L32 -162 L32 -145 L-18 -145 Z" fill="#D8B36A" />
              <path d="M-18 -153 L32 -153" stroke="#AD8A47" stroke-width="2.5" opacity="0.6" />
              <!-- Golden rim light along front edge -->
              <path d="M30 -224 L38 -22" fill="none" stroke="${rimColor}" stroke-width="2.5" opacity="0.55" />
            </g>

            <!-- Elderly Serene Head with Silver-White Hair & Full Rounded Beard (pivot at 4, -238) -->
            <g id="${id}-head" transform="translate(4, -238)">
              <rect x="-10" y="-10" width="20" height="20" rx="8" fill="${PAL.skinMid}" />
              <!-- Head profile -->
              <path d="M-16 -46 C-16 -66 4 -74 19 -66 C29 -60 31 -46 30 -34 L34 -26 L28 -22 C27 -10 18 -2 6 -2 C-8 -2 -18 -18 -16 -46 Z" fill="${PAL.skinLight}" />
              <!-- Warm gentle eye & silver eyebrow -->
              <path d="M9 -42 Q16 -45 23 -41" fill="none" stroke="#E8E3D9" stroke-width="3" stroke-linecap="round" />
              <path d="M12 -33 Q17 -35 22 -32" fill="none" stroke="#253B4D" stroke-width="2.3" stroke-linecap="round" />
              <!-- Soft silver-white hair -->
              <path d="M-24 -40 C-26 -66 -4 -80 18 -74 C28 -70 30 -60 22 -54 C10 -58 -4 -54 -10 -42 C-14 -32 -12 -18 -14 -8 C-21 -14 -24 -26 -24 -40 Z" fill="#EFECE6" />
              <path d="M-18 -64 C-4 -72 10 -72 20 -66" fill="none" stroke="#FFFDF9" stroke-width="2.5" stroke-linecap="round" />
              <!-- Dignified full rounded white beard -->
              <path d="M-8 -24 C-10 -6 0 12 16 12 C28 12 34 0 32 -14 C28 -18 22 -20 14 -18 C6 -18 -2 -20 -8 -24 Z" fill="#F2EFE9" />
              <path d="M-4 -10 C4 4 18 6 26 -2" fill="none" stroke="#D5CFC3" stroke-width="2.2" opacity="0.7" />
              <!-- Gentle warm mustache -->
              <path d="M14 -18 Q24 -20 30 -15" fill="none" stroke="#E5E0D5" stroke-width="3.5" stroke-linecap="round" />
            </g>

            <!-- Front arm (pivot at shoulder: -14, -214) -->
            <g id="${id}-front-arm" transform="translate(-14, -214)">
              <path d="M-12 -4 C-14 26 -10 56 -2 86 L16 82 C14 52 12 24 8 -6 Z" fill="url(#${prefix}-father-cloak)" />
              <ellipse cx="8" cy="90" rx="8" ry="10" fill="${PAL.skinLight}" />
            </g>
          </g>
        </g>
      </g>
    `;
  }

  // Deterministic procedural walk/run rig poser (callable directly inside GSAP onUpdate!)
  function poseWalker(idPrefix, phase, opts = {}) {
    const stride = opts.stride ?? 24;
    const armSwing = opts.armSwing ?? 20;
    const bob = opts.bob ?? 7;
    const cloakSway = opts.cloakSway ?? 6;
    const lean = opts.lean ?? 3;
    const headBase = opts.headTilt ?? 0;

    const s = Math.sin(phase);
    const c = Math.cos(phase);
    const bobY = -Math.abs(s) * bob;

    const body = document.getElementById(`${idPrefix}-body`);
    const fl = document.getElementById(`${idPrefix}-front-leg`);
    const bl = document.getElementById(`${idPrefix}-back-leg`);
    const fa = document.getElementById(`${idPrefix}-front-arm`);
    const ba = document.getElementById(`${idPrefix}-back-arm`);
    const cloak = document.getElementById(`${idPrefix}-cloak-back`) || document.getElementById(`${idPrefix}-mantle`);
    const head = document.getElementById(`${idPrefix}-head`);
    const satchel = document.getElementById(`${idPrefix}-satchel`);

    if (body) body.setAttribute("transform", `translate(0, ${bobY.toFixed(2)}) rotate(${(lean + s * 1.6).toFixed(2)} 0 -150)`);
    if (fl) fl.setAttribute("transform", `translate(${opts.isFather ? 8 : 6}, ${opts.isFather ? -98 : -108}) rotate(${(s * stride).toFixed(2)})`);
    if (bl) bl.setAttribute("transform", `translate(${opts.isFather ? -6 : -4}, ${opts.isFather ? -98 : -108}) rotate(${(-s * stride).toFixed(2)})`);
    if (fa) fa.setAttribute("transform", `translate(-14, ${opts.isFather ? -214 : -212}) rotate(${(opts.frontArmBase ?? 0) - s * armSwing})`);
    if (ba) ba.setAttribute("transform", `translate(${opts.isFather ? 16 : 12}, ${opts.isFather ? -216 : -214}) rotate(${(opts.backArmBase ?? 0) + s * armSwing})`);
    if (cloak) {
      if (opts.isFather) {
        cloak.setAttribute("transform", `rotate(${(c * cloakSway).toFixed(2)} -16 -220)`);
      } else {
        cloak.setAttribute("transform", `translate(-8, -214) rotate(${(cloakSway + c * (cloakSway * 0.6)).toFixed(2)})`);
      }
    }
    if (head) head.setAttribute("transform", `translate(${opts.isFather ? 4 : 2}, ${opts.isFather ? -238 : -234}) rotate(${(headBase + c * 2.2).toFixed(2)})`);
    if (satchel) satchel.setAttribute("transform", `translate(0, ${(Math.abs(c) * 3.5).toFixed(2)})`);
  }

  // =========================================================================
  // SCENE 3 HERO: SON SEATED ALONE WITH EMPTY LEATHER BAG (Dust falling out!)
  // =========================================================================
  function sonSeatedEmptyBag(prefix = "s3") {
    return `
      <g id="s3-son-seated" transform="translate(520, 1275)">
        <!-- Deep cold contact shadow on cobblestones -->
        <ellipse cx="10" cy="18" rx="145" ry="26" fill="#15212C" opacity="0.58" />

        <!-- Huddled worn slate-sage cloak draped behind seated back -->
        <path d="M-84 -16 C-92 -118 -76 -212 -32 -246 C12 -254 44 -222 50 -168 C40 -106 38 -42 30 10 L-84 10 Z" fill="url(#${prefix}-son-cloak-worn)" />

        <!-- Drawn-up knees & dusty tattered linen tunic -->
        <path d="M-66 10 C-60 -62 -28 -118 22 -128 C64 -134 86 -94 74 -34 L54 12 Z" fill="url(#${prefix}-son-tunic-worn)" />
        <!-- Folded bare/sandaled feet resting on cold stone -->
        <path d="M44 -18 L72 6 L98 6 C104 12 100 18 92 18 L52 18 Z" fill="#8C6A55" />
        <path d="M52 10 L96 10 L98 18 L50 18 Z" fill="#463932" />

        <!-- Upper hunched torso -->
        <path d="M-54 -136 C-50 -202 -18 -244 20 -240 C48 -236 62 -200 52 -140 L-36 -122 Z" fill="url(#${prefix}-son-tunic-worn)" />
        <!-- Loose untied faded terracotta sash -->
        <path d="M-44 -146 Q4 -132 48 -144 L44 -128 Q2 -118 -46 -130 Z" fill="#8A6154" opacity="0.72" />
        <!-- Cold moonlight rim along hunched shoulder -->
        <path d="M-52 -184 C-44 -226 -14 -244 20 -240" fill="none" stroke="#9BB3C2" stroke-width="3" opacity="0.55" />

        <!-- Bowed weary head (same dark wavy hair & stylized profile!) -->
        <g id="s3-son-head" transform="translate(24, -238) rotate(22)">
          <rect x="-10" y="-10" width="18" height="22" rx="7" fill="#9A755E" />
          <path d="M-16 -40 C-16 -60 4 -68 20 -60 C30 -54 32 -40 31 -28 L35 -20 L29 -16 C27 -6 18 2 6 2 C-10 2 -18 -14 -16 -40 Z" fill="#B89075" />
          <!-- Quiet closed/downcast eye & sorrowful brow -->
          <path d="M10 -34 Q17 -39 24 -32" fill="none" stroke="#202124" stroke-width="2.6" stroke-linecap="round" />
          <path d="M12 -24 Q18 -21 23 -24" fill="none" stroke="#202124" stroke-width="2.3" stroke-linecap="round" />
          <!-- Same dark wavy hair slightly tousled -->
          <path d="M-24 -34 C-26 -62 -6 -76 20 -70 C32 -66 36 -52 28 -44 C18 -50 4 -50 -6 -40 C-10 -30 -8 -16 -14 -4 C-22 -10 -24 -22 -24 -34 Z" fill="#202124" />
        </g>

        <!-- Forearm reaching forward holding the EMPTY UPSIDE-DOWN LEATHER SATCHEL -->
        <g id="s3-bag-arm" transform="translate(24, -182)">
          <path d="M-10 -6 C16 20 44 38 78 44 L76 62 C38 56 8 36 -18 12 Z" fill="#B89075" />
          <path d="M-18 -10 C-2 0 18 16 28 30 L10 44 C-4 28 -16 14 -24 4 Z" fill="url(#${prefix}-son-tunic-worn)" />
          <!-- Hand pinching empty leather pouch upside down -->
          <ellipse cx="82" cy="54" rx="12" ry="10" fill="#B89075" />
          <!-- Limp, hollow empty terracotta-brown satchel hanging open upside down -->
          <g id="s3-empty-bag" transform="translate(86, 56)">
            <path d="M-14 0 C-26 24 -28 54 -16 70 C-4 62 12 62 24 72 C32 54 28 24 14 0 Z" fill="#6F4C3D" />
            <path d="M-16 68 Q4 54 24 70" fill="none" stroke="#202124" stroke-width="6" stroke-linecap="round" />
            <path d="M-12 64 Q4 52 20 66" fill="none" stroke="#3D2B23" stroke-width="3" />
            <!-- Subtle falling dust puff particles (animated in timeline!) -->
            <g id="s3-bag-dust" fill="#B9A999">
              <circle cx="-4" cy="84" r="3" opacity="0.65" />
              <circle cx="8" cy="96" r="2.2" opacity="0.5" />
              <circle cx="0" cy="112" r="2.6" opacity="0.45" />
              <circle cx="12" cy="124" r="1.8" opacity="0.35" />
              <circle cx="-6" cy="134" r="2" opacity="0.3" />
            </g>
          </g>
        </g>
      </g>
    `;
  }

  // =========================================================================
  // SCENE 4 HERO: SON AT HUMBLE FARMYARD PEN WITH STYLIZED PIG SILHOUETTES
  // Gentle, dignified, non-graphic sorrow
  // =========================================================================
  function farmyardPigsAndTrough() {
    return `
      <g id="s4-farmyard">
        <!-- Wooden trough filled with carob pods -->
        <g transform="translate(550, 1295)">
          <ellipse cx="0" cy="24" rx="185" ry="22" fill="#182530" opacity="0.45" />
          <!-- Carob pods mound -->
          <path d="M-135 -18 Q-65 -44 0 -32 Q72 -46 136 -18 Z" fill="#77685C" />
          <path d="M-105 -20 Q-40 -36 30 -24 Q85 -34 115 -18 Z" fill="#8E7A6A" opacity="0.7" />
          <!-- Wooden trough box -->
          <polygon points="-155,-18 155,-18 134,26 -134,26" fill="#59463B" />
          <polygon points="-155,-18 155,-18 150,-6 -150,-6" fill="#745C4E" />
          <line x1="-142" y1="6" x2="142" y2="6" stroke="#3E3028" stroke-width="3" />
        </g>

        <!-- Stylized gentle farm pig silhouettes (clean editorial 2D, non-graphic!) -->
        <!-- Pig 1 (left, head lowered toward trough) -->
        <g id="s4-pig-1" transform="translate(335, 1300)">
          <ellipse cx="0" cy="14" rx="76" ry="14" fill="#182530" opacity="0.42" />
          <path d="M-64 -26 C-66 -74 -26 -98 22 -94 C54 -92 78 -72 88 -42 L102 -28 L96 -16 L76 -18 C64 -6 46 -4 26 -6 L24 14 L10 14 L8 -6 L-26 -6 L-30 14 L-44 14 L-46 -10 C-58 -14 -64 -20 -64 -26 Z" fill="#465560" />
          <path d="M-56 -56 C-28 -88 32 -92 76 -62" fill="none" stroke="#7A8E9C" stroke-width="2.5" opacity="0.45" />
          <!-- Rounded ear -->
          <path d="M54 -84 C68 -96 80 -88 74 -70 Z" fill="#3B4954" />
        </g>

        <!-- Pig 2 (right, silhouette facing trough) -->
        <g id="s4-pig-2" transform="translate(765, 1312) scale(-0.92, 0.92)">
          <ellipse cx="0" cy="14" rx="76" ry="14" fill="#182530" opacity="0.42" />
          <path d="M-64 -26 C-66 -74 -26 -98 22 -94 C54 -92 78 -72 88 -42 L102 -28 L96 -16 L76 -18 C64 -6 46 -4 26 -6 L24 14 L10 14 L8 -6 L-26 -6 L-30 14 L-44 14 L-46 -10 C-58 -14 -64 -20 -64 -26 Z" fill="#384752" />
          <path d="M-56 -56 C-28 -88 32 -92 76 -62" fill="none" stroke="#6E8290" stroke-width="2.5" opacity="0.4" />
          <path d="M54 -84 C68 -96 80 -88 74 -70 Z" fill="#2E3B46" />
        </g>

        <!-- Pig 3 (further back subtle mist silhouette) -->
        <g id="s4-pig-3" transform="translate(650, 1215) scale(0.68)">
          <path d="M-64 -26 C-66 -74 -26 -98 22 -94 C54 -92 78 -72 88 -42 L102 -28 L96 -16 L76 -18 C64 -6 46 -4 26 -6 L24 14 L10 14 L8 -6 L-26 -6 L-30 14 L-44 14 L-46 -10 C-58 -14 -64 -20 -64 -26 Z" fill="#526470" opacity="0.72" />
        </g>

        <!-- Humble rustic wooden pen fence across midground -->
        <g id="s4-fence">
          <!-- Vertical posts -->
          <rect x="112" y="965" width="26" height="270" rx="4" fill="#463830" />
          <rect x="445" y="960" width="28" height="275" rx="4" fill="#4B3B33" />
          <rect x="780" y="968" width="26" height="265" rx="4" fill="#463830" />
          <!-- Horizontal timber rails -->
          <rect x="40" y="1008" width="1000" height="20" rx="4" fill="#5A483E" />
          <rect x="40" y="1008" width="1000" height="5" rx="2" fill="#7D695D" opacity="0.5" />
          <rect x="40" y="1098" width="1000" height="18" rx="4" fill="#4E3E35" />
        </g>
      </g>
    `;
  }

  // =========================================================================
  // SCENE 5 HERO: WARM HOME MEMORY (Table, Bread, Glowing Oil Lamp, Father Waiting!)
  // =========================================================================
  function homeMemoryInterior(prefix = "s5") {
    return `
      <g id="s5-interior">
        <!-- Warm cream plastered interior chamber -->
        <rect x="0" y="0" width="1080" height="1920" fill="#F2E9DB" />
        <!-- Soft vaulted arch wall shading -->
        <path d="M0 0 L1080 0 L1080 1920 L0 1920 Z M120 1920 L120 560 C120 320 310 180 540 180 C770 180 960 320 960 560 L960 1920 Z" fill="#D5C5AE" fill-rule="evenodd" opacity="0.58" />

        <!-- Open arched window overlooking serene golden-dusk valley -->
        <g transform="translate(650, 740)">
          <path d="M-165 210 L-165 -60 C-165 -158 -92 -224 0 -224 C92 -224 165 -158 165 -60 L165 210 Z" fill="#C2AE93" />
          <clipPath id="${prefix}-win-clip">
            <path d="M-148 198 L-148 -56 C-148 -142 -82 -204 0 -204 C82 -204 148 -142 148 -56 L148 198 Z" />
          </clipPath>
          <g clip-path="url(#${prefix}-win-clip)">
            <rect x="-160" y="-220" width="320" height="430" fill="#F8E7C8" />
            <circle cx="20" cy="40" r="140" fill="url(#${prefix}-warm-glow)" opacity="0.88" />
            <path d="M-170 95 Q-50 45 45 86 Q125 65 175 102 L175 210 L-170 210 Z" fill="#B9A68E" />
            <path d="M-170 135 Q-30 105 90 138 Q145 128 175 148 L175 210 L-170 210 Z" fill="#8C9986" />
          </g>
          <!-- Deep stone windowsill -->
          <rect x="-182" y="196" width="364" height="22" rx="4" fill="#D8C8B2" />
        </g>

        <!-- THE ELDERLY FATHER standing gently by the window, patiently waiting -->
        <g id="s5-father-waiting" transform="translate(645, 1140) scale(1.18)">
          ${fatherRig({ id: "s5-father", prefix, facing: 1, running: false, rimColor: "#FFFDF9" })}
        </g>

        <!-- Expanding warm volumetric glow from the oil lamp -->
        <circle id="s5-lamp-aura-big" cx="380" cy="1010" r="460" fill="url(#${prefix}-warm-glow)" opacity="0.65" />

        <!-- Simple Warm Wooden Family Table in Foreground-Midground -->
        <g id="s5-table" transform="translate(0, 1085)">
          <polygon points="80,0 740,0 785,48 35,48" fill="#8A6C56" />
          <rect x="35" y="48" width="750" height="22" rx="3" fill="#685040" />
          <rect x="115" y="70" width="36" height="360" fill="#5B4638" />
          <rect x="655" y="70" width="36" height="360" fill="#5B4638" />

          <!-- Warm bread loaves & clay pitcher (symbol of home & abundance) -->
          <g transform="translate(215, 2)">
            <ellipse cx="0" cy="-2" rx="82" ry="14" fill="#5A4537" opacity="0.35" />
            <!-- Clay platter -->
            <ellipse cx="0" cy="-6" rx="76" ry="13" fill="#C9B79F" />
            <!-- Warm crusty flatbread loaves -->
            <ellipse cx="-16" cy="-22" rx="46" ry="22" fill="#D4AC72" />
            <ellipse cx="20" cy="-16" rx="42" ry="19" fill="#C3965B" />
            <path d="M-36 -26 Q-14 -36 12 -24" fill="none" stroke="#F8F5F0" stroke-width="2.5" opacity="0.55" />
          </g>
          <!-- Clay pitcher -->
          <g transform="translate(515, -4)">
            <ellipse cx="0" cy="-38" rx="30" ry="42" fill="#B97863" />
            <ellipse cx="-9" cy="-42" rx="9" ry="22" fill="#DFAA94" opacity="0.45" />
            <path d="M24 -64 C46 -64 46 -26 24 -22" fill="none" stroke="#9C604E" stroke-width="8" stroke-linecap="round" />
            <rect x="-13" y="-92" width="26" height="20" rx="4" fill="#A56653" />
          </g>

          <!-- SCULPTED ANCIENT TERRACOTTA OIL LAMP WITH LIVING FLAME -->
          <g id="s5-oil-lamp" transform="translate(380, -4)">
            <ellipse cx="0" cy="4" rx="68" ry="12" fill="#463327" opacity="0.38" />
            <!-- Ancient curved Judean oil lamp body -->
            <path d="M-54 -14 C-56 -36 -26 -46 6 -44 C32 -42 52 -32 64 -26 C52 -10 34 2 0 2 C-30 2 -52 -4 -54 -14 Z" fill="#B97863" />
            <path d="M-36 -32 C-16 -40 16 -38 38 -30" fill="none" stroke="#E5B79E" stroke-width="3" opacity="0.55" />
            <!-- Handle loop -->
            <path d="M-50 -24 C-68 -36 -66 -12 -48 -10" fill="none" stroke="#9A5F4D" stroke-width="6" />
            <!-- Flame core & luminous halo -->
            <g id="s5-flame" transform="translate(60, -34)">
              <circle cx="0" cy="-16" r="110" fill="url(#${prefix}-warm-glow)" opacity="0.88" />
              <path d="M0 0 C-14 -14 -12 -40 0 -58 C12 -40 14 -14 0 0 Z" fill="#D8B36A" filter="url(#${prefix}-soft-glow)" />
              <path d="M0 -4 C-7 -14 -6 -30 0 -42 C6 -30 7 -14 0 -4 Z" fill="#FFFDF9" />
            </g>
          </g>
        </g>
      </g>
    `;
  }

  // =========================================================================
  // SCENE 8 HERO: THE EMBRACE CHOREOGRAPHY (Son kneels -> Father lifts & holds him!)
  // =========================================================================
  function embraceChoreography(prefix = "s8") {
    return `
      <g id="s8-embrace-stage" transform="translate(540, 1275)">
        <!-- Warm golden halo behind the reunited Father & Son (soft amber, preserving crisp faces!) -->
        <circle id="s8-aura-core" cx="0" cy="-280" r="340" fill="url(#${prefix}-warm-glow)" opacity="0.52" />
        <ellipse cx="0" cy="18" rx="220" ry="30" fill="#3B2E22" opacity="0.26" />

        <!-- PHASE 1 (0.0 - 2.1s): Son sinking toward his knees while Father reaches down to lift him -->
        <g id="s8-phase-kneel">
          <!-- Son dropping humbly onto one knee on the left -->
          <g id="s8-son-kneeling" transform="translate(-84, 0) scale(1.22)">
            <!-- Bent kneeling legs -->
            <path d="M-40 -52 L-64 6 L-18 10 L-8 -36 Z" fill="#A07B63" />
            <path d="M-10 -56 L28 -54 L30 6 L10 6 L10 -34 L-12 -34 Z" fill="#B89075" />
            <!-- Bowed torso in weathered cream tunic & slate-sage cloak -->
            <path d="M-46 -136 C-34 -182 4 -192 34 -168 L36 -56 L-44 -48 Z" fill="url(#${prefix}-son-tunic-worn)" />
            <path d="M-54 -142 C-72 -96 -74 -44 -64 4 L-18 -8 C-22 -52 -20 -100 -10 -142 Z" fill="url(#${prefix}-son-cloak-worn)" />
            <!-- Raised apologetic arms -->
            <path d="M18 -154 C42 -140 62 -128 82 -136 L78 -120 C52 -114 28 -124 6 -138 Z" fill="#B89075" />
            <!-- Bowed penitent head -->
            <g transform="translate(26, -182) rotate(28)">
              <path d="M-16 -38 C-16 -58 4 -66 20 -58 C30 -52 32 -38 30 -26 L34 -18 L28 -14 C26 -4 18 2 6 2 C-10 2 -18 -14 -16 -38 Z" fill="#B89075" />
              <path d="M12 -24 Q18 -21 23 -24" fill="none" stroke="#202124" stroke-width="2.2" stroke-linecap="round" />
              <path d="M-24 -34 C-26 -60 -6 -74 20 -68 C32 -64 36 -50 28 -42 C18 -48 4 -48 -6 -38 C-10 -28 -8 -16 -14 -4 C-22 -10 -24 -22 -24 -34 Z" fill="#202124" />
            </g>
          </g>

          <!-- Father leaning down compassionately from right, both hands lifting son's shoulders -->
          <g id="s8-father-lifting" transform="translate(96, 0) scale(1.24)">
            <path d="M-24 -22 L12 -22 L18 -122 L-16 -122 Z" fill="url(#${prefix}-son-tunic)" />
            <!-- Billowing deep-blue cloak -->
            <path d="M-12 -236 C44 -216 86 -156 108 -72 L34 -14 C22 -86 14 -162 -12 -236 Z" fill="url(#${prefix}-father-cloak)" />
            <!-- Leaning loving upper body -->
            <path d="M-48 -196 C-34 -236 8 -244 34 -220 L26 -110 L-42 -118 Z" fill="url(#${prefix}-father-cloak)" />
            <path d="M-36 -158 L28 -150 L26 -136 L-38 -144 Z" fill="#D8B36A" />
            <!-- Both tender arms reaching down to hold & lift son -->
            <path d="M-40 -202 C-76 -184 -108 -164 -138 -152 L-132 -134 C-98 -146 -64 -164 -28 -182 Z" fill="url(#${prefix}-father-cloak)" />
            <ellipse cx="-142" cy="-143" rx="11" ry="9" fill="${PAL.skinLight}" />
            <!-- Loving emotional elderly head looking down at son -->
            <g transform="translate(-44, -226) scale(-1, 1) rotate(22)">
              <path d="M-16 -44 C-16 -64 4 -72 19 -64 C29 -58 31 -44 30 -32 L34 -24 L28 -20 C27 -8 18 0 6 0 C-8 0 -18 -16 -16 -44 Z" fill="${PAL.skinLight}" />
              <path d="M11 -33 Q17 -37 23 -32" fill="none" stroke="#253B4D" stroke-width="2.3" stroke-linecap="round" />
              <path d="M-24 -38 C-26 -64 -4 -78 18 -72 C28 -68 30 -58 22 -52 C10 -56 -4 -52 -10 -40 C-14 -30 -12 -18 -14 -8 C-21 -14 -24 -26 -24 -38 Z" fill="#EFECE6" />
              <path d="M-8 -22 C-10 -4 0 14 16 14 C28 14 34 2 32 -12 C28 -16 22 -18 14 -16 C6 -16 -2 -18 -8 -22 Z" fill="#F2EFE9" />
            </g>
          </g>
        </g>

        <!-- PHASE 2 (1.9 - 5.0s): FULL LUMINOUS STANDING EMBRACE! -->
        <g id="s8-phase-hug" opacity="0" transform="scale(1.32)">
          <!-- Son's lower robe & sandals on left -->
          <path d="M-56 -28 L-6 -28 L-2 -148 L-58 -148 Z" fill="url(#${prefix}-son-tunic-worn)" />
          <path d="M-52 -28 L-48 4 L-24 4 L-28 -28 Z" fill="#B89075" />
          <!-- Father's lower robe & sandals on right -->
          <path d="M-4 -22 L58 -22 L54 -156 L-6 -156 Z" fill="url(#${prefix}-son-tunic)" />
          <path d="M18 -22 L22 4 L48 4 L44 -22 Z" fill="${PAL.skinMid}" />

          <!-- Father's sweeping deep-blue mantle enveloping BOTH figures in protection & warmth -->
          <path d="M-22 -246 C18 -262 66 -246 78 -196 C88 -134 86 -66 74 -16 C40 -8 -2 -10 -22 -22 Z" fill="url(#${prefix}-father-cloak)" />
          <!-- Son's worn slate cloak hanging behind left -->
          <path d="M-64 -224 C-86 -166 -88 -94 -76 -26 L-36 -30 L-34 -222 Z" fill="url(#${prefix}-son-cloak-worn)" />

          <!-- Son's upper body pressed gently into Father's chest -->
          <path d="M-64 -226 C-46 -242 -16 -240 2 -220 L-2 -136 L-62 -142 Z" fill="url(#${prefix}-son-tunic-worn)" />
          <!-- Son's arm wrapping tightly around Father's back -->
          <path d="M-48 -204 C-14 -188 24 -180 56 -184 L54 -164 C18 -160 -20 -168 -54 -184 Z" fill="#B89075" />

          <!-- Son's relieved tearful head resting on Father's shoulder (eyes peacefully closed!) -->
          <g id="s8-hug-son-head" transform="translate(-26, -246) rotate(12)">
            <path d="M-16 -40 C-16 -60 4 -68 20 -60 C30 -54 32 -40 30 -28 L34 -20 L28 -16 C26 -6 18 2 6 2 C-10 2 -18 -14 -16 -40 Z" fill="#C49A7D" />
            <!-- Relieved closed eye arc & peaceful soft brow -->
            <path d="M10 -34 Q17 -37 23 -33" fill="none" stroke="#202124" stroke-width="2.2" stroke-linecap="round" />
            <path d="M11 -25 Q17 -22 23 -26" fill="none" stroke="#202124" stroke-width="2.4" stroke-linecap="round" />
            <!-- Wavy dark hair with golden rim light -->
            <path d="M-24 -36 C-26 -62 -6 -76 20 -70 C32 -66 36 -52 28 -44 C18 -50 4 -50 -6 -40 C-10 -30 -8 -16 -14 -4 C-22 -10 -24 -22 -24 -36 Z" fill="#202124" />
            <path d="M-20 -58 C-8 -72 10 -74 24 -66" fill="none" stroke="#D8B36A" stroke-width="3" stroke-linecap="round" opacity="0.82" />
          </g>

          <!-- Father's loving head bowed tenderly against Son's hair (white hair & beard!) -->
          <g id="s8-hug-father-head" transform="translate(22, -264) scale(-1, 1) rotate(16)">
            <path d="M-16 -44 C-16 -64 4 -72 19 -64 C29 -58 31 -44 30 -32 L34 -24 L28 -20 C27 -8 18 0 6 0 C-8 0 -18 -16 -16 -44 Z" fill="${PAL.skinLight}" />
            <!-- Eyes closed in overwhelming joy & peace -->
            <path d="M10 -34 Q17 -31 23 -35" fill="none" stroke="#253B4D" stroke-width="2.4" stroke-linecap="round" />
            <path d="M-24 -38 C-26 -64 -4 -78 18 -72 C28 -68 30 -58 22 -52 C10 -56 -4 -52 -10 -40 C-14 -30 -12 -18 -14 -8 C-21 -14 -24 -26 -24 -38 Z" fill="#EFECE6" />
            <path d="M-8 -22 C-10 -4 0 14 16 14 C28 14 34 2 32 -12 C28 -16 22 -18 14 -16 C6 -16 -2 -18 -8 -22 Z" fill="#F2EFE9" />
            <path d="M-20 -62 C-4 -76 14 -74 26 -64" fill="none" stroke="#FFFDF9" stroke-width="3" stroke-linecap="round" opacity="0.88" />
          </g>

          <!-- Father's protective arm & gentle hand wrapped warmly across Son's back -->
          <path d="M44 -216 C12 -208 -22 -204 -54 -208 L-56 -184 C-18 -180 18 -184 52 -192 Z" fill="url(#${prefix}-father-cloak)" />
          <path d="M44 -216 C12 -208 -22 -204 -54 -208" fill="none" stroke="#D8B36A" stroke-width="2.6" opacity="0.72" />
          <ellipse cx="-58" cy="-196" rx="12" ry="10" fill="${PAL.skinLight}" />

          <!-- Luminous golden rim glow embracing the whole silhouette -->
          <path d="M-74 -220 C-74 -280 -28 -336 24 -338 C68 -338 88 -282 80 -196" fill="none" stroke="#FFFDF9" stroke-width="3.5" opacity="0.55" filter="url(#${prefix}-soft-glow)" />
        </g>
      </g>
    `;
  }

  // =========================================================================
  // SCENE 9 HERO: FATHER & SON WALKING ARM-IN-ARM INTO THE ILLUMINATED HOME
  // =========================================================================
  function enteringHomeTogether(prefix = "s9") {
    return `
      <g id="s9-couple-entering" transform="translate(540, 1285)">
        <ellipse cx="0" cy="8" rx="95" ry="16" fill="#202124" opacity="0.28" />

        <!-- Back three-quarter silhouette of Father (right) with arm tenderly around Son (left) -->
        <!-- Son (left) -->
        <g id="s9-son-walk" transform="translate(-34, 0)">
          <path d="M-12 -50 L-10 4 L6 4 L8 -50 Z" fill="#8E6C57" />
          <path d="M-26 -196 C-10 -206 14 -204 26 -192 L32 -44 C10 -36 -14 -36 -32 -46 Z" fill="#8C867E" />
          <path d="M-28 -194 C-38 -144 -38 -92 -32 -46 L-12 -48 L-12 -192 Z" fill="#5D6F7A" />
          <!-- Back of dark wavy hair with golden doorway rim light -->
          <circle cx="0" cy="-222" r="24" fill="#202124" />
          <path d="M-20 -234 C-8 -248 12 -248 22 -234" fill="none" stroke="#FFFDF9" stroke-width="2.5" opacity="0.78" />
        </g>

        <!-- Father (right, deep-blue mantle & silver-white hair, left arm draped over Son's shoulders!) -->
        <g id="s9-father-walk" transform="translate(34, 0)">
          <path d="M-34 -206 C-12 -218 22 -216 36 -200 L42 -12 C12 -4 -18 -4 -40 -14 Z" fill="url(#${prefix}-father-cloak)" />
          <!-- Loving arm draped horizontally across Son's shoulders -->
          <path d="M-22 -194 C-46 -196 -72 -194 -94 -188 L-92 -172 C-66 -176 -40 -178 -18 -176 Z" fill="url(#${prefix}-father-cloak)" />
          <ellipse cx="-95" cy="-180" rx="8" ry="7" fill="${PAL.skinLight}" />
          <!-- Back of silver-white hair bathed in warm doorway glow -->
          <circle cx="0" cy="-232" r="25" fill="#EFECE6" />
          <path d="M-22 -244 C-8 -258 14 -258 24 -244" fill="none" stroke="#FFFDF9" stroke-width="3" opacity="0.9" />
          <!-- Golden light rim tracing outer mantle -->
          <path d="M36 -200 L42 -12" fill="none" stroke="#D8B36A" stroke-width="2.6" opacity="0.68" />
        </g>
      </g>
    `;
  }

  window.ProdigalArt = {
    PAL,
    sharedDefs,
    oliveTree,
    foregroundBranch,
    fathersHouse,
    sonRig,
    fatherRig,
    poseWalker,
    sonSeatedEmptyBag,
    farmyardPigsAndTrough,
    homeMemoryInterior,
    embraceChoreography,
    enteringHomeTogether,
  };
})();
