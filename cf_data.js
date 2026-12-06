// CF (Consumption Factor) Map

/* CF_VERSION: time (ms) when this file was generated. If the cloud CF copy was saved BEFORE this time, atp_secondary.js ignores it and uses this file. Update this number whenever you regenerate cf_data.js. */
var CF_VERSION=1796532696386;

var CF_MAP={
  // ---- items confirmed by user (values as per review) ----
  "3.23":{overmetal:0.85,m20mm:0.35}, // WMM
  "3.24":{rubble:0.64,overmetal:0.256,sand:0.384}, // CRM
  "3.25":{rubble:0.64,overmetal:0.256,sand:0.384}, // CRM
  "3.26":{rubble:0.64,overmetal:0.256,sand:0.384}, // CRM
  "3.27":{rubble:0.64,overmetal:0.256,sand:0.384}, // CRM
  "5.13":{cement_bags:4.4,scr_sand:0.47,m20mm:0.24,m40mm:0.7}, // DLC sub-base
  "5.20":{sand:0.05}, // precast CC paving block 80 mm
  "5.21":{sand:0.05}, // precast CC paving block 100 mm
  "11.06":{rubble:0.16,cement_bags:0.82,scr_sand:0.12,m40mm:0.105,m20mm:0.036}, // rubble paving 15 cm CM 1:3
  "14.70":{rubble:1.05}, // boulder apron in wire crates
  "14.72":{rubble:1.0}, // pitching with stone/boulder
  "14.73":{cement_bags:6.0,scr_sand:0.44,m40mm:0.56,m20mm:0.22,m12_10:0.11}, // CC block pitching M-15
  "14.74":{sand:0.50,overmetal:0.50}, // filter material under pitching
  "14.76":{rubble:1.16,cement_bags:2.05,scr_sand:0.35}, // rubble stone flooring CM 1:3
  "14.78":{rubble:1.0}, // dry rubble flooring at CD works
  "14.88":{rubble:0.675,overmetal:0.225}, // 0.90 m thick metal mat
  "27.15":{cement_bags:1.44,scr_sand:0.27,bricks:1}, // AAC block masonry - cement 0.072 MT = 1.44 bags
  "32.15":{cement_bags:0.22,scr_sand:0.015}, // neeru finish - cement 0.011 MT = 0.22 bags
  // ---- added / verified against ssrestimate.in ----
  "31.02":{bitumen:0.002}, // 2 kg bitumen per sqm (as per item description)
  "11.25":{cement_bags:6.4,scr_sand:0.425,m20mm:0.57,m12_10:0.28}, // fixed: SSR says cement 6.40 bags/cum
  "14.07":{cement_bags:7,scr_sand:0.425,m20mm:0.57,m12_10:0.28},
  "21.37":{rubble:1.0}, // fixed: plinth/floor filling (murum) - quarry removed
  "21.38":{rubble:1.0,quarry:0.2},
  "2.29a":{rubble:1}, // murum supply (Rubble/Murrum/Earth lead)
  "2.29b":{rubble:1}, // murum supply
  "11.24":{rubble:1}, // selected hard murum filling
  "22.01":{cement_bags:8.0,scr_sand:0.425},
  "22.02":{cement_bags:8.0,scr_sand:0.425},
  "22.03":{cement_bags:8.0,scr_sand:0.425},
  "22.04":{cement_bags:8.0,scr_sand:0.425},
  "22.05":{cement_bags:8.0,scr_sand:0.425},
  "22.06":{cement_bags:8.0,scr_sand:0.425},
  "22.11":{cement_bags:8.0,scr_sand:0.425},
  "22.12":{cement_bags:8.0,scr_sand:0.425},
  "22.13":{cement_bags:8.0,scr_sand:0.425},
  "22.14":{cement_bags:8.0,scr_sand:0.425},
  "24.01":{cement_bags:4.4,scr_sand:0.47,m40mm:0.7,m20mm:0.24},
  "24.04":{cement_bags:6,scr_sand:0.44,m40mm:0.56,m20mm:0.22,m12_10:0.11},
  "24.06":{cement_bags:7,scr_sand:0.425,m40mm:0.56,m20mm:0.22,m12_10:0.11},
  "24.08":{cement_bags:6.0,scr_sand:0.44,m40mm:0.56,m20mm:0.22,m12_10:0.11},
  "24.10":{cement_bags:7.0,scr_sand:0.425,m40mm:0.56,m20mm:0.22,m12_10:0.11},
  "24.12":{cement_bags:7.0,scr_sand:0.425,m20mm:0.57,m12_10:0.28},
  "24.14":{cement_bags:6.0,scr_sand:0.44,m40mm:0.56,m20mm:0.22,m12_10:0.11},
  "24.15":{cement_bags:7.0,scr_sand:0.425,m40mm:0.56,m20mm:0.22,m12_10:0.11},
  "24.16":{cement_bags:6.0,scr_sand:0.425,m20mm:0.67,m12_10:0.22},
  "25.11":{cement_bags:7.0,scr_sand:0.425,m20mm:0.57,m12_10:0.28},
  "25.13":{cement_bags:7.5,scr_sand:0.425,m20mm:0.57,m12_10:0.28},
  "25.15":{cement_bags:8.0,scr_sand:0.425,m20mm:0.57,m12_10:0.28},
  "25.17":{cement_bags:8.25,scr_sand:0.425,m20mm:0.57,m12_10:0.28},
  "25.19":{cement_bags:8.5,scr_sand:0.425,m20mm:0.57,m12_10:0.28}, // M-40 complete factors
  "25.31":{cement_bags:7.0,scr_sand:0.425,m20mm:0.57,m12_10:0.28},
  "25.33":{cement_bags:7.5,scr_sand:0.425,m20mm:0.57,m12_10:0.28},
  "25.35":{cement_bags:8.0,scr_sand:0.425,m20mm:0.57,m12_10:0.28},
  "25.37":{cement_bags:8.25,scr_sand:0.425,m20mm:0.57,m12_10:0.28},
  "25.39":{cement_bags:8.5,scr_sand:0.425,m20mm:0.57,m12_10:0.28}, // M-40 complete factors
  "25.50":{cement_bags:7.0,scr_sand:0.425,m20mm:0.57,m12_10:0.28},
  "25.52":{cement_bags:7.5,scr_sand:0.425,m20mm:0.57,m12_10:0.28},
  "25.54":{cement_bags:8.0,scr_sand:0.425,m20mm:0.57,m12_10:0.28},
  "25.56":{cement_bags:8.25,scr_sand:0.425,m20mm:0.57,m12_10:0.28},
  "25.58":{cement_bags:8.5,scr_sand:0.425,m20mm:0.57,m12_10:0.28}, // M-40 complete factors
  "25.70":{cement_bags:7.0,scr_sand:0.425,m20mm:0.57,m12_10:0.28},
  "25.72":{cement_bags:7.5,scr_sand:0.425,m20mm:0.57,m12_10:0.28},
  "25.74":{cement_bags:8.0,scr_sand:0.425,m20mm:0.57,m12_10:0.28},
  "25.76":{cement_bags:8.25,scr_sand:0.425,m20mm:0.57,m12_10:0.28},
  "25.78":{cement_bags:8.5,scr_sand:0.425,m20mm:0.57,m12_10:0.28}, // M-40 complete factors
  "26.05":{cement_bags:7.0,scr_sand:0.425,m20mm:0.57,m12_10:0.28},
  "26.07":{cement_bags:7.5,scr_sand:0.425,m20mm:0.57,m12_10:0.28},
  "26.09":{cement_bags:7.0,scr_sand:0.425,m20mm:0.57,m12_10:0.28},
  "26.11":{cement_bags:7.5,scr_sand:0.425,m20mm:0.57,m12_10:0.28},
  "26.19":{cement_bags:7.5,scr_sand:0.425,m20mm:0.57,m12_10:0.28},
  "26.23":{cement_bags:7.0,scr_sand:0.425,m20mm:0.57,m12_10:0.28},
  "26.25":{cement_bags:7.0,scr_sand:0.425,m20mm:0.57,m12_10:0.28},
  "26.26":{cement_bags:7.5,scr_sand:0.425,m20mm:0.57,m12_10:0.28},
  "26.27":{cement_bags:7.0,scr_sand:0.425,m20mm:0.57,m12_10:0.28},
  "26.28":{cement_bags:7.5,scr_sand:0.425,m20mm:0.57,m12_10:0.28},
  "26.29":{cement_bags:7.0,scr_sand:0.425,m20mm:0.57,m12_10:0.28},
  "26.30":{cement_bags:7.5,scr_sand:0.425,m20mm:0.57,m12_10:0.28},
  "26.31":{cement_bags:7.0,scr_sand:0.425,m20mm:0.57,m12_10:0.28},
  "26.32":{cement_bags:7.5,scr_sand:0.425,m20mm:0.57,m12_10:0.28},
  "26.33":{ms_bars:1.0},
  "26.46":{cement_bags:0.06},
  "26.47":{cement_bags:0.06},
  "26.58":{cement_bags:7.0,scr_sand:0.425,m20mm:0.57,m12_10:0.28},
  "26.60":{cement_bags:7.5,scr_sand:0.425,m20mm:0.57,m12_10:0.28},
  "26.62":{cement_bags:8.0,scr_sand:0.425,m20mm:0.57,m12_10:0.28},
  "26.64":{cement_bags:8.25,scr_sand:0.425,m20mm:0.57,m12_10:0.28},
  "26.66":{cement_bags:8.5,scr_sand:0.425,m20mm:0.57,m12_10:0.28}, // M-40 complete factors
  "27.01":{cement_bags:1.58,scr_sand:0.32,bricks:475.0},
  "27.02":{cement_bags:1.24,scr_sand:0.25,bricks:475.0},
  "27.03":{cement_bags:1.58,scr_sand:0.32,bricks:475.0},
  "27.05":{cement_bags:1.58,scr_sand:0.32,bricks:475.0},
  "27.08":{cement_bags:2.6,scr_sand:0.25,bricks:475.0},
  "27.10":{cement_bags:2.6,scr_sand:0.25,bricks:475.0},
  "27.11":{cement_bags:1.42,scr_sand:0.254,bricks:475.0},
  "27.12":{cement_bags:1.58,scr_sand:0.32,bricks:475.0},
  "27.13":{cement_bags:1.58,scr_sand:0.32,bricks:475.0},
  "27.14":{cement_bags:0.255,scr_sand:0.034,bricks:57.0,ms_bars:1.76},
  "28.01":{rubble:1.16,cement_bags:1.7,scr_sand:0.35},
  "28.03":{rubble:1.16,cement_bags:2.05,scr_sand:0.35},
  "28.04":{rubble:1.16,cement_bags:1.7,scr_sand:0.35},
  "28.05":{rubble:1.16,cement_bags:1.7,scr_sand:0.35},
  "28.06":{rubble:1.16,cement_bags:1.7,scr_sand:0.35},
  "28.07":{rubble:1.16,cement_bags:1.7,scr_sand:0.35},
  "28.08":{rubble:1.16,cement_bags:1.7,scr_sand:0.35},
  "28.09":{rubble:0.35,cement_bags:1.7,scr_sand:0.35},
  "28.10":{rubble:0.35,cement_bags:1.7,scr_sand:0.35},
  "28.11":{rubble:0.35,cement_bags:1.5,scr_sand:0.3},
  "28.12":{rubble:0.35,cement_bags:1.5,scr_sand:0.3},
  "3.01":{rubble:0.64,overmetal:0.256,sand:0.384},
  "3.02":{rubble:0.448,overmetal:0.32,sand:0.512},
  "3.03":{rubble:0.448,overmetal:0.16,sand:0.672},
  "3.04":{rubble:0.64,overmetal:0.256,sand:0.384},
  "3.05":{rubble:0.448,overmetal:0.32,sand:0.512},
  "3.06":{rubble:0.448,overmetal:0.16,sand:0.672},
  // TEMP: copied from GSB Grading-I (3.01) pattern, NOT from consumption CSV - verify
  "3.18":{rubble:0.08,overmetal:1.21,m12_10:0.27},
  "3.19":{rubble:0.08,overmetal:1.21,m12_10:0.24},
  "3.20":{rubble:0.08,overmetal:1.21,m12_10:0.24},
  "3.35a":{m40mm_hb:0.063,m40mm:0.027,m20mm:0.018,bitumen:0.002},
  "3.35b":{m40mm:0.09,m20mm:0.018,bitumen:0.002},
  "3.40":{bitumen:0.0726,m20mm:0.835,m12_10:0.209,sand:0.366},
  "3.42":{bitumen:0.0726,m20mm:0.835,m12_10:0.209,sand:0.366},
  "3.44":{bitumen:0.1035,m20mm:0.61,m12_10:0.459,sand:0.459,cement_bags:1.3248},
  "3.46":{bitumen:0.1035,m20mm:0.61,m12_10:0.459,sand:0.459,cement_bags:1.3248},
  "3.48":{bitumen:0.1248,m20mm:0.865,sand:0.596},
  "3.50":{bitumen:0.1296,m20mm:1.006,sand:0.566},
  "31.01":{cement_bags:0.32,scr_sand:0.022,m20mm:0.033,m12_10:0.04},
  "31.04":{cement_bags:0.18,scr_sand:0.02},
  "31.05":{cement_bags:0.27,scr_sand:0.028},
  "31.07":{cement_bags:0.22,scr_sand:0.024},
  "31.10":{cement_bags:0.55,scr_sand:0.07,m20mm:0.08},
  "31.17":{cement_bags:0.55,scr_sand:0.07,m20mm:0.08},
  "31.26":{cement_bags:4.0,scr_sand:0.23,m20mm:1.0},
  "32.01":{cement_bags:0.054,scr_sand:0.0076},
  "32.02":{cement_bags:0.07,scr_sand:0.0076},
  "32.03":{cement_bags:0.09,scr_sand:0.015},
  "32.04":{cement_bags:0.11,scr_sand:0.015},
  "32.05":{cement_bags:0.14,scr_sand:0.015},
  "32.08":{cement_bags:0.228,scr_sand:0.024},
  "32.11":{cement_bags:0.25,scr_sand:0.033},
  "32.12":{cement_bags:0.25,scr_sand:0.021,m20mm:0.012},
  "32.13":{cement_bags:0.25,scr_sand:0.021,m20mm:0.012},
  "32.16":{cement_bags:0.03,scr_sand:0.003},
  "32.17":{cement_bags:0.025,scr_sand:0.003},
  "32.18":{cement_bags:0.05,scr_sand:0.005},
  "32.19":{cement_bags:0.04,scr_sand:0.004},
  "32.20":{cement_bags:0.03,scr_sand:0.003},
  "32.21":{cement_bags:0.044}, // 1.5 mm neat cement: 0.0015 m3 x 1440 kg/m3 = 2.16 kg = 0.043 bags + wastage (not in material CF PDF)
  "33.01":{cement_bags:0.135,scr_sand:0.022},
  "33.02":{cement_bags:0.14,scr_sand:0.02},
  "33.03":{cement_bags:0.15,scr_sand:0.02},
  "33.04":{cement_bags:0.135,scr_sand:0.022},
  "33.05":{cement_bags:0.135,scr_sand:0.022},
  "33.06":{cement_bags:0.185,scr_sand:0.022},
  "33.07":{cement_bags:0.135,scr_sand:0.02},
  "33.08":{cement_bags:0.135,scr_sand:0.02},
  "33.17":{cement_bags:0.19,scr_sand:0.02},
  "33.18":{cement_bags:0.19,scr_sand:0.02},
  "33.20":{cement_bags:0.19,scr_sand:0.02},
  "33.21":{cement_bags:0.19,scr_sand:0.02},
  "33.22":{cement_bags:0.19,scr_sand:0.02},
  "33.23":{cement_bags:0.19,scr_sand:0.02},
  "33.24":{cement_bags:0.19,scr_sand:0.02},
  "33.34":{cement_bags:0.135,scr_sand:0.02},
  "33.35":{cement_bags:0.19,scr_sand:0.02},
  "33.40":{cement_bags:0.19,scr_sand:0.02},
  "33.41":{cement_bags:0.185,scr_sand:0.02},
  "33.42":{cement_bags:0.19,scr_sand:0.02},
  "33.43":{cement_bags:0.185,scr_sand:0.02},
  "33.44":{cement_bags:0.19,scr_sand:0.02},
  "33.45":{cement_bags:0.185,scr_sand:0.02},
  "33.46":{cement_bags:0.19,scr_sand:0.02},
  "33.47":{cement_bags:0.185,scr_sand:0.02},
  "33.48":{cement_bags:0.135,scr_sand:0.02},
  "33.66":{cement_bags:0.19,scr_sand:0.02},
  "33.67":{cement_bags:0.19,scr_sand:0.02},
  "33.68":{cement_bags:0.135,scr_sand:0.02},
  "33.75":{cement_bags:0.135,scr_sand:0.02},
  "33.76":{cement_bags:0.19,scr_sand:0.02},
  "33.77":{cement_bags:0.19,scr_sand:0.02},
  "33.81":{cement_bags:0.19,scr_sand:0.02},
  "41.26":{cement_bags:0.52,scr_sand:0.103,m12_10:0.025,bricks:134.0},
  "41.27":{cement_bags:0.52,scr_sand:0.103,m12_10:0.025,bricks:134.0},
  "41.28":{cement_bags:0.52,scr_sand:0.103,m12_10:0.025,bricks:134.0},
  "41.29":{cement_bags:0.52,scr_sand:0.103,m12_10:0.025,bricks:134.0},
  "41.30":{cement_bags:0.52,scr_sand:0.103,m12_10:0.025,bricks:134.0},
  "41.31":{cement_bags:0.52,scr_sand:0.103,m12_10:0.025,bricks:134.0},
  "41.32":{cement_bags:0.52,scr_sand:0.103,m12_10:0.025,bricks:134.0},
  "41.56":{cement_bags:0.35,scr_sand:0.024,m12_10:0.048},
  "44.01":{cement_bags:0.23,scr_sand:0.028},
  "44.02":{cement_bags:0.29,scr_sand:0.035},
  "44.03":{cement_bags:0.46,scr_sand:0.056},
  "44.04":{cement_bags:0.576,scr_sand:0.07},
  "44.05":{cement_bags:0.237,scr_sand:0.028},
  "44.06":{cement_bags:0.296,scr_sand:0.036},
  "44.07":{cement_bags:0.206,scr_sand:0.025},
  "44.08":{cement_bags:0.257,scr_sand:0.031},
  "44.09":{cement_bags:0.132,scr_sand:0.018,m12_10:0.036},
  "8.32":{m40mm:0.06,m12_10:0.027,bitumen:0.007435},
  "8.33":{m40mm:0.06,m12_10:0.027,bitumen:0.004735},
  "8.34":{m40mm_hb:0.063,m40mm:0.027,m20mm:0.018,bitumen:0.0023},
  "8.35":{m40mm_hb:0.042,m40mm:0.018,m20mm:0.015,bitumen:0.00205},

  // ===== Building additions (approved in CF_Building_Review.xlsx) =====
  "21.40":{quarry:1,m12_10:0.15}, // soling: Quarry/Soling Stone 1.0 + grit (12-10 mm metal) 0.15 for filling voids
  "22.59":{cement_bags:7,scr_sand:0.425,m20mm:0.57,m12_10:0.28},
  "22.60":{cement_bags:7.5,scr_sand:0.425,m20mm:0.57,m12_10:0.28},
  "22.61":{cement_bags:8,scr_sand:0.425,m20mm:0.57,m12_10:0.28},
  "26.17":{cement_bags:7,scr_sand:0.425,m20mm:0.57,m12_10:0.28},
  "27.06":{cement_bags:0.255,scr_sand:0.034,bricks:57,ms_bars:1.76},
  "27.07":{cement_bags:0.21,scr_sand:0.021,bricks:38,ms_bars:1.32},
  "27.09":{cement_bags:2.6,scr_sand:0.25,bricks:616},
  "28.13":{cement_bags:1.5,scr_sand:0.3,rubble:0.35},
  "32.06":{cement_bags:0.14,scr_sand:0.025},
  "33.09":{cement_bags:0.3,scr_sand:0.018,m20mm:0.027,m12_10:0.008},
  "33.10":{cement_bags:0.3,scr_sand:0.018,m20mm:0.027,m12_10:0.008},
  "33.11":{cement_bags:0.334,scr_sand:0.02,m20mm:0.023,m12_10:0.007},
  "33.12":{cement_bags:0.334,scr_sand:0.02,m20mm:0.023,m12_10:0.007},
  "33.13":{cement_bags:0.365,scr_sand:0.022,m20mm:0.033,m12_10:0.011},
  "33.14":{cement_bags:0.365,scr_sand:0.022,m20mm:0.033,m12_10:0.011},
  "33.15":{cement_bags:0.406,scr_sand:0.025,m20mm:0.028,m12_10:0.01},
  "33.16":{cement_bags:0.406,scr_sand:0.025,m20mm:0.028,m12_10:0.01},
  "33.19":{cement_bags:0.19,scr_sand:0.02},
  "33.32":{cement_bags:0.01,scr_sand:0.005},
  "33.33":{cement_bags:0.01,scr_sand:0.005},
  "41.57":{cement_bags:0.1,scr_sand:0.01},
  "41.60":{cement_bags:0.1,scr_sand:0.01},
  "41.59":{cement_bags:0.1,scr_sand:0.01},
  "41.61":{cement_bags:0.1,scr_sand:0.01},
  "41.58":{cement_bags:0.1,scr_sand:0.01},
  "41.62":{cement_bags:0.15,scr_sand:0.02,m12_10:0.02},
  "41.63":{cement_bags:0.1,scr_sand:0.01},
  "41.64":{cement_bags:0.1,scr_sand:0.01},
  "41.65":{cement_bags:0.1,scr_sand:0.01},
  "41.69":{cement_bags:0.1,scr_sand:0.01},
  "41.70":{cement_bags:0.1,scr_sand:0.01},
  "41.66":{cement_bags:0.1,scr_sand:0.01},
  "41.67":{cement_bags:0.1,scr_sand:0.01},
  "41.72":{cement_bags:0.1,scr_sand:0.01},
  "41.74":{cement_bags:0.1,scr_sand:0.01},
  "41.75":{cement_bags:0.1,scr_sand:0.01},
  "41.76":{cement_bags:0.1,scr_sand:0.01},
  "41.79":{cement_bags:0.1,scr_sand:0.01},
  "41.80":{cement_bags:0.1,scr_sand:0.01},
  "42.01":{cement_bags:0.1,scr_sand:0.02,bricks:31},
  "42.02":{cement_bags:0.55,scr_sand:0.08,m12_10:0.05,bricks:52},
  "42.03":{cement_bags:0.035},
  "42.04":{cement_bags:0.045},
  "42.05":{cement_bags:0.08},
  "42.10":{cement_bags:2.33,scr_sand:0.35,m20mm:0.194,bricks:350},
  "42.12":{cement_bags:2.33,scr_sand:0.35,m12_10:0.194,bricks:350},
  "42.11":{cement_bags:3.53,scr_sand:0.54,m12_10:0.3,bricks:527},
  "42.13":{cement_bags:3.53,scr_sand:0.54,m12_10:0.3,bricks:527},
  "42.14":{cement_bags:3.9,scr_sand:0.57,m12_10:0.45,bricks:450},
  "42.15":{cement_bags:3.9,scr_sand:0.57,m12_10:0.45,bricks:450},
  "42.16":{cement_bags:2.33,scr_sand:0.35,m40mm:0.194,bricks:350},
  "42.17":{cement_bags:3.53,scr_sand:0.54,m40mm:0.3,bricks:527},
  "42.29":{cement_bags:0.01,scr_sand:0.005},
  "42.30":{cement_bags:0.25,scr_sand:0.018},
  "42.33":{cement_bags:0.25,scr_sand:0.018},
  "42.34":{cement_bags:0.25,scr_sand:0.035},
  "42.35":{cement_bags:0.25,scr_sand:0.018},
  "42.67":{cement_bags:0.1,scr_sand:0.01},
  "43.17":{cement_bags:0.1,scr_sand:0.01},
  "43.18":{cement_bags:0.1,scr_sand:0.01},
  "43.19":{cement_bags:0.25,scr_sand:0.035},
  "43.20":{cement_bags:0.25,scr_sand:0.035},
  "43.21":{cement_bags:0.25,scr_sand:0.035},
  "43.22":{cement_bags:0.25,scr_sand:0.035},
  "43.44":{cement_bags:0.25,scr_sand:0.035},
  "43.42":{cement_bags:0.007},
  "43.43":{cement_bags:0.007},

  // ===== Road additions (approved in CF_Road_Review.xlsx) =====
  "3.36a":{m40mm_hb:0.063,m40mm:0.027,m20mm:0.018,bitumen:0.0023},
  "3.36b":{m40mm:0.09,m20mm:0.018,bitumen:0.0023},
  "3.37a":{m40mm_hb:0.042,m40mm:0.018,m20mm:0.015,bitumen:0.00175},
  "3.38a":{m40mm_hb:0.042,m40mm:0.018,m20mm:0.015,bitumen:0.00205},
  "3.37b":{m40mm:0.06,m20mm:0.015,bitumen:0.00175},
  "3.38b":{m40mm:0.06,m20mm:0.015,bitumen:0.00205},
  "3.22":{m12_10:0.013,bitumen:0.0025},
  "3.29":{bitumen:0.0006},
  "3.30":{bitumen:0.00025},
  "3.31":{bitumen:0.0003},
  "3.32":{bitumen:0.000275},
  "3.33":{bitumen:0.000325},
  "3.39":{m20mm:0.1,m12_10:0.013,bitumen:0.003},
  "4.01":{m12_10:0.009,bitumen:0.00098},
  "4.03":{sand:0.006,bitumen:0.00068},
  "4.12":{m20mm:0.018,m12_10:0.009,bitumen:0.00146},
  "8.07":{m20mm:0.018,m12_10:0.018,bitumen:0.00244},
  "8.08":{m20mm:0.018,m12_10:0.018,bitumen:0.00269},

  // ===== Bridge and CD additions (approved in CF_Bridge_Review.xlsx) =====
  "11.02":{cement_bags:4.4,scr_sand:0.47,m40mm:0.7,m20mm:0.24},
  "11.03":{cement_bags:4.4,scr_sand:0.47,m40mm:0.7,m20mm:0.24},
  "12.25":{cement_bags:4.4,scr_sand:0.445,m40mm:0.67,m20mm:0.22}, // per bridge rate analysis: sand 0.445, 40mm+ 0.67, below 40mm 0.22
  "12.29":{cement_bags:4.4,scr_sand:0.47,m40mm:0.7,m20mm:0.24},
  "11.22":{cement_bags:4.05,scr_sand:0.47,m40mm:0.7,m20mm:0.24}, // fixed: SSR says cement 4.05 bags/cum
  "11.28":{cement_bags:4.05,scr_sand:0.47,m40mm:0.7,m20mm:0.24}, // fixed: SSR says cement 4.05 bags/cum
  "11.04":{cement_bags:3.4,scr_sand:0.47,m40mm:0.7,m20mm:0.24},
  "14.34":{cement_bags:3.4,scr_sand:0.47,m40mm:0.7,m20mm:0.24},
  "11.30":{cement_bags:6,scr_sand:0.44,m40mm:0.56,m20mm:0.22,m12_10:0.11},
  "12.49":{cement_bags:6,scr_sand:0.44,m40mm:0.56,m20mm:0.22,m12_10:0.11},
  "12.51":{cement_bags:6,scr_sand:0.44,m40mm:0.56,m20mm:0.22,m12_10:0.11},
  "14.58":{cement_bags:6,scr_sand:0.44,m40mm:0.56,m20mm:0.22,m12_10:0.11},
  "11.31":{cement_bags:7,scr_sand:0.425,m20mm:0.57,m12_10:0.28}, // M20 coping - crushed metal 0.85 (as per R.A. Bill software)
  "11.29":{cement_bags:7,scr_sand:0.445,m40mm:0.56,m20mm:0.22,m12_10:0.11}, // M20 CD head wall: cement 0.35 MT = 7 bags, cr sand 0.445, cr metal total 0.89
  "14.39":{cement_bags:7,scr_sand:0.425,m40mm:0.56,m20mm:0.22,m12_10:0.11},
  "12.55":{cement_bags:6,scr_sand:0.425,m20mm:0.67,m12_10:0.22},
  "12.32":{cement_bags:7,scr_sand:0.425,m20mm:0.57,m12_10:0.28},
  "12.36":{cement_bags:7,scr_sand:0.425,m20mm:0.57,m12_10:0.28},
  "14.19":{cement_bags:7,scr_sand:0.425,m20mm:0.57,m12_10:0.28},
  "14.44.a":{cement_bags:7,scr_sand:0.425,m20mm:0.57,m12_10:0.28},
  "14.44.b":{cement_bags:7,scr_sand:0.425,m20mm:0.57,m12_10:0.28},
  "14.44.c":{cement_bags:7,scr_sand:0.425,m20mm:0.57,m12_10:0.28},
  "12.57":{cement_bags:7,scr_sand:0.425,m20mm:0.57,m12_10:0.28},
  "12.34":{cement_bags:7.5,scr_sand:0.425,m20mm:0.57,m12_10:0.28},
  "12.38":{cement_bags:7.5,scr_sand:0.425,m20mm:0.57,m12_10:0.28},
  "14.15":{cement_bags:7.5,scr_sand:0.425,m20mm:0.57,m12_10:0.28},
  "14.27":{cement_bags:7.5,scr_sand:0.425,m20mm:0.57,m12_10:0.28},
  "12.59":{cement_bags:7.5,scr_sand:0.425,m20mm:0.57,m12_10:0.28},
  "14.17":{cement_bags:8,scr_sand:0.425,m20mm:0.57,m12_10:0.28},
  "14.29":{cement_bags:8,scr_sand:0.425,m20mm:0.57,m12_10:0.28},
  "14.59":{cement_bags:8,scr_sand:0.425,m20mm:0.57,m12_10:0.28},
  "14.87":{cement_bags:8,scr_sand:0.425,m20mm:0.57,m12_10:0.28},
  "14.86":{cement_bags:8,scr_sand:0.425,m20mm:0.57,m12_10:0.28},
  "14.89":{cement_bags:8.25,scr_sand:0.425,m20mm:0.57,m12_10:0.28},
  "14.91":{cement_bags:8.25,scr_sand:0.425,m20mm:0.57,m12_10:0.28},
  "14.90":{cement_bags:8.5,scr_sand:0.425,m20mm:0.57,m12_10:0.28},
  "14.92":{cement_bags:8.5,scr_sand:0.425,m20mm:0.57,m12_10:0.28},
  "11.08":{cement_bags:0.12,scr_sand:0.009,np2_450:1},
  "11.09":{cement_bags:0.16,scr_sand:0.011,np2_600:1},
  "11.10":{cement_bags:0.188,scr_sand:0.012,np2_800:1},
  "11.11":{cement_bags:0.22,scr_sand:0.0154,np2_900:1},
  "11.12":{cement_bags:0.25,scr_sand:0.017,np2_1000:1},
  "11.13":{cement_bags:0.26,scr_sand:0.018,np2_1200:1},
  "11.14":{cement_bags:0.16,scr_sand:0.011,np3_600:1},
  "11.15":{cement_bags:0.188,scr_sand:0.012,np3_800:1},
  "11.16":{cement_bags:0.22,scr_sand:0.0154,np3_900:1},
  "11.17":{cement_bags:0.25,scr_sand:0.017,np3_1000:1},
  "11.18":{cement_bags:0.26,scr_sand:0.018,np3_1200:1},
  "11.19":{cement_bags:0.22,scr_sand:0.0154,np4_900:1},
  "11.20":{cement_bags:0.25,scr_sand:0.017,np4_1000:1},
  "11.21":{cement_bags:0.26,scr_sand:0.018,np4_1200:1},
  "11.01":{rubble:1,sand:0.33},
  "14.36":{rubble:1},
  "17.15":{cement_bags:7.5,scr_sand:0.425,m20mm:0.57,m12_10:0.28},
  "17.19":{cement_bags:7.5,scr_sand:0.425,m20mm:0.57,m12_10:0.28},
  "17.21":{cement_bags:7.5,scr_sand:0.425,m20mm:0.57,m12_10:0.28},
  "17.25":{cement_bags:8.25,scr_sand:0.425,m20mm:0.57,m12_10:0.28},
  "17.31":{cement_bags:8.25,scr_sand:0.425,m20mm:0.57,m12_10:0.28},
  "17.42":{cement_bags:8.25,scr_sand:0.425,m20mm:0.57,m12_10:0.28},
  "15.02":{cement_bags:1.2723,scr_sand:0.0676,m20mm:0.0907,m12_10:0.0445},
  "15.04":{cement_bags:1.4176,scr_sand:0.0753,m20mm:0.101,m12_10:0.0496},
  "15.06":{cement_bags:1.5708,scr_sand:0.0834,m20mm:0.1119,m12_10:0.055},
  "15.08":{cement_bags:1.7318,scr_sand:0.092,m20mm:0.1234,m12_10:0.0606},
  "15.10":{cement_bags:1.9007,scr_sand:0.101,m20mm:0.1354,m12_10:0.0665},
  "15.16":{cement_bags:2.6546,scr_sand:0.141,m20mm:0.1891,m12_10:0.0929},
  "15.18":{cement_bags:3.5343,scr_sand:0.1878,m20mm:0.2518,m12_10:0.1237},
  "15.20":{cement_bags:4.0212,scr_sand:0.2136,m20mm:0.2865,m12_10:0.1407},
  "15.58":{cement_bags:4.2765,scr_sand:0.2272,m20mm:0.3047,m12_10:0.1497},
  "15.60":{cement_bags:5.0894,scr_sand:0.2704,m20mm:0.3626,m12_10:0.1781},
  "15.62":{cement_bags:5.973,scr_sand:0.3173,m20mm:0.4256,m12_10:0.2091},
  "15.64":{cement_bags:6.2832,scr_sand:0.3338,m20mm:0.4477,m12_10:0.2199},
  "15.66":{cement_bags:6.9272,scr_sand:0.368,m20mm:0.4936,m12_10:0.2425},
  "15.68":{cement_bags:7.6027,scr_sand:0.4039,m20mm:0.5417,m12_10:0.2661},
  "15.70":{cement_bags:9.0478,scr_sand:0.4807,m20mm:0.6447,m12_10:0.3167},
  "15.72":{cement_bags:14.1372,scr_sand:0.751,m20mm:1.0073,m12_10:0.4948},
  "15.111":{cement_bags:1.4619,scr_sand:0.0753,m20mm:0.101,m12_10:0.0496},
  "15.112":{cement_bags:1.6199,scr_sand:0.0834,m20mm:0.1119,m12_10:0.055},
  "15.113":{cement_bags:1.7859,scr_sand:0.092,m20mm:0.1234,m12_10:0.0606},
  "15.114":{cement_bags:1.9601,scr_sand:0.101,m20mm:0.1354,m12_10:0.0665},
  "15.115":{cement_bags:2.3326,scr_sand:0.1202,m20mm:0.1612,m12_10:0.0792},
  "15.116":{cement_bags:2.5311,scr_sand:0.1304,m20mm:0.1749,m12_10:0.0859},
  "15.117":{cement_bags:2.7376,scr_sand:0.141,m20mm:0.1891,m12_10:0.0929},
  "15.118":{cement_bags:3.6447,scr_sand:0.1878,m20mm:0.2518,m12_10:0.1237},
  "15.119":{cement_bags:4.1469,scr_sand:0.2136,m20mm:0.2865,m12_10:0.1407},
  "15.121":{cement_bags:5.2484,scr_sand:0.2704,m20mm:0.3626,m12_10:0.1781},
  "15.122":{cement_bags:6.1596,scr_sand:0.3173,m20mm:0.4256,m12_10:0.2091},
  "15.123":{cement_bags:6.4795,scr_sand:0.3338,m20mm:0.4477,m12_10:0.2199},
  "15.124":{cement_bags:7.1437,scr_sand:0.368,m20mm:0.4936,m12_10:0.2425},
  "15.125":{cement_bags:7.8402,scr_sand:0.4039,m20mm:0.5417,m12_10:0.2661},
  "15.126":{cement_bags:9.3305,scr_sand:0.4807,m20mm:0.6447,m12_10:0.3167},
  "15.127":{cement_bags:14.579,scr_sand:0.751,m20mm:1.0073,m12_10:0.4948},
  "15.129":{cement_bags:1.3519,scr_sand:0.0676,m20mm:0.0907,m12_10:0.0445},
  "15.131":{cement_bags:1.669,scr_sand:0.0834,m20mm:0.1119,m12_10:0.055},
  "15.132":{cement_bags:1.84,scr_sand:0.092,m20mm:0.1234,m12_10:0.0606},
  "15.133":{cement_bags:2.0195,scr_sand:0.101,m20mm:0.1354,m12_10:0.0665},
  "15.134":{cement_bags:2.4033,scr_sand:0.1202,m20mm:0.1612,m12_10:0.0792},
  "15.135":{cement_bags:2.6078,scr_sand:0.1304,m20mm:0.1749,m12_10:0.0859},
  "15.136":{cement_bags:2.8206,scr_sand:0.141,m20mm:0.1891,m12_10:0.0929},
  "15.137":{cement_bags:3.7552,scr_sand:0.1878,m20mm:0.2518,m12_10:0.1237},
  "15.138":{cement_bags:4.2726,scr_sand:0.2136,m20mm:0.2865,m12_10:0.1407},
  "15.139":{cement_bags:4.5438,scr_sand:0.2272,m20mm:0.3047,m12_10:0.1497},
  "15.141":{cement_bags:6.3463,scr_sand:0.3173,m20mm:0.4256,m12_10:0.2091},
  "15.142":{cement_bags:6.6759,scr_sand:0.3338,m20mm:0.4477,m12_10:0.2199},
  "15.143":{cement_bags:7.3602,scr_sand:0.368,m20mm:0.4936,m12_10:0.2425},
  "15.144":{cement_bags:8.0778,scr_sand:0.4039,m20mm:0.5417,m12_10:0.2661},
  "15.145":{cement_bags:9.6133,scr_sand:0.4807,m20mm:0.6447,m12_10:0.3167},
  "15.146":{cement_bags:15.0207,scr_sand:0.751,m20mm:1.0073,m12_10:0.4948},
  "22.07":{cement_bags:0.2982,scr_sand:0.0169,m20mm:0.0227,m12_10:0.0111},
  "22.08":{cement_bags:0.5301,scr_sand:0.03,m20mm:0.0403,m12_10:0.0198},
  "22.09":{cement_bags:0.8506,scr_sand:0.0482,m20mm:0.0646,m12_10:0.0318},
  "22.10":{cement_bags:1.1928,scr_sand:0.0676,m20mm:0.0907,m12_10:0.0445},
  "22.15":{cement_bags:0.2982,scr_sand:0.0169,m20mm:0.0227,m12_10:0.0111},
  "22.16":{cement_bags:0.5301,scr_sand:0.03,m20mm:0.0403,m12_10:0.0198},
  "22.17":{cement_bags:0.8506,scr_sand:0.0482,m20mm:0.0646,m12_10:0.0318},
  "22.18":{cement_bags:1.1928,scr_sand:0.0676,m20mm:0.0907,m12_10:0.0445},
  "22.19":{cement_bags:1.686,scr_sand:0.0955,m20mm:0.1281,m12_10:0.0629},
  "22.20":{cement_bags:2.1206,scr_sand:0.1202,m20mm:0.1612,m12_10:0.0792},
  "22.21":{cement_bags:0.6637,scr_sand:0.0353,m20mm:0.0473,m12_10:0.0232},
  "22.22":{cement_bags:0.7697,scr_sand:0.0409,m20mm:0.0548,m12_10:0.0269},
  "22.23":{cement_bags:1.0053,scr_sand:0.0534,m20mm:0.0716,m12_10:0.0352},
  "22.24":{cement_bags:1.1349,scr_sand:0.0603,m20mm:0.0809,m12_10:0.0397},
  "22.25":{cement_bags:1.4176,scr_sand:0.0753,m20mm:0.101,m12_10:0.0496},
  "22.26":{cement_bags:1.5708,scr_sand:0.0834,m20mm:0.1119,m12_10:0.055},
  "22.27":{cement_bags:1.7318,scr_sand:0.092,m20mm:0.1234,m12_10:0.0606},
  "22.28":{cement_bags:1.9007,scr_sand:0.101,m20mm:0.1354,m12_10:0.0665},
  "22.29":{cement_bags:2.2619,scr_sand:0.1202,m20mm:0.1612,m12_10:0.0792},
  "22.30":{cement_bags:2.4544,scr_sand:0.1304,m20mm:0.1749,m12_10:0.0859},
  "22.31":{cement_bags:2.6546,scr_sand:0.141,m20mm:0.1891,m12_10:0.0929},
  "22.32":{cement_bags:3.5343,scr_sand:0.1878,m20mm:0.2518,m12_10:0.1237},
  "22.33":{cement_bags:4.0212,scr_sand:0.2136,m20mm:0.2865,m12_10:0.1407},
  "22.34":{cement_bags:4.2765,scr_sand:0.2272,m20mm:0.3047,m12_10:0.1497},
  "22.35":{cement_bags:5.0894,scr_sand:0.2704,m20mm:0.3626,m12_10:0.1781},
  "22.36":{cement_bags:5.973,scr_sand:0.3173,m20mm:0.4256,m12_10:0.2091},
  "22.37":{cement_bags:6.2832,scr_sand:0.3338,m20mm:0.4477,m12_10:0.2199},
  "22.38":{cement_bags:6.9272,scr_sand:0.368,m20mm:0.4936,m12_10:0.2425},
  // ---- Added from CSV review (confidence in comment; Low = verify before use) ----
  "3.34":{bitumen:0.0002}, // High
  "14.01":{ms_bars:1}, // High
  "14.71":{cement_bags:6,scr_sand:0.44,m40mm:0.56,m20mm:0.22,m12_10:0.11}, // High
  "15.05":{cement_bags:6,scr_sand:0.445,m40mm:0.67,m20mm:0.22}, // per bridge rate analysis: sand 0.445, 40mm+ 0.67, below 40mm 0.22
  "15.12":{cement_bags:2.2619,scr_sand:0.1202,m20mm:0.1612,m12_10:0.0792}, // High
  "15.14":{cement_bags:2.4544,scr_sand:0.1304,m20mm:0.1749,m12_10:0.0859}, // High
  "15.110":{cement_bags:1.3121,scr_sand:0.0676,m20mm:0.0907,m12_10:0.0445}, // High
  "15.120":{cement_bags:4.4101,scr_sand:0.2272,m20mm:0.3047,m12_10:0.1497}, // High
  "15.130":{cement_bags:1.5062,scr_sand:0.0753,m20mm:0.101,m12_10:0.0496}, // High
  "15.140":{cement_bags:5.4075,scr_sand:0.2704,m20mm:0.3626,m12_10:0.1781}, // High
  "17.14":{cement_bags:7,scr_sand:0.425,m20mm:0.57,m12_10:0.28}, // High
  "17.16":{cement_bags:8,scr_sand:0.425,m20mm:0.57,m12_10:0.28}, // High
  "17.17":{cement_bags:8.25,scr_sand:0.425,m20mm:0.57,m12_10:0.28}, // High
  "17.18":{cement_bags:7,scr_sand:0.425,m20mm:0.57,m12_10:0.28}, // High
  "17.20":{cement_bags:8,scr_sand:0.425,m20mm:0.57,m12_10:0.28}, // High
  "17.22":{cement_bags:8,scr_sand:0.425,m20mm:0.57,m12_10:0.28}, // High
  "17.23":{cement_bags:7.5,scr_sand:0.425,m20mm:0.57,m12_10:0.28}, // High
  "17.24":{cement_bags:8,scr_sand:0.425,m20mm:0.57,m12_10:0.28}, // High
  "17.28":{cement_bags:7,scr_sand:0.425,m40mm:0.56,m20mm:0.22,m12_10:0.11}, // High
  "17.38":{cement_bags:6,scr_sand:0.44,m40mm:0.56,m20mm:0.22,m12_10:0.11}, // High
  "17.39":{cement_bags:7,scr_sand:0.425,m40mm:0.56,m20mm:0.22,m12_10:0.11}, // High
  "17.43":{cement_bags:7,scr_sand:0.425,m40mm:0.56,m20mm:0.22,m12_10:0.11}, // High
  "17.47":{cement_bags:7,scr_sand:0.425,m20mm:0.57,m12_10:0.28}, // High
  "17.48":{cement_bags:7.5,scr_sand:0.425,m20mm:0.57,m12_10:0.28}, // High
  "17.49":{cement_bags:8,scr_sand:0.425,m20mm:0.57,m12_10:0.28}, // High
  "17.50":{cement_bags:8.25,scr_sand:0.425,m20mm:0.57,m12_10:0.28}, // High
  "17.58":{cement_bags:7,scr_sand:0.425,m20mm:0.57,m12_10:0.28}, // High
  "17.59":{cement_bags:7.5,scr_sand:0.425,m20mm:0.57,m12_10:0.28}, // High
  "17.60":{cement_bags:8,scr_sand:0.425,m20mm:0.57,m12_10:0.28}, // High
  "17.61":{cement_bags:8.25,scr_sand:0.425,m20mm:0.57,m12_10:0.28}, // High
  "17.62":{cement_bags:8.5,scr_sand:0.425,m20mm:0.57,m12_10:0.28}, // High
  "32.07":{cement_bags:0.17,scr_sand:0.025}, // High
  "51.139 a":{m20mm:0.018,m12_10:0.009,bitumen:0.00146}, // High
  "51.139 b":{m20mm:0.018,m12_10:0.009,bitumen:0.00146}, // High
  "4.05":{bitumen:0.001,m12_10:0.015}, // Medium
  "4.06":{bitumen:0.0009,m12_10:0.0105}, // Medium
  "5.01":{cement_bags:8,scr_sand:0.425,m20mm:0.57,m12_10:0.28}, // Medium
  "5.02":{cement_bags:8.25,scr_sand:0.425,m20mm:0.57,m12_10:0.28}, // Medium
  "5.03":{cement_bags:8,scr_sand:0.47,m20mm:0.57,m12_10:0.28}, // Medium
  "5.04":{cement_bags:8,scr_sand:0.425,m20mm:0.57,m12_10:0.28}, // Medium
  "5.05":{cement_bags:8.25,scr_sand:0.425,m20mm:0.57,m12_10:0.28}, // Medium
  "5.06":{cement_bags:8,scr_sand:0.47,m20mm:0.57,m12_10:0.28}, // Medium
  "8.06":{bitumen:0.0726,m20mm:0.835,m12_10:0.209,sand:0.366}, // Medium
  "14.77":{cement_bags:6,scr_sand:0.44,m40mm:0.56,m20mm:0.22,m12_10:0.11}, // Medium
  "15.13":{cement_bags:6,scr_sand:0.44,m40mm:0.56,m20mm:0.22,m12_10:0.11}, // Medium
  "16.07":{cement_bags:8.25,scr_sand:0.425,m20mm:0.57,m12_10:0.28}, // Medium
  "17.29":{cement_bags:7.5,scr_sand:0.425,m20mm:0.57,m12_10:0.28}, // Medium
  "17.30":{cement_bags:8,scr_sand:0.425,m20mm:0.57,m12_10:0.28}, // Medium
  "17.32":{cement_bags:7,scr_sand:0.425,m20mm:0.57,m12_10:0.28}, // Medium
  "17.33":{cement_bags:7.5,scr_sand:0.425,m20mm:0.57,m12_10:0.28}, // Medium
  "17.34":{cement_bags:8,scr_sand:0.425,m20mm:0.57,m12_10:0.28}, // Medium
  "17.35":{cement_bags:8.25,scr_sand:0.425,m20mm:0.57,m12_10:0.28}, // Medium
  "17.40":{cement_bags:7.5,scr_sand:0.445,m20mm:0.6,m12_10:0.29}, // per bridge rate analysis: sand 0.445, metal 0.89 (below 40mm lead) // Medium
  "17.41":{cement_bags:8,scr_sand:0.425,m20mm:0.57,m12_10:0.28}, // Medium
  "17.44":{cement_bags:7.5,scr_sand:0.425,m20mm:0.57,m12_10:0.28}, // Medium
  "17.45":{cement_bags:8,scr_sand:0.425,m20mm:0.57,m12_10:0.28}, // Medium
  "17.46":{cement_bags:8.25,scr_sand:0.425,m20mm:0.57,m12_10:0.28}, // Medium
  "17.52":{cement_bags:7,scr_sand:0.425,m20mm:0.57,m12_10:0.28}, // Medium
  "17.53":{cement_bags:7.5,scr_sand:0.425,m20mm:0.57,m12_10:0.28}, // Medium
  "17.54":{cement_bags:8,scr_sand:0.425,m20mm:0.57,m12_10:0.28}, // Medium
  "17.55":{cement_bags:8.25,scr_sand:0.425,m20mm:0.57,m12_10:0.28}, // Medium
  "17.65":{ms_bars:1}, // Medium
  "19.15":{cement_bags:8.25,scr_sand:0.425,m20mm:0.57,m12_10:0.28}, // Medium
  "26.34":{ms_bars:1}, // Medium
  "31.06":{cement_bags:0.14,scr_sand:0.015}, // Medium
  "33.25":{cement_bags:0.19,scr_sand:0.02}, // Medium
  "33.26":{cement_bags:0.19,scr_sand:0.02}, // Medium
  "33.27":{cement_bags:0.19,scr_sand:0.02}, // Medium
  "51.133":{bitumen:0.13664,m20mm:0.118,m12_10:0.9,sand:0.458}, // Medium
  "4.04":{bitumen:0.0012,m20mm:0.022}, // Low
  "4.07":{bitumen:0.00075,m12_10:0.009}, // Low
  "4.13":{bitumen:0.0012,m12_10:0.009}, // Low
  "14.55.a":{overmetal:0.0005},
  "5.07":{cement_bags:8,scr_sand:0.425,m20mm:0.57,m12_10:0.28}, // Low
  "5.08":{cement_bags:8.25,scr_sand:0.425,m20mm:0.57,m12_10:0.28}, // Low
  "5.09":{cement_bags:8,scr_sand:0.47,m20mm:0.57,m12_10:0.28}, // Low
  "5.10":{cement_bags:8,scr_sand:0.425,m20mm:0.57,m12_10:0.28}, // Low
  "5.11":{cement_bags:8.25,scr_sand:0.425,m20mm:0.57,m12_10:0.28}, // Low
  "5.12":{cement_bags:8,scr_sand:0.47,m20mm:0.57,m12_10:0.28}, // Low
  "11.07":{cement_bags:1.7,scr_sand:0.35,rubble:1.16}, // CM 1:5 - cement 0.085 MT = 1.7 bags (fixed)
  "12.27":{cement_bags:1.7,scr_sand:0.35,rubble:1.16}, // CM 1:5 - cement 0.085 MT = 1.7 bags (fixed)
  "14.56":{cement_bags:0.42,scr_sand:0.02,m20mm:0.027,ms_bars:0.013}, // Low
  "14.57":{cement_bags:0.42,scr_sand:0.02,m20mm:0.027,ms_bars:0.013}, // Low
  "14.79":{cement_bags:2.05,scr_sand:0.35,rubble:1.16}, // Low
  "15.09":{cement_bags:2.05,scr_sand:0.35,rubble:1.16}, // Low
  "15.11":{cement_bags:2.05,scr_sand:0.35,rubble:1.16}, // Low
  "15.15":{cement_bags:1.24,scr_sand:0.25}, // Low
  "17.63":{cement_bags:10.4,scr_sand:0.425,m20mm:0.57,m12_10:0.28}, // Low
  "17.64":{cement_bags:10.8,scr_sand:0.425,m20mm:0.57,m12_10:0.28}, // Low
  "28.02":{cement_bags:1.7,scr_sand:0.35,rubble:1.16}, // UCR CM 1:5 basement - 1.7 bags (same as 11.07)
  "33.30":{cement_bags:0.7,scr_sand:0.0425,m20mm:0.057,m12_10:0.028}, // Low
  "33.31":{cement_bags:1.6,scr_sand:0.085,m20mm:0.114,m12_10:0.056}, // Low
  "43.23":{cement_bags:0.25,scr_sand:0.035}, // Low
  "49.26":{cement_bags:7,scr_sand:0.425,m20mm:0.57,m12_10:0.28}, // Low
  "49.27":{cement_bags:7.5,scr_sand:0.425,m20mm:0.57,m12_10:0.28}, // Low
  "42.06":{np2_100:1,cement_bags:0.024,sand:0.0016},
  "42.07":{np2_150:1,cement_bags:0.036,sand:0.0024},
  "42.08":{np2_225:1,cement_bags:0.054,sand:0.0037},
  "42.09":{np2_300:1,cement_bags:0.071,sand:0.0049},
  "19.42":{ms_bars:0.001},
  "23.01":{ms_bars:1},
  "23.02":{ms_bars:1},
  "23.03":{ms_bars:1},
  "23.04":{ms_bars:1},
  "23.06":{ms_bars:1},
  "23.07":{ms_bars:1},
  "23.11":{ms_bars:1},
  "23.12":{ms_bars:1},
  "19.01":{ms_bars:1},
  "17.67":{ms_bars:1},
  "51.159":{ms_bars:1},
  "51.158":{ms_bars:1},
  "51.16":{ms_bars:0.001},
  "12.28":{ms_bars:1},
  "12.31":{ms_bars:1},
  "15.128":{ms_bars:1},
  "22.57":{ms_bars:1},
  "22.58":{ms_bars:1},
  "17.70":{ms_bars:1},
  "14.06":{ms_bars:1},
  "21.39":{sand:1.0},
  "33.49":{scr_sand:0.03},
  "33.50":{scr_sand:0.03},
  // ---- added per bridge rate analysis (Parali) ----
  "12.70":{rubble:1.0}, // back filling behind abutment (granular material)
  "12.72":{m40mm:1.08}, // filter media behind abutment (metal 40mm & above lead)
  "2.27":{rubble:1.16}, // earthwork in embankment, departmental land (murum lead)
  "2.34":{m40mm:0.23} // dry rubble stone pitching 23 cm (metal 40mm & above lead)
};
