import type { MapDefinition } from "../../types";

/**
 * A stylized narrative map, drawn in a 1600 × 900 unit plane.
 * Coastlines are hand-drawn abstractions — deliberately not geographic data.
 */
export const map: MapDefinition = {
  width: 1600,
  height: 900,
  title: "The journey west",
  caption: "Stylized narrative map — not geographically precise",
  canonStatus: "illustrative",
  route: ["tokyo", "hong-kong", "singapore", "calcutta", "fog-town", "egyptian-desert", "cairo"],
  routeVia: {
    "tokyo>hong-kong": { x: 1400, y: 420 },
    "hong-kong>singapore": { x: 1250, y: 560 },
    "singapore>calcutta": { x: 1060, y: 560 },
    "calcutta>fog-town": { x: 860, y: 340 },
    "fog-town>egyptian-desert": { x: 520, y: 470 },
    "egyptian-desert>cairo": { x: 290, y: 400 },
  },
  land: [
    // Afro-Eurasian mainland, one abstract mass
    "M0,0 L1600,0 L1600,110 L1500,130 L1430,170 L1400,230 L1350,280 L1320,330 L1290,370 L1250,398 L1205,425 L1185,470 L1205,535 L1170,575 L1158,628 L1140,632 L1122,560 L1095,480 L1045,445 L985,422 L940,470 L895,555 L858,640 L838,640 L806,560 L776,470 L748,412 L690,392 L612,368 L590,436 L560,500 L486,556 L430,575 L470,602 L438,700 L392,810 L368,900 L0,900 Z",
  ],
  water: [
    // Mediterranean
    "M0,185 L110,172 L196,206 L262,228 L340,222 L356,252 L312,282 L236,288 L156,272 L64,282 L0,292 Z",
    // Red Sea
    "M338,300 L356,296 L444,556 L428,572 Z",
    // Persian Gulf
    "M498,300 L560,318 L600,362 L578,376 L518,344 Z",
    // Caspian
    "M560,112 L596,104 L610,196 L580,212 Z",
    // Black Sea
    "M330,120 L460,112 L470,150 L380,170 L320,152 Z",
  ],
  islands: [
    // Japan
    "M1505,168 L1534,190 L1514,262 L1474,322 L1424,352 L1408,336 L1452,292 L1482,232 Z",
    // Taiwan
    "M1302,398 L1318,394 L1322,432 L1304,438 Z",
    // Sri Lanka
    "M872,652 L892,648 L898,690 L878,696 Z",
    // Sumatra
    "M1100,612 L1130,620 L1194,702 L1178,714 L1108,652 Z",
    // Borneo
    "M1244,582 L1312,572 L1324,640 L1264,662 Z",
    // Philippines
    "M1340,450 L1362,448 L1372,520 L1348,526 Z",
    // Cyprus-like
    "M300,250 L326,248 L324,258 L302,260 Z",
  ],
  mountains: [
    { x: 880, y: 330, size: 26 },
    { x: 920, y: 318, size: 32 },
    { x: 962, y: 326, size: 24 },
    { x: 1000, y: 340, size: 28 },
    { x: 760, y: 280, size: 22 },
    { x: 640, y: 250, size: 20 },
    { x: 1120, y: 260, size: 22 },
  ],
  dunes: [
    { x: 220, y: 440 },
    { x: 260, y: 520 },
    { x: 180, y: 600 },
    { x: 470, y: 430 },
    { x: 520, y: 470 },
    { x: 440, y: 380 },
    { x: 120, y: 470 },
  ],
  labels: [
    { text: "Mediterranean", x: 150, y: 236, kind: "sea" },
    { text: "Arabian Sea", x: 690, y: 560, kind: "sea" },
    { text: "Bay of Bengal", x: 1010, y: 560, kind: "sea" },
    { text: "South China Sea", x: 1260, y: 510, kind: "sea" },
    { text: "Indian Ocean", x: 920, y: 800, kind: "sea" },
    { text: "Pacific", x: 1520, y: 520, kind: "sea" },
    { text: "ARABIA", x: 500, y: 410, kind: "region" },
    { text: "INDIA", x: 860, y: 480, kind: "region" },
    { text: "CHINA", x: 1180, y: 240, kind: "region" },
    { text: "SAHARA", x: 140, y: 400, kind: "region" },
  ],
};
