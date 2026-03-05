export const LEVELS = {
  1: {
    name: 'THE DARK CITY',
    subtitle: 'Learn the shadows',
    guardSpeed: 60,
    guardCount: 4,
    detectionRange: 120,
    guardDefs: [
      { x: 300, buildingY: 250, patrol: [260, 360] },
      { x: 550, buildingY: 290, patrol: [490, 610] },
      { x: 680, buildingY: 350, patrol: [640, 730] },
      { x: 820, buildingY: 280, patrol: [760, 890] },
    ],
    coinPositions: [
      [160,270],[280,220],[420,308],[510,258],
      [660,318],[790,248],[350,430],[570,368]
    ],
    buildings: [
      { x: 0,   y: 300, w: 120, h: 220, color: 0x151520, windows: [10,  320, 4, 2] },
      { x: 130, y: 370, w: 100, h: 150, color: 0x1a1825, windows: [140, 385, 3, 2] },
      { x: 240, y: 250, w: 130, h: 270, color: 0x12121e, windows: [250, 270, 4, 3] },
      { x: 380, y: 340, w: 90,  h: 180, color: 0x1a1a28, windows: [388, 355, 2, 2] },
      { x: 480, y: 290, w: 140, h: 230, color: 0x151522, windows: [490, 308, 4, 3] },
      { x: 630, y: 350, w: 110, h: 170, color: 0x1a1828, windows: [638, 365, 3, 2] },
      { x: 750, y: 280, w: 150, h: 240, color: 0x121220, windows: [760, 295, 4, 3] },
    ],
    ledges: [[120,430,100],[350,460,80],[470,400,60],[625,420,90]],
    torches: [[115,275],[238,225],[475,265],[745,255],[628,325]],
    target: { x: 850, y: 245 },
    skyColors: [0x0a0a1a, 0x1a0a2e],
    fogColor: 0x0a0a1e,
  },

  2: {
    name: 'THE CRIMSON DISTRICT',
    subtitle: 'Guards are restless',
    guardSpeed: 85,
    guardCount: 5,
    detectionRange: 140,
    guardDefs: [
      { x: 150, buildingY: 270, patrol: [60,  240] },
      { x: 320, buildingY: 310, patrol: [250, 400] },
      { x: 500, buildingY: 260, patrol: [430, 590] },
      { x: 670, buildingY: 300, patrol: [600, 760] },
      { x: 830, buildingY: 260, patrol: [760, 895] },
    ],
    coinPositions: [
      [100,240],[230,280],[370,228],[480,228],
      [620,268],[750,228],[300,400],[550,340],[700,270]
    ],
    buildings: [
      { x: 0,   y: 280, w: 110, h: 240, color: 0x1a0f0f, windows: [8,  300, 3, 3] },
      { x: 120, y: 320, w: 120, h: 200, color: 0x1e1212, windows: [128,338, 4, 2] },
      { x: 250, y: 260, w: 140, h: 260, color: 0x180f0f, windows: [258,278, 4, 3] },
      { x: 400, y: 270, w: 110, h: 250, color: 0x1a1010, windows: [408,288, 3, 3] },
      { x: 520, y: 300, w: 130, h: 220, color: 0x1c1010, windows: [528,318, 4, 2] },
      { x: 660, y: 260, w: 120, h: 260, color: 0x170f0f, windows: [668,278, 4, 3] },
      { x: 790, y: 270, w: 110, h: 250, color: 0x1a1212, windows: [798,288, 3, 3] },
    ],
    ledges: [[110,420,90],[340,450,70],[500,380,80],[650,410,100],[230,350,60]],
    torches: [[108,258],[248,238],[398,248],[518,278],[658,238],[788,248]],
    target: { x: 860, y: 238 },
    skyColors: [0x1a0505, 0x2a0a0a],
    fogColor: 0x1a0505,
  },

  3: {
    name: 'THE IRON FORTRESS',
    subtitle: 'No mercy. No shadows.',
    guardSpeed: 110,
    guardCount: 6,
    detectionRange: 160,
    guardDefs: [
      { x: 120, buildingY: 250, patrol: [50,  220] },
      { x: 280, buildingY: 280, patrol: [230, 380] },
      { x: 430, buildingY: 240, patrol: [380, 530] },
      { x: 580, buildingY: 270, patrol: [530, 680] },
      { x: 730, buildingY: 250, patrol: [680, 820] },
      { x: 860, buildingY: 240, patrol: [820, 895] },
    ],
    coinPositions: [
      [80,218],[200,248],[340,208],[460,208],
      [600,238],[720,218],[840,208],[300,370],[550,320]
    ],
    buildings: [
      { x: 0,   y: 260, w: 100, h: 260, color: 0x0f0f18, windows: [6,  278, 3, 3] },
      { x: 110, y: 290, w: 110, h: 230, color: 0x121220, windows: [118,308, 3, 3] },
      { x: 230, y: 240, w: 130, h: 280, color: 0x0e0e1a, windows: [238,258, 4, 3] },
      { x: 370, y: 250, w: 120, h: 270, color: 0x101018, windows: [378,268, 4, 3] },
      { x: 500, y: 280, w: 120, h: 240, color: 0x121220, windows: [508,298, 4, 3] },
      { x: 630, y: 260, w: 130, h: 260, color: 0x0f0f1a, windows: [638,278, 4, 3] },
      { x: 770, y: 250, w: 130, h: 270, color: 0x111122, windows: [778,268, 4, 3] },
    ],
    ledges: [[100,400,80],[320,430,70],[460,360,90],[610,390,80],[750,380,70]],
    torches: [[98,238],[228,218],[368,228],[498,258],[628,238],[768,228]],
    target: { x: 870, y: 218 },
    skyColors: [0x050510, 0x0a0520],
    fogColor: 0x050510,
  }
}