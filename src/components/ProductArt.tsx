import type { ReactNode } from 'react';
import type { Product } from '../types';

type Tone = {
  bg: string;
  shape: string;
  shade: string;
  accent: string;
};

const tones = {
  grain: { bg: '#f2f6ec', shape: '#dee9d2', shade: '#cdddbe', accent: '#3f6b46' },
  clay: { bg: '#fbf1e8', shape: '#efd9c6', shade: '#e5c6ad', accent: '#96552f' },
  terra: { bg: '#faeee9', shape: '#f0d3c8', shade: '#e6bbb0', accent: '#a84936' },
  mint: { bg: '#eaf5f1', shape: '#cee8dd', shade: '#b8dccd', accent: '#176b5b' },
  slate: { bg: '#eef2f4', shape: '#d9e4e8', shade: '#c6d7dd', accent: '#3c626c' },
} satisfies Record<string, Tone>;

type ArtKind =
  | 'sack'
  | 'can'
  | 'bottle'
  | 'box'
  | 'jar'
  | 'tube'
  | 'cup'
  | 'chilli'
  | 'quill'
  | 'pepper'
  | 'bag'
  | 'fish';

function artKindFor(name: string): ArtKind {
  const value = name.toLowerCase();
  if (value.includes('sardine')) return 'fish';
  if (value.includes('cinnamon')) return 'quill';
  if (value.includes('chill')) return 'chilli';
  if (value.includes('pepper')) return 'pepper';
  if (value.includes('tomato')) return 'tube';
  if (value.includes('paper')) return 'bag';
  if (value.includes('jar')) return 'jar';
  if (value.includes('tea')) return 'cup';
  if (
    value.includes('coconut') ||
    value.includes('chickpea') ||
    value.includes('cocoa') ||
    value.includes('sugar') ||
    value.includes('flour') ||
    value.includes('laundry') ||
    value.includes('lentil') ||
    value.includes('rice')
  ) {
    return value.includes('coconut') || value.includes('chickpea') ? 'can' : 'sack';
  }
  if (
    value.includes('oil') ||
    value.includes('water') ||
    value.includes('dish') ||
    value.includes('sparkling')
  ) {
    return 'bottle';
  }
  return 'box';
}

function toneFor(name: string): Tone {
  const value = name.toLowerCase();
  if (value.includes('tea') || value.includes('cinnamon') || value.includes('cocoa'))
    return tones.clay;
  if (value.includes('chill') || value.includes('tomato') || value.includes('sardine'))
    return tones.terra;
  if (
    value.includes('water') ||
    value.includes('dish') ||
    value.includes('laundry') ||
    value.includes('jar')
  )
    return tones.mint;
  if (
    value.includes('rice') ||
    value.includes('sugar') ||
    value.includes('flour') ||
    value.includes('oil')
  )
    return tones.grain;
  return tones.slate;
}

function Sack({ tone }: { tone: Tone }) {
  return (
    <g>
      <path
        d="M146 96 Q200 76 254 96 L270 242 Q200 266 130 242 Z"
        fill={tone.shape}
        stroke={tone.accent}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path d="M146 96 Q200 122 254 96" fill="none" stroke={tone.accent} strokeWidth="4" />
      <path
        d="M146 96 L142 68 H258 L254 96"
        fill={tone.shade}
        stroke={tone.accent}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <rect x="150" y="132" width="100" height="84" rx="8" fill="#ffffff" opacity="0.9" />
      <rect x="166" y="150" width="68" height="8" rx="4" fill={tone.accent} opacity="0.7" />
      <rect x="166" y="168" width="46" height="6" rx="3" fill={tone.accent} opacity="0.35" />
      <circle cx="184" cy="194" r="5" fill={tone.accent} opacity="0.45" />
      <circle cx="200" cy="194" r="5" fill={tone.accent} opacity="0.45" />
      <circle cx="216" cy="194" r="5" fill={tone.accent} opacity="0.45" />
    </g>
  );
}

function CanBody({ tone }: { tone: Tone }) {
  return (
    <>
      <path
        d="M128 100 V230 C128 246 272 246 272 230 V100 Z"
        fill={tone.shape}
        stroke={tone.accent}
        strokeWidth="4"
      />
      <ellipse
        cx="200"
        cy="100"
        rx="72"
        ry="18"
        fill={tone.shade}
        stroke={tone.accent}
        strokeWidth="4"
      />
      <ellipse
        cx="200"
        cy="100"
        rx="58"
        ry="11"
        fill="none"
        stroke={tone.accent}
        strokeWidth="3"
        opacity="0.5"
      />
    </>
  );
}

function Can({ tone }: { tone: Tone }) {
  return (
    <g>
      <CanBody tone={tone} />
      <rect x="140" y="130" width="120" height="76" rx="6" fill="#ffffff" opacity="0.92" />
      <rect x="158" y="148" width="84" height="9" rx="4" fill={tone.accent} opacity="0.7" />
      <circle cx="200" cy="183" r="15" fill={tone.accent} opacity="0.45" />
    </g>
  );
}

