// Museum-grade 2D Editorial Biblical Art & Articulated Character Rig Library — V2 CINEMATIC REDESIGN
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
    skinLight: "#D5AD8E",
    skinMid: "#B98D6E",
    skinShadow: "#8A634C",
  };

  function sharedDefs(prefix = "g") {
    return `
      <defs>
        <filter id="${prefix}-soft-glow" x="-45%" y="-45%" width="190%" height="190%">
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
          <feGaussianBlur stdDeviation="5.5" />
        </filter>
        <filter id="${prefix}-bg-blur" x="-15%" y="-15%" width="130%" height="130%">
          <feGaussianBlur stdDeviation="3.5" />
        </filter>

        <!-- Warm golden oil-lamp / sun glow -->
        <radialGradient id="${prefix}-warm-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#FFFDF9" stop-opacity="0.96" />
          <stop offset="28%" stop-color="#E4C17B" stop-opacity="0.72" />
          <stop offset="62%" stop-color="#B97863" stop-opacity="0.24" />
          <stop offset="100%" stop-color="#D8B36A" stop-opacity="0" />
        </radialGradient>

        <!-- Amber gentle embrace glow (never washes out faces!) -->
        <radialGradient id="${prefix}-amber-aura" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#F5DFAB" stop-opacity="0.76" />
          <stop offset="38%" stop-color="#D8B36A" stop-opacity="0.48" />
          <stop offset="72%" stop-color="#B97863" stop-opacity="0.16" />
          <stop offset="100%" stop-color="#D8B36A" stop-opacity="0" />
        </radialGradient>

        <!-- Textured sunlit limestone plaster wall -->
        <linearGradient id="${prefix}-wall-warm" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#FAF6EF" />
          <stop offset="52%" stop-color="#E8DEC9" />
          <stop offset="100%" stop-color="#C4B299" />
        </linearGradient>

        <linearGradient id="${prefix}-wall-shade" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#CBBBA6" />
          <stop offset="100%" stop-color="#8B7C6D" />
        </linearGradient>

        <!-- Father deep-blue sculpted outer mantle -->
        <linearGradient id="${prefix}-father-cloak" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#3B5970" />
          <stop offset="45%" stop-color="#253B4D" />
          <stop offset="100%" stop-color="#172734" />
        </linearGradient>

        <!-- Son clean cream linen tunic -->
        <linearGradient id="${prefix}-son-tunic" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#FFFDF9" />
          <stop offset="58%" stop-color="#EFE7D8" />
          <stop offset="100%" stop-color="#C8B9A3" />
        </linearGradient>

        <!-- Son weathered dusty tunic (hardship & return) -->
        <linearGradient id="${prefix}-son-tunic-worn" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#B3ACA1" />
          <stop offset="55%" stop-color="#827B73" />
          <stop offset="100%" stop-color="#585654" />
        </linearGradient>

        <!-- Son sage-green cloak -->
        <linearGradient id="${prefix}-son-cloak" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#BDD0B8" />
          <stop offset="54%" stop-color="#96A891" />
          <stop offset="100%" stop-color="#667967" />
        </linearGradient>

        <!-- Son weathered slate cloak -->
        <linearGradient id="${prefix}-son-cloak-worn" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#768892" />
          <stop offset="55%" stop-color="#51636F" />
          <stop offset="100%" stop-color="#31414E" />
        </linearGradient>
      </defs>
    `;
  }

  // Painted multi-layered cloud bank with rim-lit undersides
  function cloudBank({ x = 0, y = 450, scale = 1, fill = "#F8F5F0", rim = "#EED191", opacity = 0.42 }) {
    return `
      <g transform="translate(${x}, ${y}) scale(${scale})" opacity="${opacity}">
        <path d="M-120 42 C-85 -6 -10 -24 55 -4 C95 -36 180 -34 225 4 C272 -12 336 8 365 42 Z" fill="${fill}" />
        <path d="M-110 42 C-40 24 85 20 190 28 C255 32 315 34 358 42 Z" fill="${rim}" opacity="0.65" />
      </g>
    `;
  }

  // Distant silhouette Mediterranean cypress ridge silhouettes
  function cypressRow({ points = [], color = "#4A5A59", opacity = 0.62 }) {
    return `
      <g fill="${color}" opacity="${opacity}">
        ${points
          .map(
            ([x, y, s]) => `
          <path d="M${x} ${y} C${x - 7 * s} ${y - 24 * s} ${x - 9 * s} ${y - 68 * s} ${x} ${y - 102 * s} C${x + 9 * s} ${y - 68 * s} ${x + 7 * s} ${y - 24 * s} ${x} ${y} Z" />
        `,
          )
          .join("")}
      </g>
    `;
  }

  // Swaying wild hillside grass tufts for organic ground texture
  function grassTufts({ tufts = [], color = "#6E7966", opacity = 0.55 }) {
    return `
      <g stroke="${color}" stroke-width="2.6" stroke-linecap="round" fill="none" opacity="${opacity}">
        ${tufts
          .map(
            ([x, y, s = 1]) => `
          <path d="M${x} ${y} Q${x - 8 * s} ${y - 16 * s} ${x - 14 * s} ${y - 26 * s} M${x} ${y} Q${x + 2 * s} ${y - 18 * s} ${x + 4 * s} ${y - 32 * s} M${x} ${y} Q${x + 11 * s} ${y - 14 * s} ${x + 18 * s} ${y - 22 * s}" />
        `,
          )
          .join("")}
      </g>
    `;
  }

  // Sculptural multi-canopy gnarled ancient olive tree V2
  function oliveTree({ x = 0, y = 0, scale = 1, flip = 1, shade = "warm", id = "" }) {
    const c1 = shade === "cold" ? "#4B606B" : shade === "dawn" ? "#A7B9A0" : "#B0C0AA";
    const c2 = shade === "cold" ? "#374A57" : shade === "dawn" ? "#7C917D" : "#839680";
    const c3 = shade === "cold" ? "#263643" : shade === "dawn" ? "#566A5B" : "#5B6E5C";
    const c4 = shade === "cold" ? "#1C2934" : shade === "dawn" ? "#3E4E45" : "#405044";
    const trunk = shade === "cold" ? "#2E3942" : "#5D4B3F";
    const trunkHi = shade === "cold" ? "#4F5F6B" : "#8D7664";
    const rim = shade === "dawn" ? "#EED191" : shade === "warm" ? "#E7C787" : "#86A0AF";

    return `
      <g ${id ? `id="${id}"` : ""} transform="translate(${x}, ${y}) scale(${scale * flip}, ${scale})">
        <!-- Soft irregular ground shadow -->
        <ellipse cx="12" cy="6" rx="108" ry="20" fill="#202124" opacity="0.24" />
        <!-- Root flare & knotted sculptural trunk -->
        <path d="M-38 8 C-24 -6 -20 -48 -14 -96 C-16 -130 -32 -162 -64 -192 C-78 -204 -92 -214 -106 -222 L-94 -234 C-66 -218 -38 -196 -14 -166 C-12 -192 -4 -216 10 -238 L22 -232 C12 -208 10 -184 14 -158 C34 -184 56 -206 82 -224 L92 -212 C62 -192 38 -166 22 -134 C22 -84 30 -34 46 8 C20 4 -12 4 -38 8 Z" fill="${trunk}" />
        <!-- Bark grain highlight strokes -->
        <path d="M-18 4 C-14 -44 -8 -96 -16 -148 C-24 -174 -46 -196 -74 -216" fill="none" stroke="${trunkHi}" stroke-width="4.5" stroke-linecap="round" opacity="0.65" />
        <path d="M6 -18 C10 -76 12 -128 24 -172 C36 -192 52 -208 72 -218" fill="none" stroke="${trunkHi}" stroke-width="3.5" stroke-linecap="round" opacity="0.55" />

        <!-- Rich 4-tone painterly asymmetric canopy -->
        <g class="olive-canopy">
          <ellipse cx="-82" cy="-236" rx="74" ry="42" fill="${c4}" />
          <ellipse cx="74" cy="-234" rx="78" ry="44" fill="${c4}" />
          <ellipse cx="-26" cy="-264" rx="92" ry="52" fill="${c3}" />
          <ellipse cx="44" cy="-268" rx="86" ry="50" fill="${c3}" />
          <ellipse cx="-66" cy="-264" rx="64" ry="38" fill="${c2}" />
          <ellipse cx="14" cy="-296" rx="88" ry="48" fill="${c2}" />
          <ellipse cx="76" cy="-262" rx="58" ry="36" fill="${c1}" />
          <ellipse cx="-22" cy="-302" rx="68" ry="38" fill="${c1}" />
          <ellipse cx="26" cy="-314" rx="54" ry="30" fill="${c1}" />
          <!-- Sunlit dappled leaf rim arcs -->
          <path d="M-76 -306 C-28 -350 48 -352 96 -304 C62 -328 -36 -330 -76 -306 Z" fill="${rim}" opacity="0.46" />
          <path d="M36 -292 C76 -306 112 -288 128 -262 C104 -280 68 -288 36 -292 Z" fill="${rim}" opacity="0.38" />
        </g>
      </g>
    `;
  }

  // Foreground out-of-focus silhouette olive branch for 3D depth parallax
  function foregroundBranch({ id = "fg-branch", side = "left", y = 120, color = "#253B4D", opacity = 0.68 }) {
    const isRight = side === "right";
    const tx = isRight ? 1080 : 0;
    const sx = isRight ? -1 : 1;
    return `
      <g id="${id}" opacity="${opacity}">
        <g transform="translate(${tx}, ${y}) scale(${sx}, 1)">
          <path d="M-36 44 C64 16 158 58 272 94 C318 108 368 114 410 104" fill="none" stroke="${color}" stroke-width="11" stroke-linecap="round" />
          <path d="M110 42 C148 6 194 -16 250 -18" fill="none" stroke="${color}" stroke-width="6.5" stroke-linecap="round" />
          <path d="M214 74 C252 118 292 150 344 166" fill="none" stroke="${color}" stroke-width="5.5" stroke-linecap="round" />
          <ellipse cx="75" cy="18" rx="36" ry="11" transform="rotate(-24 75 18)" fill="${color}" />
          <ellipse cx="144" cy="68" rx="40" ry="12" transform="rotate(28 144 68)" fill="${color}" />
          <ellipse cx="188" cy="10" rx="38" ry="11" transform="rotate(-32 188 10)" fill="${color}" />
          <ellipse cx="242" cy="-16" rx="34" ry="10" transform="rotate(-12 242 -16)" fill="${color}" />
          <ellipse cx="272" cy="66" rx="40" ry="11" transform="rotate(-16 272 66)" fill="${color}" />
          <ellipse cx="334" cy="108" rx="36" ry="10" transform="rotate(14 334 108)" fill="${color}" />
          <ellipse cx="300" cy="150" rx="36" ry="10" transform="rotate(34 300 150)" fill="${color}" />
          <ellipse cx="394" cy="96" rx="32" ry="9" transform="rotate(-8 394 96)" fill="${color}" />
        </g>
      </g>
    `;
  }

  // Sculpted Ancient Judean Father's House V2 (climbing vine, lantern sconce, stone relief, warm doorway)
  function fathersHouse({
    x = 540,
    y = 1040,
    scale = 1,
    prefix = "g",
    doorOpen = false,
    doorId = "house-door-leaf",
    glowOpacity = 0.92,
    nightWarmth = false,
  }) {
    const wallFill = nightWarmth ? "#DDD0BC" : `url(#${prefix}-wall-warm)`;
    const sideFill = nightWarmth ? "#8E7E6C" : `url(#${prefix}-wall-shade)`;
    return `
      <g transform="translate(${x}, ${y}) scale(${scale})">
        <!-- Soft foundation shadow -->
        <ellipse cx="4" cy="16" rx="295" ry="32" fill="#202124" opacity="0.30" />

        <!-- Right recessed courtyard annex with arched alcove -->
        <polygon points="140,-190 276,-182 276,8 140,8" fill="${sideFill}" />
        <rect x="136" y="-198" width="144" height="12" rx="3" fill="#B9A892" />
        <path d="M182 8 L182 -86 C182 -114 202 -130 222 -130 C242 -130 262 -114 262 -86 L262 8 Z" fill="#6D5E50" opacity="0.45" />
        <g fill="#584438">
          <rect x="155" y="-180" width="14" height="8" rx="2" />
          <rect x="192" y="-180" width="14" height="8" rx="2" />
          <rect x="229" y="-180" width="14" height="8" rx="2" />
        </g>

        <!-- Main dignified ancient limestone facade -->
        <path d="M-218 8 L-218 -266 C-218 -274 -210 -278 -202 -278 L150 -278 C158 -278 164 -272 164 -264 L164 8 Z" fill="${wallFill}" />
        <!-- Subtle plaster masonry shadow courses -->
        <path d="M-214 -72 L-85 -72 M-214 -195 L-160 -195 M95 -195 L160 -195 M100 -88 L160 -88" stroke="#B7A68F" stroke-width="2" opacity="0.42" />
        <rect x="-224" y="-288" width="394" height="18" rx="4" fill="#F0E8DC" />
        <rect x="-224" y="-272" width="394" height="8" fill="#C2B09A" opacity="0.65" />

        <!-- Exposed cedar roof beam ends -->
        <g fill="#5B473B">
          <rect x="-188" y="-256" width="16" height="9" rx="2" />
          <rect x="-128" y="-256" width="16" height="9" rx="2" />
          <rect x="-68" y="-256" width="16" height="9" rx="2" />
          <rect x="-8" y="-256" width="16" height="9" rx="2" />
          <rect x="52" y="-256" width="16" height="9" rx="2" />
          <rect x="112" y="-256" width="16" height="9" rx="2" />
        </g>

        <!-- Left shaded architectural corner bevel -->
        <polygon points="-218,-276 -250,-260 -250,8 -218,8" fill="${sideFill}" />

        <!-- Climbing olive vine creeping gracefully down upper left cornice -->
        <g opacity="0.78">
          <path d="M-216 -268 C-198 -232 -184 -204 -194 -168 C-202 -136 -184 -110 -196 -78" fill="none" stroke="#5A6C5B" stroke-width="3.2" stroke-linecap="round" />
          <ellipse cx="-196" cy="-240" rx="14" ry="5.5" transform="rotate(-24 -196 -240)" fill="#8B9E88" />
          <ellipse cx="-184" cy="-214" rx="13" ry="5" transform="rotate(28 -184 -214)" fill="#6C7F6D" />
          <ellipse cx="-196" cy="-182" rx="15" ry="5.5" transform="rotate(-18 -196 -182)" fill="#9EB09A" />
          <ellipse cx="-186" cy="-148" rx="13" ry="5" transform="rotate(22 -186 -148)" fill="#6C7F6D" />
          <ellipse cx="-196" cy="-112" rx="12" ry="4.8" transform="rotate(-26 -196 -112)" fill="#8B9E88" />
        </g>

        <!-- Warm glowing arched upper window -->
        <g transform="translate(-128, -162)">
          <path d="M-26 28 L-26 -8 C-26 -26 -14 -36 0 -36 C14 -36 26 -26 26 -8 L26 28 Z" fill="#5D493D" />
          <path d="M-20 22 L-20 -6 C-20 -20 -11 -29 0 -29 C11 -29 20 -20 20 -6 L20 22 Z" fill="#D8B36A" opacity="${glowOpacity}" />
          <circle cx="0" cy="2" r="38" fill="url(#${prefix}-warm-glow)" opacity="${glowOpacity * 0.62}" />
          <line x1="0" y1="-29" x2="0" y2="22" stroke="#5D493D" stroke-width="3.5" />
          <line x1="-20" y1="0" x2="20" y2="0" stroke="#5D493D" stroke-width="3.5" />
          <rect x="-30" y="22" width="60" height="9" rx="2" fill="#C9B9A4" />
        </g>

        <!-- Warm hanging doorway lantern sconce on right of arch -->
        <g transform="translate(96, -148)">
          <path d="M-14 0 L10 0 L10 14" fill="none" stroke="#4D3B31" stroke-width="3" stroke-linecap="round" />
          <circle cx="10" cy="24" r="38" fill="url(#${prefix}-warm-glow)" opacity="${glowOpacity * 0.72}" />
          <path d="M2 16 L18 16 L15 32 L5 32 Z" fill="#E8C782" />
          <circle cx="10" cy="24" r="4" fill="#FFFDF9" />
        </g>

        <!-- Warm light trapezoid spilling onto stone steps & dirt path -->
        <polygon points="-44,8 78,8 164,92 -130,92" fill="url(#${prefix}-warm-glow)" opacity="${glowOpacity * 0.74}" />

        <!-- Sculpted Stone Arch Main Doorway -->
        <g transform="translate(16, 8)">
          <path d="M-66 0 L-66 -146 C-66 -192 -37 -218 0 -218 C37 -218 66 -192 66 -146 L66 0 Z" fill="#C4B29B" />
          <!-- Warm golden lit interior behind doorway -->
          <path d="M-54 0 L-54 -142 C-54 -178 -30 -202 0 -202 C30 -202 54 -178 54 -142 L54 0 Z" fill="#3C2B21" />
          <path d="M-54 0 L-54 -142 C-54 -178 -30 -202 0 -202 C30 -202 54 -178 54 -142 L54 0 Z" fill="url(#${prefix}-warm-glow)" opacity="${glowOpacity}" />
          <ellipse cx="0" cy="-98" rx="125" ry="140" fill="url(#${prefix}-warm-glow)" opacity="${glowOpacity * 0.62}" />

          <!-- Animatable Heavy Timber Door Panel -->
          <g id="${doorId}" transform="${doorOpen ? "translate(-54, 0) scale(0.26, 1) translate(54, 0)" : ""}">
            <path d="M-54 0 L-54 -142 C-54 -178 -30 -202 0 -202 C30 -202 54 -178 54 -142 L54 0 Z" fill="#634B3E" />
            <path d="M-45 -4 L-45 -140 C-45 -170 -24 -190 0 -190 C24 -190 45 -170 45 -140 L45 -4 Z" fill="#785B4A" opacity="0.65" />
            <line x1="-18" y1="-188" x2="-18" y2="-2" stroke="#4B382E" stroke-width="2.5" opacity="0.6" />
            <line x1="18" y1="-188" x2="18" y2="-2" stroke="#4B382E" stroke-width="2.5" opacity="0.6" />
            <rect x="-48" y="-130" width="96" height="10" fill="#4B382E" opacity="0.72" />
            <rect x="-48" y="-42" width="96" height="10" fill="#4B382E" opacity="0.72" />
            <circle cx="35" cy="-94" r="5.5" fill="#D8B36A" />
          </g>
        </g>

        <!-- Weathered stone threshold steps -->
        <rect x="-70" y="4" width="172" height="12" rx="3" fill="#E0D6C6" />
        <rect x="-88" y="14" width="208" height="12" rx="3" fill="#CBBBA6" />

        <!-- Handcrafted terracotta amphora jars -->
        <g transform="translate(-152, 8)">
          <ellipse cx="0" cy="-24" rx="21" ry="28" fill="#B97863" />
          <ellipse cx="-6" cy="-27" rx="6.5" ry="16" fill="#DDA08A" opacity="0.48" />
          <path d="M-16 -44 C-26 -42 -26 -24 -18 -20 M16 -44 C26 -42 26 -24 18 -20" fill="none" stroke="#9B5F4D" stroke-width="3.5" />
          <rect x="-9" y="-58" width="18" height="12" rx="3" fill="#A36451" />
          <ellipse cx="0" cy="-58" rx="12" ry="3.5" fill="#7A4839" />
        </g>
        <g transform="translate(116, 10) scale(0.76)">
          <ellipse cx="0" cy="-24" rx="20" ry="27" fill="#A96C58" />
          <rect x="-8" y="-56" width="16" height="11" rx="3" fill="#8E5847" />
        </g>
      </g>
    `;
  }

  // =========================================================================
  // ARTICULATED 2D CHARACTER RIG V2: THE YOUNG SON
  // Sculpted graceful proportions, expressive contoured profile, organic cloth drape
  // =========================================================================
  function sonRig({
    id = "son",
    prefix = "g",
    worn = false,
    hasBag = true,
    bagFull = true,
    mood = "eager", // eager | celebrating | weary | repentant | relieved
    facing = 1,
    rimColor = "#EED191",
  }) {
    const tunicFill = worn ? `url(#${prefix}-son-tunic-worn)` : `url(#${prefix}-son-tunic)`;
    const cloakFill = worn ? `url(#${prefix}-son-cloak-worn)` : `url(#${prefix}-son-cloak)`;
    const sashColor = worn ? "#77716B" : "#B97863";
    const sashShadow = worn ? "#544F4B" : "#8D5646";
    const skin = worn ? "#B78F75" : PAL.skinLight;
    const skinShade = worn ? "#8A6751" : PAL.skinMid;
    const headTilt = mood === "repentant" ? 21 : mood === "weary" ? 15 : mood === "eager" || mood === "celebrating" ? -4 : 0;

    const browPath =
      mood === "weary" || mood === "repentant"
        ? "M7 -36 Q15 -41 22 -35"
        : mood === "eager" || mood === "celebrating"
          ? "M8 -39 Q15 -43 22 -38"
          : "M8 -38 Q15 -41 21 -37";

    const eyePath =
      mood === "weary" || mood === "repentant"
        ? "M11 -29 Q17 -26 22 -29"
        : "M11 -30 Q17 -33 23 -29";

    const mouthPath =
      mood === "celebrating"
        ? "M16 -14 Q22 -8 27 -15"
        : mood === "eager"
          ? "M17 -14 Q22 -11 26 -15"
          : "M17 -12 Q22 -14 25 -12";

    return `
      <g id="${id}" class="char-son">
        <g id="${id}-flip" transform="scale(${facing}, 1)">
          <ellipse id="${id}-shadow" cx="0" cy="5" rx="46" ry="11" fill="#202124" opacity="0.30" />

          <g id="${id}-body">
            <!-- Sweeping draped cloak back panel -->
            <g id="${id}-cloak-back" transform="translate(-8, -218)">
              <path d="M-12 0 C-38 46 -58 106 -70 166 C-44 170 -18 162 8 148 C4 92 4 42 -2 0 Z" fill="${cloakFill}" opacity="0.94" />
              <path d="M-24 22 C-42 74 -52 122 -58 160" fill="none" stroke="#202124" stroke-width="1.8" opacity="0.18" />
              ${worn ? `<path d="M-70 166 L-56 150 L-42 168 L-24 152 L-8 160 L8 148" fill="none" stroke="#2B3945" stroke-width="2.2" opacity="0.65" />` : ""}
            </g>

            <!-- Back leg (pivot at hip: -4, -108) -->
            <g id="${id}-back-leg" transform="translate(-4, -108)">
              <path d="M-11 0 C-12 28 -8 58 -12 102 L11 102 C10 62 11 28 11 0 Z" fill="${skinShade}" />
              <path d="M-14 98 L22 98 C25 103 23 108 18 108 L-14 108 Z" fill="#524036" />
              <path d="M-8 94 L12 102 M-6 86 L8 96" stroke="#755C4C" stroke-width="2.2" />
            </g>

            <!-- Front leg (pivot at hip: 6, -108) -->
            <g id="${id}-front-leg" transform="translate(6, -108)">
              <path d="M-11 0 C-11 28 -7 58 -11 102 L12 102 C11 62 12 28 12 0 Z" fill="${skin}" />
              <path d="M-13 98 L24 98 C27 103 25 108 20 108 L-13 108 Z" fill="#5E483C" />
              <path d="M-8 94 L13 102 M-6 86 L9 96" stroke="#8C705C" stroke-width="2.2" />
            </g>

            <!-- Back arm (pivot at shoulder: 12, -216) -->
            <g id="${id}-back-arm" transform="translate(12, -216)">
              <path d="M-8 -4 C2 24 10 56 14 88 L2 92 C-4 60 -10 28 -16 2 Z" fill="${skinShade}" />
              <path d="M-14 -8 C-2 -8 10 6 12 28 L-6 34 C-12 18 -16 4 -14 -8 Z" fill="${tunicFill}" opacity="0.9" />
              <ellipse cx="9" cy="92" rx="7" ry="9" fill="${skinShade}" />
            </g>

            <!-- Graceful Tapered Torso & Pleated Linen Tunic -->
            <g id="${id}-torso">
              <!-- Draped knee-length pleated tunic skirt -->
              <path d="M-24 -154 L26 -154 C32 -128 38 -98 40 -72 C14 -62 -16 -62 -40 -72 C-34 -98 -28 -128 -24 -154 Z" fill="${tunicFill}" />
              ${worn ? `<path d="M-40 -72 L-26 -82 L-10 -68 L6 -78 L22 -66 L40 -72" fill="none" stroke="#4D4A47" stroke-width="2.5" opacity="0.62" />` : ""}
              <path d="M-10 -150 C-12 -122 -14 -96 -16 -70 M8 -150 C12 -122 14 -96 18 -70" fill="none" stroke="#202124" stroke-width="1.6" opacity="0.16" />

              <!-- Tapered athletic upper tunic -->
              <path d="M-28 -226 C-12 -238 14 -238 28 -222 C30 -196 28 -172 26 -152 L-24 -152 C-26 -174 -28 -200 -28 -226 Z" fill="${tunicFill}" />
              <!-- Soft sunlit chest rim highlight -->
              <path d="M27 -222 C29 -196 28 -172 26 -152 C32 -126 36 -98 39 -72" fill="none" stroke="${rimColor}" stroke-width="2.4" opacity="0.56" />

              <!-- Woven terracotta waist sash & trailing fold -->
              <path d="M-26 -164 Q2 -160 28 -164 L27 -146 Q2 -142 -25 -146 Z" fill="${sashColor}" />
              <path d="M-25 -154 Q2 -150 27 -154" stroke="${sashShadow}" stroke-width="2.8" opacity="0.58" />
              <path d="M-16 -148 C-20 -132 -24 -116 -26 -98 L-10 -96 C-8 -114 -6 -132 -4 -148 Z" fill="${sashColor}" />

              <!-- Draped shoulder cloak collar wrap -->
              <path d="M-30 -226 C-12 -240 14 -238 26 -224 C10 -204 -10 -194 -26 -180 Z" fill="${cloakFill}" />
              <path d="M-30 -224 C-38 -196 -36 -166 -26 -142 L-12 -156 C-16 -178 -14 -202 -6 -220 Z" fill="${cloakFill}" />

              ${
                hasBag
                  ? `
              <g id="${id}-satchel">
                <path d="M18 -226 L-26 -144" stroke="#6E4E3D" stroke-width="7" stroke-linecap="round" />
                ${
                  bagFull
                    ? `<path d="M-50 -154 C-56 -132 -54 -104 -34 -98 C-16 -94 -4 -112 -10 -138 C-12 -150 -28 -158 -50 -154 Z" fill="#8E5C45" />
                       <path d="M-50 -152 C-34 -138 -18 -138 -10 -148" fill="none" stroke="#5A3929" stroke-width="3.5" />
                       <circle cx="-30" cy="-136" r="3.4" fill="#D8B36A" />`
                    : `<path d="M-46 -150 C-50 -134 -42 -118 -28 -116 C-18 -116 -14 -128 -18 -144 Z" fill="#705344" />`
                }
              </g>
              `
                  : ""
              }
            </g>

            <!-- Sculpted Neck & Expressive Stylized Head (pivot at 2, -236) -->
            <g id="${id}-head" transform="translate(2, -236) rotate(${headTilt})">
              <path d="M-10 -12 L8 -12 L8 10 C2 14 -6 14 -10 10 Z" fill="${skinShade}" />
              <!-- Contoured natural profile (forehead, nose bridge, lips, chin, jaw) -->
              <path d="M-16 -46 C-16 -66 4 -74 18 -66 C26 -60 28 -48 28 -38 L34 -26 L27 -22 L28 -16 L24 -13 C24 -5 16 1 5 1 C-9 1 -18 -16 -16 -46 Z" fill="${skin}" />
              <path d="M18 -64 C26 -58 27 -48 27 -38 L32 -26" fill="none" stroke="${rimColor}" stroke-width="2" opacity="0.62" />
              <!-- Expressive brow, eye & mouth -->
              <path d="${browPath}" fill="none" stroke="#202124" stroke-width="2.8" stroke-linecap="round" />
              <path d="${eyePath}" fill="none" stroke="#202124" stroke-width="2.4" stroke-linecap="round" />
              <path d="${mouthPath}" fill="none" stroke="#7A5240" stroke-width="2" stroke-linecap="round" />
              <!-- Layered wavy windswept biblical hair -->
              <path d="M-26 -38 C-28 -66 -6 -82 18 -76 C30 -72 34 -56 26 -48 C16 -54 4 -54 -6 -44 C-10 -34 -8 -18 -14 -4 C-22 -8 -28 -20 -26 -38 Z" fill="#202124" />
              <path d="M-24 -20 C-30 -12 -28 -2 -20 4 C-16 -4 -14 -12 -14 -20 Z" fill="#202124" />
              <path d="M-16 -68 C-2 -76 12 -76 22 -68" fill="none" stroke="#53565C" stroke-width="2.5" stroke-linecap="round" opacity="0.58" />
            </g>

            <!-- Front arm (pivot at shoulder: -14, -214) -->
            <g id="${id}-front-arm" transform="translate(-14, -214)">
              <path d="M-12 -4 C-18 16 -16 36 -10 50 L12 46 C12 24 10 8 4 -6 Z" fill="${tunicFill}" />
              <path d="M-8 44 C-6 68 -2 88 2 104 L14 102 C12 82 10 64 10 42 Z" fill="${skin}" />
              <ellipse cx="8" cy="107" rx="7.5" ry="9.5" fill="${skin}" />
            </g>
          </g>
        </g>
      </g>
    `;
  }

  // =========================================================================
  // ARTICULATED 2D CHARACTER RIG V2: THE ELDERLY FATHER
  // =========================================================================
  function fatherRig({
    id = "father",
    prefix = "g",
    facing = 1,
    running = false,
    rimColor = "#EED191",
  }) {
    const mantlePath = running
      ? "M-16 -228 C-66 -204 -126 -158 -178 -112 C-138 -72 -92 -48 -38 -42 C-16 -96 -6 -162 -4 -226 Z"
      : "M-26 -230 C-48 -166 -56 -88 -54 -14 C-24 -8 10 -8 34 -16 C38 -94 36 -170 24 -228 Z";

    return `
      <g id="${id}" class="char-father">
        <g id="${id}-flip" transform="scale(${facing}, 1)">
          <ellipse id="${id}-shadow" cx="0" cy="5" rx="${running ? 66 : 50}" ry="11" fill="#202124" opacity="0.30" />

          <g id="${id}-body">
            <!-- Sweeping Deep-Blue Outer Mantle -->
            <g id="${id}-mantle">
              <path d="${mantlePath}" fill="url(#${prefix}-father-cloak)" />
              <path d="${running ? "M-22 -220 C-66 -194 -118 -150 -168 -112" : "M-24 -226 C-44 -162 -50 -88 -48 -18"}" fill="none" stroke="${rimColor}" stroke-width="2.6" opacity="0.6" />
              ${running ? `<path d="M-34 -162 C-74 -138 -112 -106 -144 -86" fill="none" stroke="#607D8B" stroke-width="2.4" opacity="0.45" />` : ""}
            </g>

            <!-- Back leg (pivot at hip: -6, -98) -->
            <g id="${id}-back-leg" transform="translate(-6, -98)">
              <path d="M-11 0 L-8 54 L-12 96 L11 96 L8 50 L11 0 Z" fill="#9E775D" />
              <path d="M-14 92 L22 92 C25 97 23 102 18 102 L-14 102 Z" fill="#4D3B31" />
            </g>

            <!-- Front leg (pivot at hip: 8, -98) -->
            <g id="${id}-front-leg" transform="translate(8, -98)">
              <path d="M-11 0 L-7 54 L-11 96 L12 96 L9 50 L12 0 Z" fill="${PAL.skinMid}" />
              <path d="M-13 92 L24 92 C27 97 25 102 20 102 L-13 102 Z" fill="#5A4539" />
            </g>

            <!-- Back arm (pivot at shoulder: 16, -216) -->
            <g id="${id}-back-arm" transform="translate(16, -216)">
              <path d="M-8 -6 C10 18 22 46 32 76 L18 82 C6 54 -6 26 -16 4 Z" fill="#253B4D" />
              <ellipse cx="27" cy="82" rx="8" ry="9" fill="${PAL.skinMid}" />
            </g>

            <!-- Long Humble Warm-Cream Inner Robe + Deep-Blue Mantle Lapels -->
            <g id="${id}-robe">
              <path d="M-26 -230 C-10 -240 18 -240 30 -224 L42 -18 C14 -8 -18 -8 -42 -20 Z" fill="url(#${prefix}-son-tunic)" />
              <path d="M-30 -228 C-16 -242 16 -242 30 -224 L26 -162 C12 -176 -4 -178 -16 -162 L-24 -20 L-46 -24 C-46 -102 -42 -174 -30 -228 Z" fill="url(#${prefix}-father-cloak)" />
              <!-- Soft muted gold woven sash -->
              <path d="M-18 -162 Q8 -158 32 -162 L32 -145 Q8 -141 -18 -145 Z" fill="#D8B36A" />
              <path d="M-18 -153 Q8 -149 32 -153" stroke="#AD8A47" stroke-width="2.5" opacity="0.62" />
              <!-- Sunlit front rim highlight -->
              <path d="M30 -224 L40 -20" fill="none" stroke="${rimColor}" stroke-width="2.5" opacity="0.58" />
            </g>

            <!-- Elderly Serene Sculpted Head with Silver Hair & Soft Beard -->
            <g id="${id}-head" transform="translate(4, -240)">
              <rect x="-10" y="-10" width="20" height="20" rx="8" fill="${PAL.skinMid}" />
              <path d="M-16 -46 C-16 -66 4 -74 19 -66 C28 -60 30 -48 29 -36 L35 -26 L28 -21 C27 -8 18 0 6 0 C-8 0 -18 -16 -16 -46 Z" fill="${PAL.skinLight}" />
              <!-- Loving soft eye & silver brow -->
              <path d="M9 -42 Q16 -46 24 -41" fill="none" stroke="#ECE7DE" stroke-width="3" stroke-linecap="round" />
              <path d="M12 -33 Q17 -35 23 -32" fill="none" stroke="#253B4D" stroke-width="2.3" stroke-linecap="round" />
              <!-- Flowing silver-white hair -->
              <path d="M-25 -40 C-27 -68 -4 -82 18 -76 C29 -72 31 -60 22 -54 C10 -58 -4 -54 -10 -42 C-14 -32 -12 -18 -15 -6 C-22 -12 -25 -24 -25 -40 Z" fill="#EFECE6" />
              <path d="M-18 -66 C-4 -74 10 -74 20 -68" fill="none" stroke="#FFFDF9" stroke-width="2.6" stroke-linecap="round" />
              <!-- Soft full sculpted white beard -->
              <path d="M-8 -24 C-10 -4 0 14 16 14 C28 14 35 1 32 -14 C28 -18 22 -20 14 -18 C6 -18 -2 -20 -8 -24 Z" fill="#F2EFE9" />
              <path d="M-4 -8 C4 5 18 7 27 -2" fill="none" stroke="#D5CFC3" stroke-width="2.2" opacity="0.72" />
              <path d="M14 -18 Q24 -20 31 -15" fill="none" stroke="#E5E0D5" stroke-width="3.5" stroke-linecap="round" />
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
    if (fa) fa.setAttribute("transform", `translate(-14, ${opts.isFather ? -214 : -214}) rotate(${(opts.frontArmBase ?? 0) - s * armSwing})`);
    if (ba) ba.setAttribute("transform", `translate(${opts.isFather ? 16 : 12}, ${opts.isFather ? -216 : -216}) rotate(${(opts.backArmBase ?? 0) + s * armSwing})`);
    if (cloak) {
      if (opts.isFather) {
        cloak.setAttribute("transform", `rotate(${(c * cloakSway).toFixed(2)} -16 -220)`);
      } else {
        cloak.setAttribute("transform", `translate(-8, -218) rotate(${(cloakSway + c * (cloakSway * 0.6)).toFixed(2)})`);
      }
    }
    if (head) head.setAttribute("transform", `translate(${opts.isFather ? 4 : 2}, ${opts.isFather ? -240 : -236}) rotate(${(headBase + c * 2.2).toFixed(2)})`);
    if (satchel) satchel.setAttribute("transform", `translate(0, ${(Math.abs(c) * 3.5).toFixed(2)})`);
  }

  // SCENE 3 HERO V2: SON SEATED ALONE WITH EMPTY LEATHER SATCHEL
  function sonSeatedEmptyBag(prefix = "s3") {
    return `
      <g id="s3-son-seated" transform="translate(515, 1275)">
        <ellipse cx="12" cy="18" rx="150" ry="26" fill="#131E28" opacity="0.62" />

        <!-- Huddled worn slate cloak -->
        <path d="M-86 -16 C-94 -120 -78 -216 -32 -248 C14 -256 46 -224 52 -168 C42 -106 38 -42 30 12 L-86 12 Z" fill="url(#${prefix}-son-cloak-worn)" />
        <path d="M-74 -48 C-78 -118 -66 -184 -32 -232" fill="none" stroke="#8CA4B4" stroke-width="2.5" opacity="0.45" />

        <!-- Drawn-up knees & dusty linen tunic -->
        <path d="M-68 12 C-62 -62 -28 -118 22 -128 C64 -134 88 -94 76 -34 L54 14 Z" fill="url(#${prefix}-son-tunic-worn)" />
        <path d="M44 -18 L72 6 L98 6 C104 12 100 18 92 18 L52 18 Z" fill="#8C6A55" />
        <path d="M52 10 L96 10 L98 18 L50 18 Z" fill="#463932" />

        <!-- Upper hunched torso -->
        <path d="M-54 -136 C-50 -204 -18 -244 20 -240 C48 -236 62 -200 52 -140 L-36 -122 Z" fill="url(#${prefix}-son-tunic-worn)" />
        <path d="M-44 -146 Q4 -132 48 -144 L44 -128 Q2 -118 -46 -130 Z" fill="#8A6154" opacity="0.72" />
        <path d="M-52 -184 C-44 -226 -14 -244 20 -240" fill="none" stroke="#9EB5C4" stroke-width="3" opacity="0.58" />

        <!-- Sculpted bowed head -->
        <g id="s3-son-head" transform="translate(24, -238) rotate(22)">
          <rect x="-10" y="-10" width="18" height="22" rx="7" fill="#9A755E" />
          <path d="M-16 -42 C-16 -62 4 -70 20 -62 C29 -56 31 -42 30 -30 L35 -20 L28 -16 C27 -6 18 2 6 2 C-10 2 -18 -14 -16 -42 Z" fill="#B89075" />
          <path d="M10 -34 Q17 -39 24 -32" fill="none" stroke="#202124" stroke-width="2.6" stroke-linecap="round" />
          <path d="M12 -24 Q18 -21 23 -24" fill="none" stroke="#202124" stroke-width="2.3" stroke-linecap="round" />
          <path d="M-24 -36 C-26 -64 -6 -78 20 -72 C32 -68 36 -54 28 -44 C18 -50 4 -50 -6 -40 C-10 -30 -8 -16 -14 -4 C-22 -10 -24 -22 -24 -36 Z" fill="#202124" />
        </g>

        <!-- Forearm clutching EMPTY UPSIDE-DOWN LEATHER SATCHEL -->
        <g id="s3-bag-arm" transform="translate(24, -182)">
          <path d="M-10 -6 C16 20 44 38 78 44 L76 62 C38 56 8 36 -18 12 Z" fill="#B89075" />
          <path d="M-18 -10 C-2 0 18 16 28 30 L10 44 C-4 28 -16 14 -24 4 Z" fill="url(#${prefix}-son-tunic-worn)" />
          <ellipse cx="82" cy="54" rx="12" ry="10" fill="#B89075" />
          <g id="s3-empty-bag" transform="translate(86, 56)">
            <path d="M-14 0 C-26 24 -28 54 -16 70 C-4 62 12 62 24 72 C32 54 28 24 14 0 Z" fill="#704D3E" />
            <path d="M-16 68 Q4 54 24 70" fill="none" stroke="#202124" stroke-width="6" stroke-linecap="round" />
            <g id="s3-bag-dust" fill="#C4B5A3">
              <circle cx="-4" cy="84" r="3" opacity="0.65" />
              <circle cx="8" cy="96" r="2.3" opacity="0.5" />
              <circle cx="0" cy="112" r="2.6" opacity="0.45" />
              <circle cx="12" cy="124" r="1.8" opacity="0.35" />
              <circle cx="-6" cy="134" r="2" opacity="0.3" />
            </g>
          </g>
        </g>
      </g>
    `;
  }

  // SCENE 4 HERO V2: HUMBLE FARMYARD WITH SPLIT-RAIL FENCE, TROUGHS & STYLIZED PIG SILHOUETTES
  function farmyardPigsAndTrough() {
    return `
      <g id="s4-farmyard">
        <!-- Wooden trough filled with carob pods -->
        <g transform="translate(550, 1295)">
          <ellipse cx="0" cy="24" rx="192" ry="22" fill="#182530" opacity="0.48" />
          <path d="M-138 -18 Q-65 -46 0 -32 Q72 -48 138 -18 Z" fill="#78695C" />
          <path d="M-108 -20 Q-40 -36 30 -24 Q85 -34 118 -18 Z" fill="#927D6D" opacity="0.7" />
          <polygon points="-158,-18 158,-18 136,28 -136,28" fill="#59463B" />
          <polygon points="-158,-18 158,-18 152,-6 -152,-6" fill="#765E50" />
          <line x1="-144" y1="6" x2="144" y2="6" stroke="#3E3028" stroke-width="3" />
        </g>

        <!-- Stylized gentle farm pig silhouettes -->
        <g id="s4-pig-1" transform="translate(335, 1300)">
          <ellipse cx="0" cy="14" rx="78" ry="14" fill="#182530" opacity="0.44" />
          <path d="M-64 -26 C-66 -74 -26 -98 22 -94 C54 -92 78 -72 88 -42 L102 -28 L96 -16 L76 -18 C64 -6 46 -4 26 -6 L24 14 L10 14 L8 -6 L-26 -6 L-30 14 L-44 14 L-46 -10 C-58 -14 -64 -20 -64 -26 Z" fill="#465662" />
          <path d="M-56 -56 C-28 -88 32 -92 76 -62" fill="none" stroke="#8297A5" stroke-width="2.5" opacity="0.48" />
          <path d="M54 -84 C68 -96 80 -88 74 -70 Z" fill="#3B4954" />
        </g>

        <g id="s4-pig-2" transform="translate(765, 1312) scale(-0.92, 0.92)">
          <ellipse cx="0" cy="14" rx="78" ry="14" fill="#182530" opacity="0.44" />
          <path d="M-64 -26 C-66 -74 -26 -98 22 -94 C54 -92 78 -72 88 -42 L102 -28 L96 -16 L76 -18 C64 -6 46 -4 26 -6 L24 14 L10 14 L8 -6 L-26 -6 L-30 14 L-44 14 L-46 -10 C-58 -14 -64 -20 -64 -26 Z" fill="#394854" />
          <path d="M-56 -56 C-28 -88 32 -92 76 -62" fill="none" stroke="#748998" stroke-width="2.5" opacity="0.44" />
          <path d="M54 -84 C68 -96 80 -88 74 -70 Z" fill="#2E3B46" />
        </g>

        <g id="s4-pig-3" transform="translate(650, 1215) scale(0.68)">
          <path d="M-64 -26 C-66 -74 -26 -98 22 -94 C54 -92 78 -72 88 -42 L102 -28 L96 -16 L76 -18 C64 -6 46 -4 26 -6 L24 14 L10 14 L8 -6 L-26 -6 L-30 14 L-44 14 L-46 -10 C-58 -14 -64 -20 -64 -26 Z" fill="#526470" opacity="0.72" />
        </g>

        <!-- Rustic split-rail wooden fence -->
        <g id="s4-fence">
          <rect x="112" y="962" width="28" height="276" rx="4" fill="#463830" />
          <rect x="444" y="958" width="28" height="280" rx="4" fill="#4B3B33" />
          <rect x="780" y="964" width="28" height="270" rx="4" fill="#463830" />
          <rect x="40" y="1008" width="1000" height="20" rx="4" fill="#5B483E" />
          <rect x="40" y="1008" width="1000" height="5" rx="2" fill="#826D60" opacity="0.52" />
          <rect x="40" y="1098" width="1000" height="18" rx="4" fill="#4E3E35" />
        </g>
      </g>
    `;
  }

  // SCENE 5 HERO V2: WARM HOME MEMORY INTERIOR (Artisan bread, clay pitcher, oil lamp, Father waiting)
  function homeMemoryInterior(prefix = "s5") {
    return `
      <g id="s5-interior">
        <rect x="0" y="0" width="1080" height="2250" fill="#F2E9DB" />
        <!-- Sculpted vaulted stone archway framing the warm home memory -->
        <path d="M0 0 L1080 0 L1080 2250 L0 2250 Z M112 2250 L112 560 C112 310 304 170 540 170 C776 170 968 310 968 560 L968 2250 Z" fill="#D5C4AC" fill-rule="evenodd" opacity="0.62" />

        <!-- Open arched Judean window overlooking sunlit valley hills -->
        <g transform="translate(650, 740)">
          <path d="M-168 214 L-168 -60 C-168 -160 -94 -228 0 -228 C94 -228 168 -160 168 -60 L168 214 Z" fill="#C0AB8F" />
          <clipPath id="${prefix}-win-clip">
            <path d="M-148 198 L-148 -56 C-148 -142 -82 -204 0 -204 C82 -204 148 -142 148 -56 L148 198 Z" />
          </clipPath>
          <g clip-path="url(#${prefix}-win-clip)">
            <rect x="-160" y="-220" width="320" height="430" fill="#F8E8CB" />
            <circle cx="24" cy="36" r="145" fill="url(#${prefix}-warm-glow)" opacity="0.9" />
            <path d="M-170 95 Q-50 45 45 86 Q125 65 175 102 L175 210 L-170 210 Z" fill="#B8A48A" />
            <path d="M-170 135 Q-30 105 90 138 Q145 128 175 148 L175 210 L-170 210 Z" fill="#8B9A85" />
          </g>
          <rect x="-184" y="196" width="368" height="22" rx="4" fill="#D8C8B2" />
        </g>

        <!-- THE ELDERLY FATHER waiting patiently by the window -->
        <g id="s5-father-waiting" transform="translate(645, 1140) scale(1.18)">
          ${fatherRig({ id: "s5-father", prefix, facing: 1, running: false, rimColor: "#FFFDF9" })}
        </g>

        <!-- Expanding warm volumetric glow from the oil lamp -->
        <circle id="s5-lamp-aura-big" cx="380" cy="1010" r="460" fill="url(#${prefix}-warm-glow)" opacity="0.64" />

        <!-- Warm Wooden Family Table with woven cloth runner, artisan bread, pitcher & glowing oil lamp -->
        <g id="s5-table" transform="translate(0, 1085)">
          <polygon points="80,0 740,0 785,48 35,48" fill="#8A6C56" />
          <!-- Woven cream linen table runner -->
          <polygon points="295,0 475,0 492,48 278,48" fill="#F8F5F0" opacity="0.78" />
          <polygon points="278,48 492,48 492,86 278,86" fill="#E4D8C6" opacity="0.88" />
          <rect x="35" y="48" width="750" height="22" rx="3" fill="#685040" />
          <rect x="115" y="70" width="36" height="390" fill="#5B4638" />
          <rect x="655" y="70" width="36" height="390" fill="#5B4638" />

          <!-- Warm flatbread loaves on clay platter -->
          <g transform="translate(208, 2)">
            <ellipse cx="0" cy="-2" rx="84" ry="14" fill="#5A4537" opacity="0.35" />
            <ellipse cx="0" cy="-6" rx="78" ry="13" fill="#C9B79F" />
            <ellipse cx="-16" cy="-22" rx="48" ry="22" fill="#D6AE72" />
            <ellipse cx="22" cy="-16" rx="42" ry="19" fill="#C4975B" />
            <path d="M-36 -26 Q-14 -36 12 -24" fill="none" stroke="#F8F5F0" stroke-width="2.5" opacity="0.58" />
          </g>
          <!-- Terracotta clay pitcher -->
          <g transform="translate(525, -4)">
            <ellipse cx="0" cy="-38" rx="30" ry="42" fill="#B97863" />
            <ellipse cx="-9" cy="-42" rx="9" ry="22" fill="#E0AC96" opacity="0.48" />
            <path d="M24 -64 C46 -64 46 -26 24 -22" fill="none" stroke="#9C604E" stroke-width="8" stroke-linecap="round" />
            <rect x="-13" y="-92" width="26" height="20" rx="4" fill="#A56653" />
          </g>

          <!-- SCULPTED ANCIENT TERRACOTTA OIL LAMP WITH LIVING FLAME -->
          <g id="s5-oil-lamp" transform="translate(380, -4)">
            <ellipse cx="0" cy="4" rx="68" ry="12" fill="#463327" opacity="0.38" />
            <path d="M-54 -14 C-56 -36 -26 -46 6 -44 C32 -42 52 -32 64 -26 C52 -10 34 2 0 2 C-30 2 -52 -4 -54 -14 Z" fill="#B97863" />
            <path d="M-36 -32 C-16 -40 16 -38 38 -30" fill="none" stroke="#E5B79E" stroke-width="3" opacity="0.58" />
            <path d="M-50 -24 C-68 -36 -66 -12 -48 -10" fill="none" stroke="#9A5F4D" stroke-width="6" />
            <g id="s5-flame" transform="translate(60, -34)">
              <circle cx="0" cy="-16" r="115" fill="url(#${prefix}-warm-glow)" opacity="0.9" />
              <path d="M0 0 C-14 -14 -12 -40 0 -58 C12 -40 14 -14 0 0 Z" fill="#D8B36A" filter="url(#${prefix}-soft-glow)" />
              <path d="M0 -4 C-7 -14 -6 -30 0 -42 C6 -30 7 -14 0 -4 Z" fill="#FFFDF9" />
            </g>
          </g>
        </g>
      </g>
    `;
  }

  // =========================================================================
  // SCENE 8 HERO V2: REDESIGNED EMBRACE CHOREOGRAPHY (NO SYNTHETIC WHITE WIRE LOOP!)
  // Sculpted, deeply emotional Father & Son kneeling -> lifted -> tender full embrace
  // =========================================================================
  function embraceChoreography(prefix = "s8") {
    return `
      <g id="s8-embrace-stage" transform="translate(540, 1275)">
        <!-- Soft amber dawn aura behind their silhouettes -->
        <circle id="s8-aura-core" cx="0" cy="-270" r="350" fill="url(#${prefix}-amber-aura)" opacity="0.72" />
        <ellipse cx="0" cy="18" rx="225" ry="30" fill="#3B2E22" opacity="0.28" />

        <!-- PHASE 1 (0.0 - 2.0s): Humble Son sinking to one knee; Father bending warmly to lift him -->
        <g id="s8-phase-kneel">
          <g id="s8-son-kneeling" transform="translate(-96, 12) scale(1.24)">
            <path d="M-40 -52 L-64 6 L-18 10 L-8 -36 Z" fill="#9E7961" />
            <path d="M-10 -56 L28 -54 L30 6 L10 6 L10 -34 L-12 -34 Z" fill="#B89075" />
            <path d="M-46 -138 C-34 -184 4 -194 34 -168 L36 -56 L-44 -48 Z" fill="url(#${prefix}-son-tunic-worn)" />
            <path d="M-54 -144 C-74 -96 -76 -44 -64 4 L-18 -8 C-22 -52 -20 -100 -10 -144 Z" fill="url(#${prefix}-son-cloak-worn)" />
            <path d="M18 -154 C42 -140 62 -128 82 -136 L78 -120 C52 -114 28 -124 6 -138 Z" fill="#B89075" />
            <g transform="translate(26, -184) rotate(28)">
              <path d="M-16 -40 C-16 -60 4 -68 20 -60 C29 -54 31 -40 30 -28 L34 -18 L28 -14 C26 -4 18 2 6 2 C-10 2 -18 -14 -16 -40 Z" fill="#B89075" />
              <path d="M12 -24 Q18 -21 23 -24" fill="none" stroke="#202124" stroke-width="2.2" stroke-linecap="round" />
              <path d="M-24 -36 C-26 -62 -6 -76 20 -70 C32 -66 36 -52 28 -42 C18 -48 4 -48 -6 -38 C-10 -28 -8 -16 -14 -4 C-22 -10 -24 -22 -24 -36 Z" fill="#202124" />
            </g>
          </g>

          <g id="s8-father-lifting" transform="translate(116, 0) scale(1.26)">
            <path d="M-24 -22 L12 -22 L18 -122 L-16 -122 Z" fill="url(#${prefix}-son-tunic)" />
            <path d="M-12 -236 C44 -216 88 -156 112 -70 L34 -14 C22 -86 14 -162 -12 -236 Z" fill="url(#${prefix}-father-cloak)" />
            <path d="M-48 -196 C-34 -236 8 -244 34 -220 L26 -110 L-42 -118 Z" fill="url(#${prefix}-father-cloak)" />
            <path d="M-36 -158 L28 -150 L26 -136 L-38 -144 Z" fill="#D8B36A" />
            <path d="M-40 -202 C-76 -184 -108 -164 -138 -152 L-132 -134 C-98 -146 -64 -164 -28 -182 Z" fill="url(#${prefix}-father-cloak)" />
            <ellipse cx="-142" cy="-143" rx="11" ry="9" fill="${PAL.skinLight}" />
            <g transform="translate(-44, -226) scale(-1, 1) rotate(22)">
              <path d="M-16 -44 C-16 -64 4 -72 19 -64 C29 -58 31 -44 30 -32 L34 -24 L28 -20 C27 -8 18 0 6 0 C-8 0 -18 -16 -16 -44 Z" fill="${PAL.skinLight}" />
              <path d="M11 -33 Q17 -37 23 -32" fill="none" stroke="#253B4D" stroke-width="2.3" stroke-linecap="round" />
              <path d="M-24 -38 C-26 -64 -4 -78 18 -72 C28 -68 30 -58 22 -52 C10 -56 -4 -52 -10 -40 C-14 -30 -12 -18 -14 -8 C-21 -14 -24 -26 -24 -38 Z" fill="#EFECE6" />
              <path d="M-8 -22 C-10 -4 0 14 16 14 C28 14 34 2 32 -12 C28 -16 22 -18 14 -16 C6 -16 -2 -18 -8 -22 Z" fill="#F2EFE9" />
            </g>
          </g>
        </g>

        <!-- PHASE 2 (1.85 - 5.0s): TENDER INTERLOCKING STANDING EMBRACE (Organic golden rim lighting!) -->
        <g id="s8-phase-hug" opacity="0" transform="scale(1.36)">
          <!-- Lower draped robes & grounded sandals -->
          <path d="M-54 -28 L-6 -28 L-2 -148 L-58 -148 Z" fill="url(#${prefix}-son-tunic-worn)" />
          <path d="M-48 -28 L-44 6 L-22 6 L-26 -28 Z" fill="#B58D72" />
          <path d="M-4 -20 L58 -20 L54 -158 L-6 -158 Z" fill="url(#${prefix}-son-tunic)" />
          <path d="M16 -20 L20 6 L46 6 L42 -20 Z" fill="${PAL.skinMid}" />

          <!-- Father's sweeping deep-blue mantle enveloping them both in shelter -->
          <path d="M-20 -248 C20 -264 70 -246 82 -192 C92 -130 90 -62 76 -14 C42 -6 0 -8 -20 -20 Z" fill="url(#${prefix}-father-cloak)" />
          <!-- Son's worn slate cloak hanging behind left -->
          <path d="M-66 -224 C-88 -164 -90 -92 -76 -24 L-36 -28 L-34 -222 Z" fill="url(#${prefix}-son-cloak-worn)" />

          <!-- Son's upper torso leaning softly into Father's chest -->
          <path d="M-64 -228 C-46 -244 -14 -242 4 -222 L-2 -136 L-62 -142 Z" fill="url(#${prefix}-son-tunic-worn)" />
          <!-- Son's grateful arm holding tightly around Father's waist -->
          <path d="M-46 -196 C-12 -180 26 -174 56 -180 L54 -160 C18 -154 -20 -162 -52 -178 Z" fill="#C49A7D" />
          <ellipse cx="58" cy="-170" rx="10" ry="8" fill="#C49A7D" />

          <!-- Son's tear-relieved face resting peacefully on Father's shoulder -->
          <g id="s8-hug-son-head" transform="translate(-26, -248) rotate(14)">
            <path d="M-16 -42 C-16 -62 4 -70 20 -62 C29 -56 31 -42 30 -28 L34 -20 L28 -16 C26 -6 18 2 6 2 C-10 2 -18 -14 -16 -42 Z" fill="#CCA285" />
            <!-- Eyes softly closed in quiet relief -->
            <path d="M10 -34 Q17 -37 23 -33" fill="none" stroke="#202124" stroke-width="2.2" stroke-linecap="round" />
            <path d="M11 -25 Q17 -22 23 -26" fill="none" stroke="#202124" stroke-width="2.4" stroke-linecap="round" />
            <path d="M16 -14 Q21 -12 25 -15" fill="none" stroke="#855A47" stroke-width="1.8" stroke-linecap="round" />
            <path d="M-24 -36 C-26 -64 -6 -78 20 -72 C32 -68 36 -54 28 -44 C18 -50 4 -50 -6 -40 C-10 -30 -8 -16 -14 -4 C-22 -10 -24 -22 -24 -36 Z" fill="#202124" />
            <path d="M-20 -60 C-8 -74 10 -76 24 -68" fill="none" stroke="#EED191" stroke-width="2.8" stroke-linecap="round" opacity="0.78" />
          </g>

          <!-- Father's loving head bowed tenderly against Son's hair -->
          <g id="s8-hug-father-head" transform="translate(22, -264) scale(-1, 1) rotate(17)">
            <path d="M-16 -44 C-16 -64 4 -72 19 -64 C29 -58 31 -44 30 -32 L34 -24 L28 -20 C27 -8 18 0 6 0 C-8 0 -18 -16 -16 -44 Z" fill="${PAL.skinLight}" />
            <path d="M10 -34 Q17 -31 23 -35" fill="none" stroke="#253B4D" stroke-width="2.4" stroke-linecap="round" />
            <path d="M-24 -38 C-26 -64 -4 -78 18 -72 C28 -68 30 -58 22 -52 C10 -56 -4 -52 -10 -40 C-14 -30 -12 -18 -14 -8 C-21 -14 -24 -26 -24 -38 Z" fill="#EFECE6" />
            <path d="M-8 -22 C-10 -4 0 14 16 14 C28 14 34 2 32 -12 C28 -16 22 -18 14 -16 C6 -16 -2 -18 -8 -22 Z" fill="#F2EFE9" />
            <path d="M-20 -62 C-4 -76 14 -74 26 -64" fill="none" stroke="#FFFDF9" stroke-width="2.8" stroke-linecap="round" opacity="0.82" />
          </g>

          <!-- Father's protective arm & gentle hand cradling Son's shoulder -->
          <path d="M48 -218 C14 -210 -22 -208 -54 -214 L-56 -188 C-18 -182 20 -184 54 -194 Z" fill="url(#${prefix}-father-cloak)" />
          <path d="M48 -218 C14 -210 -22 -208 -54 -214" fill="none" stroke="#EED191" stroke-width="2.4" opacity="0.72" />
          <ellipse cx="-58" cy="-201" rx="12" ry="10" fill="${PAL.skinLight}" />
          <!-- Father's warm second hand resting softly near Son's neck/cloak -->
          <path d="M-54 -210 C-62 -224 -58 -244 -48 -254 L-38 -246 C-44 -236 -46 -222 -42 -210 Z" fill="${PAL.skinLight}" opacity="0.9" />
        </g>
      </g>
    `;
  }

  // SCENE 9 HERO V2: FATHER & SON STEPPING ARM-IN-ARM INTO THE ILLUMINATED HOME
  function enteringHomeTogether(prefix = "s9") {
    return `
      <g id="s9-couple-entering" transform="translate(540, 1285)">
        <ellipse cx="0" cy="8" rx="98" ry="16" fill="#202124" opacity="0.30" />

        <!-- Son (left) -->
        <g id="s9-son-walk" transform="translate(-34, 0)">
          <path d="M-12 -50 L-10 4 L6 4 L8 -50 Z" fill="#8E6C57" />
          <path d="M-28 -198 C-10 -208 14 -206 28 -192 L34 -44 C10 -34 -14 -34 -34 -46 Z" fill="#8C867E" />
          <path d="M-30 -196 C-40 -144 -40 -90 -34 -46 L-12 -48 L-12 -194 Z" fill="#5D6F7A" />
          <circle cx="0" cy="-222" r="24" fill="#202124" />
          <path d="M-20 -234 C-8 -248 12 -248 22 -234" fill="none" stroke="#FFFDF9" stroke-width="2.5" opacity="0.82" />
        </g>

        <!-- Father (right, arm gently wrapped around Son's shoulders with draped sleeve) -->
        <g id="s9-father-walk" transform="translate(34, 0)">
          <path d="M-34 -208 C-12 -220 22 -218 38 -200 L44 -12 C12 -2 -18 -2 -42 -14 Z" fill="url(#${prefix}-father-cloak)" />
          <path d="M-22 -196 C-48 -198 -74 -196 -96 -188 L-94 -170 C-68 -176 -40 -178 -18 -176 Z" fill="url(#${prefix}-father-cloak)" />
          <path d="M-22 -196 C-48 -198 -74 -196 -96 -188" fill="none" stroke="#EED191" stroke-width="2" opacity="0.65" />
          <ellipse cx="-97" cy="-180" rx="8.5" ry="7.5" fill="${PAL.skinLight}" />
          <circle cx="0" cy="-232" r="25" fill="#EFECE6" />
          <path d="M-22 -244 C-8 -258 14 -258 24 -244" fill="none" stroke="#FFFDF9" stroke-width="3" opacity="0.92" />
          <path d="M38 -200 L44 -12" fill="none" stroke="#EED191" stroke-width="2.6" opacity="0.72" />
        </g>
      </g>
    `;
  }

  window.ProdigalArt = {
    PAL,
    sharedDefs,
    cloudBank,
    cypressRow,
    grassTufts,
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
