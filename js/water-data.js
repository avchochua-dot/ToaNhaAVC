/* Source facts, literal elevation marks and approximate digitization, separate from rendering. */
'use strict';
const WATER_DATA={
 "version": "V11",
 "receivedPages": [
  1,
  15
 ],
 "floorRefs": [
  "W9",
  "W10",
  "W11",
  "W11",
  "W12",
  "W12",
  "W12",
  "W13",
  "W13",
  "W14",
  "W14",
  "W15",
  "W15",
  "W7"
 ],
 "floors": [
  {
   "level": 1,
   "ref": "W10",
   "male": 2.475,
   "female": 2.99,
   "sourceNote": "BOD sur plan; interpreted as centre line using general note W6",
   "samePlanAs4": false
  },
  {
   "level": 2,
   "ref": "W11",
   "male": 2.455,
   "female": 2.455,
   "sourceNote": "BOD sur plan; interpreted as centre line using general note W6",
   "samePlanAs4": false
  },
  {
   "level": 3,
   "ref": "W11",
   "male": 2.455,
   "female": 2.84,
   "sourceNote": "BOD sur plan; interpreted as centre line using general note W6",
   "samePlanAs4": false
  },
  {
   "level": 4,
   "ref": "W12",
   "male": 2.455,
   "female": 2.455,
   "sourceNote": "BOD sur plan; interpreted as centre line using general note W6",
   "samePlanAs4": false
  },
  {
   "level": 5,
   "ref": "W12",
   "male": 2.455,
   "female": 2.455,
   "sourceNote": "BOD sur plan; interpreted as centre line using general note W6",
   "samePlanAs4": true
  },
  {
   "level": 6,
   "ref": "W12",
   "male": 2.455,
   "female": 2.455,
   "sourceNote": "BOD sur plan; interpreted as centre line using general note W6",
   "samePlanAs4": false
  },
  {
   "level": 7,
   "ref": "W13",
   "male": 2.455,
   "female": 2.455,
   "sourceNote": "BOD sur plan; interpreted as centre line using general note W6",
   "samePlanAs4": false
  },
  {
   "level": 8,
   "ref": "W13",
   "male": 2.455,
   "female": 2.455,
   "sourceNote": "BOD sur plan; interpreted as centre line using general note W6",
   "samePlanAs4": false
  },
  {
   "level": 9,
   "ref": "W14",
   "male": 2.455,
   "female": 2.455,
   "sourceNote": "BOD sur plan; interpreted as centre line using general note W6",
   "samePlanAs4": false
  },
  {
   "level": 10,
   "ref": "W14",
   "male": 2.455,
   "female": 2.455,
   "sourceNote": "BOD sur plan; interpreted as centre line using general note W6",
   "samePlanAs4": false
  },
  {
   "level": 11,
   "ref": "W15",
   "male": 2.455,
   "female": 2.455,
   "sourceNote": "BOD sur plan; interpreted as centre line using general note W6",
   "samePlanAs4": false
  },
  {
   "level": 12,
   "ref": "W15",
   "male": 2.455,
   "female": 2.455,
   "sourceNote": "BOD sur plan; interpreted as centre line using general note W6",
   "samePlanAs4": false
  }
 ],
 "tankCells": [
  {
   "code": "PCCC-1",
   "volumeSource": 24.96,
   "x": -24.868,
   "z": -3.292,
   "w": 3.397,
   "d": 1.721,
   "pixelBounds": [
    630,
    435,
    780,
    510
   ],
   "source": "W9",
   "depthWater": 1.3
  },
  {
   "code": "PCCC-2",
   "volumeSource": 62.4,
   "x": -25.774,
   "z": 5.575,
   "w": 5.209,
   "d": 6.378,
   "pixelBounds": [
    550,
    720,
    780,
    998
   ],
   "source": "W9",
   "depthWater": 1.3
  },
  {
   "code": "PCCC-3",
   "volumeSource": 13.65,
   "x": -19.772,
   "z": -3.2,
   "w": 5.889,
   "d": 1.904,
   "pixelBounds": [
    800,
    435,
    1060,
    518
   ],
   "source": "W9",
   "depthWater": 1.3
  },
  {
   "code": "PCCC-4",
   "volumeSource": 41.73,
   "x": -19.772,
   "z": 5.575,
   "w": 5.889,
   "d": 6.378,
   "pixelBounds": [
    800,
    720,
    1060,
    998
   ],
   "source": "W9",
   "depthWater": 1.3
  },
  {
   "code": "PCCC-5",
   "volumeSource": 17.42,
   "x": -12.208,
   "z": -3.2,
   "w": 7.066,
   "d": 1.904,
   "pixelBounds": [
    1108,
    435,
    1420,
    518
   ],
   "source": "W9",
   "depthWater": 1.3
  },
  {
   "code": "PCCC-6",
   "volumeSource": 67.34,
   "x": -12.208,
   "z": 5.575,
   "w": 7.066,
   "d": 6.378,
   "pixelBounds": [
    1108,
    720,
    1420,
    998
   ],
   "source": "W9",
   "depthWater": 1.3
  },
  {
   "code": "PCCC-7",
   "volumeSource": 21.97,
   "x": -12.264,
   "z": 13.283,
   "w": 6.953,
   "d": 2.753,
   "pixelBounds": [
    1108,
    1135,
    1415,
    1255
   ],
   "source": "W9",
   "depthWater": 1.3
  },
  {
   "code": "PCCC-8",
   "volumeSource": 31.72,
   "x": -4.541,
   "z": -2.833,
   "w": 6.681,
   "d": 2.638,
   "pixelBounds": [
    1455,
    435,
    1750,
    550
   ],
   "source": "W9",
   "depthWater": 1.3
  },
  {
   "code": "PCCC-9",
   "volumeSource": 72.41,
   "x": -4.541,
   "z": 5.575,
   "w": 6.681,
   "d": 6.378,
   "pixelBounds": [
    1455,
    720,
    1750,
    998
   ],
   "source": "W9",
   "depthWater": 1.3
  },
  {
   "code": "PCCC-10",
   "volumeSource": 41.08,
   "x": 6.274,
   "z": -2.26,
   "w": 11.777,
   "d": 3.785,
   "pixelBounds": [
    1820,
    435,
    2340,
    600
   ],
   "source": "W9",
   "depthWater": 1.3
  },
  {
   "code": "PCCC-11",
   "volumeSource": 108.42,
   "x": 6.274,
   "z": 5.575,
   "w": 11.777,
   "d": 6.378,
   "pixelBounds": [
    1820,
    720,
    2340,
    998
   ],
   "source": "W9",
   "depthWater": 1.3
  },
  {
   "code": "PCCC-12",
   "volumeSource": 107.38,
   "x": 18.051,
   "z": 5.575,
   "w": 9.06,
   "d": 6.378,
   "pixelBounds": [
    2400,
    720,
    2800,
    998
   ],
   "source": "W9",
   "depthWater": 1.3
  },
  {
   "code": "PCCC-13",
   "volumeSource": 27.95,
   "x": 25.072,
   "z": 5.575,
   "w": 2.718,
   "d": 6.378,
   "pixelBounds": [
    2850,
    720,
    2970,
    998
   ],
   "source": "W9",
   "depthWater": 1.3
  },
  {
   "code": "PCCC-14",
   "volumeSource": 11.98,
   "x": 25.072,
   "z": -2.26,
   "w": 2.718,
   "d": 3.785,
   "pixelBounds": [
    2850,
    435,
    2970,
    600
   ],
   "source": "W9",
   "depthWater": 1.3
  },
  {
   "code": "SH-1",
   "volumeSource": 35.49,
   "x": 19.353,
   "z": -1.113,
   "w": 5.096,
   "d": 1.491,
   "pixelBounds": [
    2545,
    535,
    2770,
    600
   ],
   "source": "W9",
   "depthWater": 1.3
  }
 ],
 "roofTankCount": 2,
 "roofTankVolumeEach": 10,
 "pumpDuty": {
  "count": 2,
  "Q": 20,
  "H": 70,
  "arrangement": "01 làm việc + 01 dự phòng, luân phiên"
 },
 "booster": {
  "count": 2,
  "Q": 10,
  "H": 20,
  "pressureVesselLitres": 100,
  "servedFloors": [
   10,
   11,
   12
  ]
 },
 "heightBasis": "W6: cao độ cấp nước theo tâm ống so FFL; giữ nguyên nhãn BOD trên từng mặt bằng để kiểm tra",
 "sourceLimits": [
  "Chưa có mặt bằng tum–mái (tờ P-1008) và các chi tiết sau trang 15",
  "Chưa có phần sơ đồ / mặt bằng thoát nước, nước mưa",
  "Chưa có kích thước sản phẩm bồn / bơm, mặt cắt cao độ đáy bể",
  "Cần xác nhận DN/OD: bảng quy đổi W6 và bảng PPR trên W7 dùng DN khác nhau"
 ]
};