function Fish({ tone }: { tone: Tone }) {
  return (
    <g>
      <CanBody tone={tone} />
      <rect x="140" y="130" width="120" height="76" rx="6" fill="#ffffff" opacity="0.92" />
      <path
        d="M168 176 C184 158 216 158 230 176 C214 194 184 194 168 176 Z"
        fill={tone.accent}
        opacity="0.55"
      />
      <path d="M230 176 L244 165 L244 187 Z" fill={tone.accent} opacity="0.55" />
      <circle cx="181" cy="174" r="3" fill="#ffffff" />
    </g>
  );
}

function Bottle({ tone }: { tone: Tone }) {
  return (
    <g>
      <rect x="178" y="54" width="44" height="24" rx="5" fill={tone.accent} />
      <rect
        x="186"
        y="76"
        width="28"
        height="24"
        fill={tone.shape}
        stroke={tone.accent}
        strokeWidth="4"
      />
      <path
        d="M186 100 C186 116 168 124 160 142 C150 164 148 186 148 208 V236 C148 250 160 258 174 258 H226 C240 258 252 250 252 236 V208 C252 186 250 164 240 142 C232 124 214 116 214 100 Z"
        fill={tone.shape}
        stroke={tone.accent}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <rect x="158" y="162" width="84" height="62" rx="7" fill="#ffffff" opacity="0.92" />
      <rect x="174" y="180" width="52" height="8" rx="4" fill={tone.accent} opacity="0.7" />
      <path
        d="M200 198 C210 210 210 218 200 222 C190 218 190 210 200 198 Z"
        fill={tone.accent}
        opacity="0.5"
      />
    </g>
  );
}

function Box({ tone }: { tone: Tone }) {
  return (
    <g>
      <rect
        x="128"
        y="94"
        width="144"
        height="154"
        rx="6"
        fill={tone.shape}
        stroke={tone.accent}
        strokeWidth="4"
      />
      <path
        d="M128 94 L150 66 H250 L272 94 Z"
        fill={tone.shade}
        stroke={tone.accent}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <rect x="146" y="128" width="108" height="88" rx="7" fill="#ffffff" opacity="0.92" />
      <rect x="162" y="148" width="76" height="9" rx="4" fill={tone.accent} opacity="0.7" />
      <circle
        cx="200"
        cy="188"
        r="18"
        fill="none"
        stroke={tone.accent}
        strokeWidth="5"
        opacity="0.45"
      />
    </g>
  );
}

function Jar({ tone }: { tone: Tone }) {
  return (
    <g>
      <rect x="156" y="68" width="88" height="26" rx="7" fill={tone.accent} />
      <path
        d="M152 94 H248 V232 C248 248 238 256 224 256 H176 C162 256 152 248 152 232 Z"
        fill={tone.shape}
        stroke={tone.accent}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <rect x="164" y="134" width="72" height="70" rx="7" fill="#ffffff" opacity="0.92" />
      <rect x="178" y="152" width="44" height="8" rx="4" fill={tone.accent} opacity="0.7" />
      <circle cx="176" cy="114" r="4" fill={tone.accent} opacity="0.4" />
      <circle cx="198" cy="116" r="4" fill={tone.accent} opacity="0.4" />
      <circle cx="220" cy="114" r="4" fill={tone.accent} opacity="0.4" />
    </g>
  );
}

function Tube({ tone }: { tone: Tone }) {
  return (
    <g>
      <rect x="172" y="54" width="56" height="22" rx="5" fill={tone.accent} />
      <path
        d="M166 76 H234 L250 230 C252 244 242 252 228 252 H172 C158 252 148 244 150 230 Z"
        fill={tone.shape}
        stroke={tone.accent}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <rect x="160" y="126" width="80" height="76" rx="7" fill="#ffffff" opacity="0.92" />
      <circle cx="200" cy="164" r="18" fill={tone.accent} opacity="0.5" />
      <rect x="178" y="188" width="44" height="6" rx="3" fill={tone.accent} opacity="0.35" />
    </g>
  );
}

function Cup({ tone }: { tone: Tone }) {
  return (
    <g>
      <ellipse cx="200" cy="246" rx="92" ry="13" fill={tone.shade} opacity="0.8" />
      <path
        d="M138 128 H244 V190 C244 220 222 238 191 238 C160 238 138 220 138 190 Z"
        fill={tone.shape}
        stroke={tone.accent}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path
        d="M244 146 C272 146 272 188 244 188"
        fill="none"
        stroke={tone.accent}
        strokeWidth="5"
      />
      <ellipse
        cx="191"
        cy="128"
        rx="53"
        ry="13"
        fill={tone.shade}
        stroke={tone.accent}
        strokeWidth="4"
      />
      <path
        d="M174 104 C164 92 186 86 176 70"
        fill="none"
        stroke={tone.accent}
        strokeWidth="4"
        strokeLinecap="round"
        opacity="0.5"
      />
      <path
        d="M206 104 C196 92 218 86 208 70"
        fill="none"
        stroke={tone.accent}
        strokeWidth="4"
        strokeLinecap="round"
        opacity="0.5"
      />
    </g>
  );
}

function Chilli({ tone }: { tone: Tone }) {
  return (
    <g stroke={tone.accent} strokeWidth="4" strokeLinejoin="round">
      <path
        d="M148 100 C172 116 190 150 184 200 C180 230 162 246 146 244 C164 220 168 196 160 168 C152 142 140 120 132 110 Z"
        fill={tone.shape}
      />
      <path d="M132 110 C124 92 132 78 150 72" fill="none" strokeWidth="6" strokeLinecap="round" />
      <path
        d="M238 104 C262 120 276 154 270 204 C266 234 248 250 232 248 C250 224 252 200 246 172 C240 146 228 124 220 114 Z"
        fill={tone.shade}
      />
      <path d="M220 114 C212 96 220 82 238 76" fill="none" strokeWidth="6" strokeLinecap="round" />
    </g>
  );
}

function Quill({ tone }: { tone: Tone }) {
  return (
    <g stroke={tone.accent} strokeWidth="4">
      <rect x="132" y="100" width="34" height="148" rx="16" fill={tone.shape} />
      <rect x="178" y="84" width="34" height="164" rx="16" fill={tone.shade} />
      <rect x="224" y="106" width="34" height="142" rx="16" fill={tone.shape} />
      <circle cx="149" cy="114" r="6" fill={tone.bg} strokeWidth="3" />
      <circle cx="195" cy="100" r="6" fill={tone.bg} strokeWidth="3" />
      <circle cx="241" cy="120" r="6" fill={tone.bg} strokeWidth="3" />
    </g>
  );
}

function Pepper({ tone }: { tone: Tone }) {
  return (
    <g stroke={tone.accent} strokeWidth="4">
      <circle cx="158" cy="162" r="34" fill={tone.shape} />
      <circle cx="238" cy="140" r="27" fill={tone.shade} />
      <circle cx="208" cy="210" r="38" fill={tone.shape} />
      <path
        d="M158 142 L176 160 L158 180 L140 160 Z"
        fill={tone.accent}
        opacity="0.25"
        stroke="none"
      />
      <path
        d="M208 188 L228 208 L208 228 L188 208 Z"
        fill={tone.accent}
        opacity="0.25"
        stroke="none"
      />
      <path
        d="M238 126 L250 140 L238 154 L226 140 Z"
        fill={tone.accent}
        opacity="0.25"
        stroke="none"
      />
    </g>
  );
}

function Bag({ tone }: { tone: Tone }) {
  return (
    <g>
      <path
        d="M132 104 H268 L282 248 H118 Z"
        fill={tone.shape}
        stroke={tone.accent}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <path d="M160 104 C160 64 240 64 240 104" fill="none" stroke={tone.accent} strokeWidth="5" />
      <rect x="150" y="146" width="100" height="66" rx="7" fill="#ffffff" opacity="0.9" />
      <rect x="166" y="166" width="68" height="8" rx="4" fill={tone.accent} opacity="0.7" />
    </g>
  );
}

const artByKind: Record<ArtKind, (tone: Tone) => ReactNode> = {
  sack: (tone) => <Sack tone={tone} />,
  can: (tone) => <Can tone={tone} />,
  bottle: (tone) => <Bottle tone={tone} />,
  box: (tone) => <Box tone={tone} />,
  jar: (tone) => <Jar tone={tone} />,
  tube: (tone) => <Tube tone={tone} />,
  cup: (tone) => <Cup tone={tone} />,
  chilli: (tone) => <Chilli tone={tone} />,
  quill: (tone) => <Quill tone={tone} />,
  pepper: (tone) => <Pepper tone={tone} />,
  bag: (tone) => <Bag tone={tone} />,
  fish: (tone) => <Fish tone={tone} />,
};

export function ProductArt({
  product,
  className = '',
  decorative = false,
}: {
  product: Product;
  className?: string;
  decorative?: boolean;
}) {
  const tone = toneFor(product.name);
  const Art = artByKind[artKindFor(product.name)];

  return (
    <svg
      viewBox="0 0 400 300"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : `${product.name} illustration`}
      aria-hidden={decorative ? true : undefined}
    >
      <rect width="400" height="300" fill={tone.bg} />
      <circle cx="336" cy="46" r="104" fill={tone.shape} opacity="0.5" />
      <circle cx="52" cy="274" r="76" fill={tone.shape} opacity="0.4" />
      <circle
        cx="336"
        cy="46"
        r="104"
        fill="none"
        stroke={tone.accent}
        strokeWidth="1.5"
        opacity="0.18"
      />
      <g transform="translate(0 6)">{Art(tone)}</g>
    </svg>
  );
}
