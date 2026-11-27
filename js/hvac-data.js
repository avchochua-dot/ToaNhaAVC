// HVAC source inventory, scan coordinates and unresolved source values.
const HVAC_DATA={
  "version": "V16",
  "sourcePages": 48,
  "drawingCount": 41,
  "units": "m",
  "coordinateSystem": "X: 1–5; Y: absolute elevation; Z: A–C",
  "geometryStatus": "XY số hóa từ scan; thân và nozzle biểu diễn; cao độ tuyến cần phối hợp.",
  "ceilings": {
    "1": 3.0,
    "2": 2.7,
    "3": 2.7,
    "4": 2.7,
    "5": 2.7,
    "6": 2.7,
    "7": 2.7,
    "8": 2.7,
    "9": 2.7,
    "10": 2.7,
    "11": 2.7,
    "12": 3.3
  },
  "equipment": [
    {
      "id": "H-IDU-T01-01",
      "sourceTag": "IDU-T1",
      "level": 1,
      "capacityKW": 16,
      "type": "ducted",
      "xz": [
        4.3,
        6.3
      ],
      "room": "Đại sảnh",
      "yawDegrees": 90,
      "terminals": [
        1200,
        1200
      ],
      "system": "T1+2",
      "refs": [
        "H20",
        "H38",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T01-02",
      "sourceTag": "IDU-T1",
      "level": 1,
      "capacityKW": 16,
      "type": "ducted",
      "xz": [
        9.1,
        6.3
      ],
      "room": "Đại sảnh",
      "yawDegrees": 90,
      "terminals": [
        1200,
        1200
      ],
      "system": "T1+2",
      "refs": [
        "H20",
        "H38",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T01-03",
      "sourceTag": "IDU-T1",
      "level": 1,
      "capacityKW": 9,
      "type": "ducted",
      "xz": [
        19.0,
        2.2
      ],
      "room": "Khánh tiết",
      "yawDegrees": 0,
      "terminals": [
        450,
        450
      ],
      "system": "T1+2",
      "refs": [
        "H20",
        "H38",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T01-04",
      "sourceTag": "IDU-T1",
      "level": 1,
      "capacityKW": 9,
      "type": "ducted",
      "xz": [
        18.0,
        7.1
      ],
      "room": "Khánh tiết",
      "yawDegrees": 0,
      "terminals": [
        450,
        450
      ],
      "system": "T1+2",
      "refs": [
        "H20",
        "H38",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T01-05",
      "sourceTag": "IDU-T1",
      "level": 1,
      "capacityKW": 9,
      "type": "ducted",
      "xz": [
        7.65,
        14.4
      ],
      "room": "Sảnh thang",
      "yawDegrees": 90,
      "terminals": [
        1400
      ],
      "system": "T1+2",
      "refs": [
        "H20",
        "H38",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T01-06",
      "sourceTag": "IDU-T1",
      "level": 1,
      "capacityKW": 14,
      "type": "cassette",
      "xz": [
        19.0,
        13.8
      ],
      "room": "Vận hành tòa nhà / trực chống cháy",
      "yawDegrees": 0,
      "terminals": [],
      "system": "T1+2",
      "refs": [
        "H20",
        "H38",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T02-01",
      "sourceTag": "IDU-T2",
      "level": 2,
      "capacityKW": 16,
      "type": "ducted",
      "xz": [
        3.8,
        4.4
      ],
      "room": "Truyền thống",
      "yawDegrees": 90,
      "terminals": [
        600,
        600
      ],
      "system": "T1+2",
      "refs": [
        "H21",
        "H39",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T02-02",
      "sourceTag": "IDU-T2",
      "level": 2,
      "capacityKW": 16,
      "type": "ducted",
      "xz": [
        10.1,
        4.4
      ],
      "room": "Truyền thống",
      "yawDegrees": 90,
      "terminals": [
        600,
        600
      ],
      "system": "T1+2",
      "refs": [
        "H21",
        "H39",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T02-03",
      "sourceTag": "IDU-T2",
      "level": 2,
      "capacityKW": 11.2,
      "type": "ducted",
      "xz": [
        18.7,
        2.4
      ],
      "room": "Đào tạo",
      "yawDegrees": 0,
      "terminals": [
        600,
        600
      ],
      "system": "T1+2",
      "refs": [
        "H21",
        "H39",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T02-04",
      "sourceTag": "IDU-T2",
      "level": 2,
      "capacityKW": 11.2,
      "type": "ducted",
      "xz": [
        18.7,
        6.4
      ],
      "room": "Đào tạo",
      "yawDegrees": 0,
      "terminals": [
        600,
        600
      ],
      "system": "T1+2",
      "refs": [
        "H21",
        "H39",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T02-05",
      "sourceTag": "IDU-T2",
      "level": 2,
      "capacityKW": 16,
      "type": "ducted",
      "xz": [
        21.0,
        17.8
      ],
      "room": "Đảng đoàn",
      "yawDegrees": 90,
      "terminals": [
        1200,
        1200
      ],
      "system": "T1+2",
      "refs": [
        "H21",
        "H39",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T02-06",
      "sourceTag": "IDU-T2",
      "level": 2,
      "capacityKW": 2.8,
      "type": "wall",
      "xz": [
        16.9,
        11.85
      ],
      "room": "Y tế",
      "yawDegrees": 0,
      "terminals": [],
      "system": "T1+2",
      "refs": [
        "H21",
        "H39",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T02-07",
      "sourceTag": "IDU-T2",
      "level": 2,
      "capacityKW": 14,
      "type": "wall",
      "xz": [
        18.45,
        17.5
      ],
      "room": "Máy chủ · máy thuộc VRF",
      "yawDegrees": -90,
      "terminals": [],
      "system": "T1+2",
      "refs": [
        "H21",
        "H39",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T02-08",
      "sourceTag": "IDU-T2",
      "level": 2,
      "capacityKW": 14,
      "type": "wall",
      "xz": [
        18.45,
        20.0
      ],
      "room": "Máy chủ · máy độc lập",
      "yawDegrees": -90,
      "terminals": [],
      "system": "T2",
      "refs": [
        "H21",
        "H39",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T03-01",
      "sourceTag": "IDU-T3",
      "level": 3,
      "capacityKW": 16,
      "type": "ducted",
      "xz": [
        3.8,
        4.4
      ],
      "room": "Thí nghiệm thiết bị điện",
      "yawDegrees": 90,
      "terminals": [
        600,
        600
      ],
      "system": "T3+4",
      "refs": [
        "H21",
        "H39",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T03-02",
      "sourceTag": "IDU-T3",
      "level": 3,
      "capacityKW": 16,
      "type": "ducted",
      "xz": [
        10.1,
        4.4
      ],
      "room": "Thí nghiệm thiết bị điện",
      "yawDegrees": 90,
      "terminals": [
        600,
        600
      ],
      "system": "T3+4",
      "refs": [
        "H21",
        "H39",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T03-03",
      "sourceTag": "IDU-T3",
      "level": 3,
      "capacityKW": 11.2,
      "type": "ducted",
      "xz": [
        18.7,
        1.8
      ],
      "room": "Dự phòng các dự án",
      "yawDegrees": 0,
      "terminals": [
        600,
        600
      ],
      "system": "T3+4",
      "refs": [
        "H21",
        "H39",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T03-04",
      "sourceTag": "IDU-T3",
      "level": 3,
      "capacityKW": 11.2,
      "type": "ducted",
      "xz": [
        18.7,
        6.9
      ],
      "room": "Dự phòng các dự án",
      "yawDegrees": 0,
      "terminals": [
        600,
        600
      ],
      "system": "T3+4",
      "refs": [
        "H21",
        "H39",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T03-05",
      "sourceTag": "IDU-T3",
      "level": 3,
      "capacityKW": 11.2,
      "type": "ducted",
      "xz": [
        18.7,
        14.5
      ],
      "room": "Thư viện",
      "yawDegrees": 0,
      "terminals": [
        600,
        600
      ],
      "system": "T3+4",
      "refs": [
        "H21",
        "H39",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T03-06",
      "sourceTag": "IDU-T3",
      "level": 3,
      "capacityKW": 11.2,
      "type": "ducted",
      "xz": [
        18.7,
        19.4
      ],
      "room": "Thư viện",
      "yawDegrees": 0,
      "terminals": [
        600,
        600
      ],
      "system": "T3+4",
      "refs": [
        "H21",
        "H39",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T04-01",
      "sourceTag": "IDU-T4,5",
      "level": 4,
      "capacityKW": 5.6,
      "type": "wall",
      "xz": [
        1.5,
        2.8
      ],
      "room": "Nghỉ nhân viên 1A",
      "yawDegrees": 180,
      "terminals": [],
      "system": "T3+4",
      "refs": [
        "H22",
        "H40",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T04-02",
      "sourceTag": "IDU-T4,5",
      "level": 4,
      "capacityKW": 5.6,
      "type": "wall",
      "xz": [
        6.8,
        2.8
      ],
      "room": "Nghỉ nhân viên 1B",
      "yawDegrees": 180,
      "terminals": [],
      "system": "T3+4",
      "refs": [
        "H22",
        "H40",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T04-03",
      "sourceTag": "IDU-T4,5",
      "level": 4,
      "capacityKW": 5.6,
      "type": "wall",
      "xz": [
        16.0,
        2.8
      ],
      "room": "Nghỉ nhân viên 2A",
      "yawDegrees": 180,
      "terminals": [],
      "system": "T3+4",
      "refs": [
        "H22",
        "H40",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T04-04",
      "sourceTag": "IDU-T4,5",
      "level": 4,
      "capacityKW": 5.6,
      "type": "wall",
      "xz": [
        22.0,
        2.8
      ],
      "room": "Nghỉ nhân viên 2B",
      "yawDegrees": 180,
      "terminals": [],
      "system": "T3+4",
      "refs": [
        "H22",
        "H40",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T04-05",
      "sourceTag": "IDU-T4,5",
      "level": 4,
      "capacityKW": 11.2,
      "type": "ducted",
      "xz": [
        4.4,
        5.4
      ],
      "room": "Sinh hoạt chung 1",
      "yawDegrees": 0,
      "terminals": [
        600,
        600
      ],
      "system": "T3+4",
      "refs": [
        "H22",
        "H40",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T04-06",
      "sourceTag": "IDU-T4,5",
      "level": 4,
      "capacityKW": 11.2,
      "type": "ducted",
      "xz": [
        11.1,
        5.9
      ],
      "room": "Nghỉ nhân viên trung tâm",
      "yawDegrees": 90,
      "terminals": [
        1200,
        1200
      ],
      "system": "T3+4",
      "refs": [
        "H22",
        "H40",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T04-07",
      "sourceTag": "IDU-T4,5",
      "level": 4,
      "capacityKW": 11.2,
      "type": "ducted",
      "xz": [
        18.1,
        5.4
      ],
      "room": "Sinh hoạt chung 2",
      "yawDegrees": 0,
      "terminals": [
        600,
        600
      ],
      "system": "T3+4",
      "refs": [
        "H22",
        "H40",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T04-08",
      "sourceTag": "IDU-T4,5",
      "level": 4,
      "capacityKW": 11.2,
      "type": "ducted",
      "xz": [
        18.1,
        15.1
      ],
      "room": "Sinh hoạt chung 3",
      "yawDegrees": 0,
      "terminals": [
        1200,
        1200
      ],
      "system": "T3+4",
      "refs": [
        "H22",
        "H40",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T04-09",
      "sourceTag": "IDU-T4,5",
      "level": 4,
      "capacityKW": 11.2,
      "type": "ducted",
      "xz": [
        18.1,
        20.0
      ],
      "room": "Sinh hoạt chung 3",
      "yawDegrees": 0,
      "terminals": [
        1200,
        1200
      ],
      "system": "T3+4",
      "refs": [
        "H22",
        "H40",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T05-01",
      "sourceTag": "IDU-T4,5",
      "level": 5,
      "capacityKW": 5.6,
      "type": "wall",
      "xz": [
        1.5,
        2.8
      ],
      "room": "Nghỉ nhân viên 1A",
      "yawDegrees": 180,
      "terminals": [],
      "system": "T5+6",
      "refs": [
        "H22",
        "H40",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T05-02",
      "sourceTag": "IDU-T4,5",
      "level": 5,
      "capacityKW": 5.6,
      "type": "wall",
      "xz": [
        6.8,
        2.8
      ],
      "room": "Nghỉ nhân viên 1B",
      "yawDegrees": 180,
      "terminals": [],
      "system": "T5+6",
      "refs": [
        "H22",
        "H40",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T05-03",
      "sourceTag": "IDU-T4,5",
      "level": 5,
      "capacityKW": 5.6,
      "type": "wall",
      "xz": [
        16.0,
        2.8
      ],
      "room": "Nghỉ nhân viên 2A",
      "yawDegrees": 180,
      "terminals": [],
      "system": "T5+6",
      "refs": [
        "H22",
        "H40",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T05-04",
      "sourceTag": "IDU-T4,5",
      "level": 5,
      "capacityKW": 5.6,
      "type": "wall",
      "xz": [
        22.0,
        2.8
      ],
      "room": "Nghỉ nhân viên 2B",
      "yawDegrees": 180,
      "terminals": [],
      "system": "T5+6",
      "refs": [
        "H22",
        "H40",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T05-05",
      "sourceTag": "IDU-T4,5",
      "level": 5,
      "capacityKW": 11.2,
      "type": "ducted",
      "xz": [
        4.4,
        5.4
      ],
      "room": "Sinh hoạt chung 1",
      "yawDegrees": 0,
      "terminals": [
        600,
        600
      ],
      "system": "T5+6",
      "refs": [
        "H22",
        "H40",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T05-06",
      "sourceTag": "IDU-T4,5",
      "level": 5,
      "capacityKW": 11.2,
      "type": "ducted",
      "xz": [
        11.1,
        5.9
      ],
      "room": "Nghỉ nhân viên trung tâm",
      "yawDegrees": 90,
      "terminals": [
        1200,
        1200
      ],
      "system": "T5+6",
      "refs": [
        "H22",
        "H40",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T05-07",
      "sourceTag": "IDU-T4,5",
      "level": 5,
      "capacityKW": 11.2,
      "type": "ducted",
      "xz": [
        18.1,
        5.4
      ],
      "room": "Sinh hoạt chung 2",
      "yawDegrees": 0,
      "terminals": [
        600,
        600
      ],
      "system": "T5+6",
      "refs": [
        "H22",
        "H40",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T05-08",
      "sourceTag": "IDU-T4,5",
      "level": 5,
      "capacityKW": 11.2,
      "type": "ducted",
      "xz": [
        18.1,
        15.1
      ],
      "room": "Sinh hoạt chung 3",
      "yawDegrees": 0,
      "terminals": [
        1200,
        1200
      ],
      "system": "T5+6",
      "refs": [
        "H22",
        "H40",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T05-09",
      "sourceTag": "IDU-T4,5",
      "level": 5,
      "capacityKW": 11.2,
      "type": "ducted",
      "xz": [
        18.1,
        20.0
      ],
      "room": "Sinh hoạt chung 3",
      "yawDegrees": 0,
      "terminals": [
        1200,
        1200
      ],
      "system": "T5+6",
      "refs": [
        "H22",
        "H40",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T06-01",
      "sourceTag": "IDU-T6",
      "level": 6,
      "capacityKW": 16,
      "type": "ducted",
      "xz": [
        4.4,
        5.6
      ],
      "room": "Khu vực ăn uống",
      "yawDegrees": 90,
      "terminals": [
        600,
        600
      ],
      "system": "T5+6",
      "refs": [
        "H22",
        "H40",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T06-02",
      "sourceTag": "IDU-T6",
      "level": 6,
      "capacityKW": 16,
      "type": "ducted",
      "xz": [
        10.7,
        5.6
      ],
      "room": "Khu vực ăn uống",
      "yawDegrees": 90,
      "terminals": [
        600,
        600
      ],
      "system": "T5+6",
      "refs": [
        "H22",
        "H40",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T06-03",
      "sourceTag": "IDU-T6",
      "level": 6,
      "capacityKW": 16,
      "type": "ducted",
      "xz": [
        17.3,
        5.6
      ],
      "room": "Khu vực ăn uống",
      "yawDegrees": 90,
      "terminals": [
        600,
        600
      ],
      "system": "T5+6",
      "refs": [
        "H22",
        "H40",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T06-04",
      "sourceTag": "IDU-T6",
      "level": 6,
      "capacityKW": 14,
      "type": "cassette",
      "xz": [
        16.4,
        17.1
      ],
      "room": "Thể thao giữa giờ",
      "yawDegrees": 0,
      "terminals": [],
      "system": "T5+6",
      "refs": [
        "H22",
        "H40",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T06-05",
      "sourceTag": "IDU-T6",
      "level": 6,
      "capacityKW": 14,
      "type": "cassette",
      "xz": [
        20.8,
        17.1
      ],
      "room": "Thể thao giữa giờ",
      "yawDegrees": 0,
      "terminals": [],
      "system": "T5+6",
      "refs": [
        "H22",
        "H40",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T07-01",
      "sourceTag": "IDU-T7",
      "level": 7,
      "capacityKW": 9,
      "type": "ducted",
      "xz": [
        4.8,
        1.2
      ],
      "room": "Trưởng phòng 1",
      "yawDegrees": 0,
      "terminals": [
        450,
        450
      ],
      "system": "T7+8",
      "refs": [
        "H23",
        "H41",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T07-02",
      "sourceTag": "IDU-T7",
      "level": 7,
      "capacityKW": 5.6,
      "type": "ducted",
      "xz": [
        10.8,
        1.0
      ],
      "room": "Bộ phận LĐTL",
      "yawDegrees": 90,
      "terminals": [
        450
      ],
      "system": "T7+8",
      "refs": [
        "H23",
        "H41",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T07-03",
      "sourceTag": "IDU-T7",
      "level": 7,
      "capacityKW": 5.6,
      "type": "ducted",
      "xz": [
        15.7,
        1.2
      ],
      "room": "Trưởng phòng 2",
      "yawDegrees": 0,
      "terminals": [
        450
      ],
      "system": "T7+8",
      "refs": [
        "H23",
        "H41",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T07-04",
      "sourceTag": "IDU-T7",
      "level": 7,
      "capacityKW": 16,
      "type": "ducted",
      "xz": [
        6.6,
        6.7
      ],
      "room": "Hành chính và lao động",
      "yawDegrees": 0,
      "terminals": [
        600,
        600
      ],
      "system": "T7+8",
      "refs": [
        "H23",
        "H41",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T07-05",
      "sourceTag": "IDU-T7",
      "level": 7,
      "capacityKW": 9,
      "type": "ducted",
      "xz": [
        20.4,
        2.8
      ],
      "room": "Kế hoạch và vật tư 1",
      "yawDegrees": 0,
      "terminals": [
        450,
        450
      ],
      "system": "T7+8",
      "refs": [
        "H23",
        "H41",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T07-06",
      "sourceTag": "IDU-T7",
      "level": 7,
      "capacityKW": 9,
      "type": "ducted",
      "xz": [
        15.8,
        6.6
      ],
      "room": "Kế hoạch và vật tư 2",
      "yawDegrees": 0,
      "terminals": [
        600,
        600
      ],
      "system": "T7+8",
      "refs": [
        "H23",
        "H41",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T07-07",
      "sourceTag": "IDU-T7",
      "level": 7,
      "capacityKW": 9,
      "type": "ducted",
      "xz": [
        15.7,
        17.8
      ],
      "room": "Phòng họp",
      "yawDegrees": 0,
      "terminals": [
        450,
        450
      ],
      "system": "T7+8",
      "refs": [
        "H23",
        "H41",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T07-08",
      "sourceTag": "IDU-T7",
      "level": 7,
      "capacityKW": 9,
      "type": "ducted",
      "xz": [
        21.0,
        17.8
      ],
      "room": "Phòng họp",
      "yawDegrees": 0,
      "terminals": [
        450,
        450
      ],
      "system": "T7+8",
      "refs": [
        "H23",
        "H41",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T08-01",
      "sourceTag": "IDU-T8",
      "level": 8,
      "capacityKW": 14,
      "type": "ducted",
      "xz": [
        3.2,
        5.4
      ],
      "room": "PX sửa chữa",
      "yawDegrees": 90,
      "terminals": [
        600,
        600
      ],
      "system": "T7+8",
      "refs": [
        "H23",
        "H41",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T08-02",
      "sourceTag": "IDU-T8",
      "level": 8,
      "capacityKW": 7.1,
      "type": "ducted",
      "xz": [
        9.0,
        1.7
      ],
      "room": "Tổ trưởng điện",
      "yawDegrees": 90,
      "terminals": [
        600
      ],
      "system": "T7+8",
      "refs": [
        "H23",
        "H41",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T08-03",
      "sourceTag": "IDU-T8",
      "level": 8,
      "capacityKW": 7.1,
      "type": "ducted",
      "xz": [
        9.0,
        6.3
      ],
      "room": "PX vận hành",
      "yawDegrees": 90,
      "terminals": [
        600
      ],
      "system": "T7+8",
      "refs": [
        "H23",
        "H41",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T08-04",
      "sourceTag": "IDU-T8",
      "level": 8,
      "capacityKW": 11.2,
      "type": "wall",
      "xz": [
        17.9,
        0.0
      ],
      "room": "Máy chủ · máy thuộc VRF",
      "yawDegrees": -90,
      "terminals": [],
      "system": "T7+8",
      "refs": [
        "H23",
        "H41",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T08-05",
      "sourceTag": "IDU-T8",
      "level": 8,
      "capacityKW": 11.2,
      "type": "wall",
      "xz": [
        15.0,
        1.8
      ],
      "room": "Máy chủ · máy độc lập",
      "yawDegrees": 180,
      "terminals": [],
      "system": "T8",
      "refs": [
        "H23",
        "H41",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T08-06",
      "sourceTag": "IDU-T8",
      "level": 8,
      "capacityKW": 4.5,
      "type": "ducted",
      "xz": [
        20.9,
        0.9
      ],
      "room": "Trưởng phòng 3",
      "yawDegrees": 90,
      "terminals": [
        450
      ],
      "system": "T7+8",
      "refs": [
        "H23",
        "H41",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T08-07",
      "sourceTag": "IDU-T8",
      "level": 8,
      "capacityKW": 16,
      "type": "ducted",
      "xz": [
        19.4,
        5.5
      ],
      "room": "Kỹ thuật và an toàn",
      "yawDegrees": 0,
      "terminals": [
        600,
        600
      ],
      "system": "T7+8",
      "refs": [
        "H23",
        "H41",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T08-08",
      "sourceTag": "IDU-T8",
      "level": 8,
      "capacityKW": 16,
      "type": "ducted",
      "xz": [
        18.7,
        17.0
      ],
      "room": "TTBTTĐ và DVKT",
      "yawDegrees": 0,
      "terminals": [
        600,
        600
      ],
      "system": "T7+8",
      "refs": [
        "H23",
        "H41",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T09-01",
      "sourceTag": "IDU-T9",
      "level": 9,
      "capacityKW": 3.6,
      "type": "ducted",
      "xz": [
        2.8,
        -0.3
      ],
      "room": "Thủ quỹ",
      "yawDegrees": 0,
      "terminals": [
        800
      ],
      "system": "T9+10",
      "refs": [
        "H24",
        "H42",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T09-02",
      "sourceTag": "IDU-T9",
      "level": 9,
      "capacityKW": 7.1,
      "type": "ducted",
      "xz": [
        3.4,
        6.2
      ],
      "room": "Kế toán trưởng",
      "yawDegrees": 0,
      "terminals": [
        600
      ],
      "system": "T9+10",
      "refs": [
        "H24",
        "H42",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T09-03",
      "sourceTag": "IDU-T9",
      "level": 9,
      "capacityKW": 11.2,
      "type": "ducted",
      "xz": [
        9.4,
        2.6
      ],
      "room": "Tài chính kế toán 1",
      "yawDegrees": 0,
      "terminals": [
        600,
        600
      ],
      "system": "T9+10",
      "refs": [
        "H24",
        "H42",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T09-04",
      "sourceTag": "IDU-T9",
      "level": 9,
      "capacityKW": 11.2,
      "type": "ducted",
      "xz": [
        9.4,
        7.1
      ],
      "room": "Tài chính kế toán 2",
      "yawDegrees": 0,
      "terminals": [
        600,
        600
      ],
      "system": "T9+10",
      "refs": [
        "H24",
        "H42",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T09-05",
      "sourceTag": "IDU-T9",
      "level": 9,
      "capacityKW": 11.2,
      "type": "ducted",
      "xz": [
        18.3,
        2.6
      ],
      "room": "Xây dựng và QLDA 1",
      "yawDegrees": 0,
      "terminals": [
        600,
        600
      ],
      "system": "T9+10",
      "refs": [
        "H24",
        "H42",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T09-06",
      "sourceTag": "IDU-T9",
      "level": 9,
      "capacityKW": 14,
      "type": "ducted",
      "xz": [
        18.3,
        7.1
      ],
      "room": "Xây dựng và QLDA 2",
      "yawDegrees": 0,
      "terminals": [
        600,
        600
      ],
      "system": "T9+10",
      "refs": [
        "H24",
        "H42",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T09-07",
      "sourceTag": "IDU-T9",
      "level": 9,
      "capacityKW": 7.1,
      "type": "ducted",
      "xz": [
        16.0,
        17.0
      ],
      "room": "Thành viên ban kiểm soát",
      "yawDegrees": 90,
      "terminals": [
        600
      ],
      "system": "T9+10",
      "refs": [
        "H24",
        "H42",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T09-08",
      "sourceTag": "IDU-T9",
      "level": 9,
      "capacityKW": 7.1,
      "type": "ducted",
      "xz": [
        21.2,
        17.0
      ],
      "room": "Trưởng phòng ban kiểm soát",
      "yawDegrees": 90,
      "terminals": [
        600
      ],
      "system": "T9+10",
      "refs": [
        "H24",
        "H42",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T10-01",
      "sourceTag": "IDU-T10",
      "level": 10,
      "capacityKW": 3.6,
      "type": "wall",
      "xz": [
        7.1,
        0.7
      ],
      "room": "Nghỉ Phó TGĐ 1",
      "yawDegrees": 90,
      "terminals": [],
      "system": "T9+10",
      "refs": [
        "H24",
        "H42",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T10-02",
      "sourceTag": "IDU-T10",
      "level": 10,
      "capacityKW": 3.6,
      "type": "wall",
      "xz": [
        14.4,
        0.7
      ],
      "room": "Nghỉ Phó TGĐ 2",
      "yawDegrees": 90,
      "terminals": [],
      "system": "T9+10",
      "refs": [
        "H24",
        "H42",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T10-03",
      "sourceTag": "IDU-T10",
      "level": 10,
      "capacityKW": 3.6,
      "type": "wall",
      "xz": [
        17.5,
        0.7
      ],
      "room": "Nghỉ TGĐ",
      "yawDegrees": -90,
      "terminals": [],
      "system": "T9+10",
      "refs": [
        "H24",
        "H42",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T10-04",
      "sourceTag": "IDU-T10",
      "level": 10,
      "capacityKW": 11.2,
      "type": "ducted",
      "xz": [
        4.6,
        6.0
      ],
      "room": "Phó TGĐ 1",
      "yawDegrees": 90,
      "terminals": [
        1200,
        1200
      ],
      "system": "T9+10",
      "refs": [
        "H24",
        "H42",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T10-05",
      "sourceTag": "IDU-T10",
      "level": 10,
      "capacityKW": 11.2,
      "type": "ducted",
      "xz": [
        11.0,
        6.0
      ],
      "room": "Phó TGĐ 2",
      "yawDegrees": 90,
      "terminals": [
        1200,
        1200
      ],
      "system": "T9+10",
      "refs": [
        "H24",
        "H42",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T10-06",
      "sourceTag": "IDU-T10",
      "level": 10,
      "capacityKW": 16,
      "type": "ducted",
      "xz": [
        20.0,
        6.0
      ],
      "room": "Tổng giám đốc",
      "yawDegrees": 90,
      "terminals": [
        1200,
        1200
      ],
      "system": "T9+10",
      "refs": [
        "H24",
        "H42",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T10-07",
      "sourceTag": "IDU-T10",
      "level": 10,
      "capacityKW": 9,
      "type": "ducted",
      "xz": [
        15.3,
        17.2
      ],
      "room": "Phòng họp",
      "yawDegrees": 0,
      "terminals": [
        450,
        450
      ],
      "system": "T9+10",
      "refs": [
        "H24",
        "H42",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T10-08",
      "sourceTag": "IDU-T10",
      "level": 10,
      "capacityKW": 9,
      "type": "ducted",
      "xz": [
        20.6,
        17.2
      ],
      "room": "Phòng họp",
      "yawDegrees": 0,
      "terminals": [
        450,
        450
      ],
      "system": "T9+10",
      "refs": [
        "H24",
        "H42",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T11-01",
      "sourceTag": "IDU-T11",
      "level": 11,
      "capacityKW": 3.6,
      "type": "wall",
      "xz": [
        3.0,
        0.5
      ],
      "room": "Nghỉ Chủ tịch HĐQT",
      "yawDegrees": -90,
      "terminals": [],
      "system": "T11",
      "refs": [
        "H25",
        "H43",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T11-02",
      "sourceTag": "IDU-T11",
      "level": 11,
      "capacityKW": 3.6,
      "type": "wall",
      "xz": [
        7.0,
        0.5
      ],
      "room": "Nghỉ HĐQT 1",
      "yawDegrees": -90,
      "terminals": [],
      "system": "T11",
      "refs": [
        "H25",
        "H43",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T11-03",
      "sourceTag": "IDU-T11",
      "level": 11,
      "capacityKW": 3.6,
      "type": "wall",
      "xz": [
        12.7,
        0.5
      ],
      "room": "Nghỉ HĐQT 2",
      "yawDegrees": -90,
      "terminals": [],
      "system": "T11",
      "refs": [
        "H25",
        "H43",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T11-04",
      "sourceTag": "IDU-T11",
      "level": 11,
      "capacityKW": 3.6,
      "type": "wall",
      "xz": [
        18.1,
        0.5
      ],
      "room": "Nghỉ HĐQT 3",
      "yawDegrees": -90,
      "terminals": [],
      "system": "T11",
      "refs": [
        "H25",
        "H43",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T11-05",
      "sourceTag": "IDU-T11",
      "level": 11,
      "capacityKW": 11.2,
      "type": "ducted",
      "xz": [
        3.8,
        6.1
      ],
      "room": "Chủ tịch HĐQT",
      "yawDegrees": 90,
      "terminals": [
        1400,
        1400
      ],
      "system": "T11",
      "refs": [
        "H25",
        "H43",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T11-06",
      "sourceTag": "IDU-T11",
      "level": 11,
      "capacityKW": 9,
      "type": "ducted",
      "xz": [
        9.6,
        6.1
      ],
      "room": "Thành viên HĐQT 1",
      "yawDegrees": 90,
      "terminals": [
        1200
      ],
      "system": "T11",
      "refs": [
        "H25",
        "H43",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T11-07",
      "sourceTag": "IDU-T11",
      "level": 11,
      "capacityKW": 7.1,
      "type": "ducted",
      "xz": [
        15.3,
        6.1
      ],
      "room": "Thành viên HĐQT 2",
      "yawDegrees": 90,
      "terminals": [
        1200
      ],
      "system": "T11",
      "refs": [
        "H25",
        "H43",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T11-08",
      "sourceTag": "IDU-T11",
      "level": 11,
      "capacityKW": 9,
      "type": "ducted",
      "xz": [
        20.9,
        6.1
      ],
      "room": "Thành viên HĐQT 3",
      "yawDegrees": 90,
      "terminals": [
        1200
      ],
      "system": "T11",
      "refs": [
        "H25",
        "H43",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T11-09",
      "sourceTag": "IDU-T11",
      "level": 11,
      "capacityKW": 5.6,
      "type": "ducted",
      "xz": [
        16.1,
        19.1
      ],
      "room": "Thư ký",
      "yawDegrees": 90,
      "terminals": [
        600
      ],
      "system": "T11",
      "refs": [
        "H25",
        "H43",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T11-10",
      "sourceTag": "IDU-T11",
      "level": 11,
      "capacityKW": 9,
      "type": "ducted",
      "xz": [
        20.5,
        17.9
      ],
      "room": "Phòng họp",
      "yawDegrees": 90,
      "terminals": [
        450,
        450
      ],
      "system": "T11",
      "refs": [
        "H25",
        "H43",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T12-01",
      "sourceTag": "IDU-T12",
      "level": 12,
      "capacityKW": 7.1,
      "type": "ducted",
      "xz": [
        4.4,
        1.7
      ],
      "room": "Phòng khách",
      "yawDegrees": 0,
      "terminals": [
        1200
      ],
      "system": "T12",
      "refs": [
        "H25",
        "H43",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T12-02",
      "sourceTag": "IDU-T12",
      "level": 12,
      "capacityKW": 7.1,
      "type": "ducted",
      "xz": [
        9.8,
        1.7
      ],
      "room": "Phòng khách",
      "yawDegrees": 0,
      "terminals": [
        1200
      ],
      "system": "T12",
      "refs": [
        "H25",
        "H43",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T12-03",
      "sourceTag": "IDU-T12",
      "level": 12,
      "capacityKW": 11.2,
      "type": "ducted",
      "xz": [
        3.6,
        7.6
      ],
      "room": "Sảnh giải lao",
      "yawDegrees": 0,
      "terminals": [
        1200,
        1200
      ],
      "system": "T12",
      "refs": [
        "H25",
        "H43",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T12-04",
      "sourceTag": "IDU-T12",
      "level": 12,
      "capacityKW": 11.2,
      "type": "ducted",
      "xz": [
        11.0,
        7.6
      ],
      "room": "Sảnh giải lao",
      "yawDegrees": 0,
      "terminals": [
        1200,
        1200
      ],
      "system": "T12",
      "refs": [
        "H25",
        "H43",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T12-05",
      "sourceTag": "IDU-T12",
      "level": 12,
      "capacityKW": 14,
      "type": "ducted",
      "xz": [
        19.2,
        2.8
      ],
      "room": "Hội nghị",
      "yawDegrees": 0,
      "terminals": [
        1200,
        1200
      ],
      "system": "T12",
      "refs": [
        "H25",
        "H43",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T12-06",
      "sourceTag": "IDU-T12",
      "level": 12,
      "capacityKW": 14,
      "type": "ducted",
      "xz": [
        16.2,
        8.2
      ],
      "room": "Hội nghị",
      "yawDegrees": 0,
      "terminals": [
        1200,
        1200
      ],
      "system": "T12",
      "refs": [
        "H25",
        "H43",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T12-07",
      "sourceTag": "IDU-T12",
      "level": 12,
      "capacityKW": 14,
      "type": "ducted",
      "xz": [
        21.6,
        8.2
      ],
      "room": "Hội nghị",
      "yawDegrees": 0,
      "terminals": [
        1200,
        1200
      ],
      "system": "T12",
      "refs": [
        "H25",
        "H43",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T12-08",
      "sourceTag": "IDU-T12",
      "level": 12,
      "capacityKW": 14,
      "type": "ducted",
      "xz": [
        16.2,
        14.6
      ],
      "room": "Hội nghị",
      "yawDegrees": 0,
      "terminals": [
        1200,
        1200
      ],
      "system": "T12",
      "refs": [
        "H25",
        "H43",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T12-09",
      "sourceTag": "IDU-T12",
      "level": 12,
      "capacityKW": 14,
      "type": "ducted",
      "xz": [
        21.6,
        14.6
      ],
      "room": "Hội nghị",
      "yawDegrees": 0,
      "terminals": [
        1200,
        1200
      ],
      "system": "T12",
      "refs": [
        "H25",
        "H43",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T12-10",
      "sourceTag": "IDU-T12",
      "level": 12,
      "capacityKW": 14,
      "type": "ducted",
      "xz": [
        16.2,
        20.4
      ],
      "room": "Hội nghị",
      "yawDegrees": 0,
      "terminals": [
        1200,
        1200
      ],
      "system": "T12",
      "refs": [
        "H25",
        "H43",
        "H17",
        "H46",
        "H48"
      ]
    },
    {
      "id": "H-IDU-T12-11",
      "sourceTag": "IDU-T12",
      "level": 12,
      "capacityKW": 14,
      "type": "ducted",
      "xz": [
        21.6,
        20.4
      ],
      "room": "Hội nghị",
      "yawDegrees": 0,
      "terminals": [
        1200,
        1200
      ],
      "system": "T12",
      "refs": [
        "H25",
        "H43",
        "H17",
        "H46",
        "H48"
      ]
    }
  ],
  "outdoorGroups": [
    {
      "key": "T1+2",
      "sourceTag": "ODU-T1+2",
      "capacityKW": 165,
      "xz": [
        8.65,
        18.4
      ],
      "size": [
        5.3,
        1.9,
        0.95
      ],
      "kind": "vrf",
      "refs": [
        "H6",
        "H9",
        "H34",
        "H44",
        "H48"
      ],
      "serviceSide": -1,
      "layoutSource": "H44",
      "sizeStatus": "Hình bao tổ hợp từ vùng scan; chưa phải kích thước module hãng"
    },
    {
      "key": "T3+4",
      "sourceTag": "ODU-T3+4",
      "capacityKW": 158,
      "xz": [
        8.35,
        20.0
      ],
      "size": [
        4.75,
        1.9,
        1.0
      ],
      "kind": "vrf",
      "refs": [
        "H6",
        "H9",
        "H34",
        "H44",
        "H48"
      ],
      "serviceSide": -1,
      "layoutSource": "H44",
      "sizeStatus": "Hình bao tổ hợp từ vùng scan; chưa phải kích thước module hãng"
    },
    {
      "key": "T5+6",
      "sourceTag": "ODU-T5+6",
      "capacityKW": 138,
      "xz": [
        4.5,
        18.4
      ],
      "size": [
        2.5,
        1.9,
        0.95
      ],
      "kind": "vrf",
      "refs": [
        "H6",
        "H9",
        "H34",
        "H44",
        "H48"
      ],
      "serviceSide": -1,
      "layoutSource": "H44",
      "sizeStatus": "Hình bao tổ hợp từ vùng scan; chưa phải kích thước module hãng"
    },
    {
      "key": "T7+8",
      "sourceTag": "ODU-T7+8",
      "capacityKW": 151,
      "xz": [
        0.8,
        19.9
      ],
      "size": [
        1.15,
        1.9,
        4.1
      ],
      "kind": "vrf",
      "refs": [
        "H6",
        "H9",
        "H34",
        "H44",
        "H48"
      ],
      "serviceSide": 1,
      "layoutSource": "H44",
      "sizeStatus": "Hình bao tổ hợp từ vùng scan; chưa phải kích thước module hãng"
    },
    {
      "key": "T9+10",
      "sourceTag": "ODU-T9+10",
      "capacityKW": 141,
      "xz": [
        3.05,
        20.55
      ],
      "size": [
        2.2,
        1.9,
        2.85
      ],
      "kind": "vrf",
      "refs": [
        "H6",
        "H9",
        "H34",
        "H44",
        "H48"
      ],
      "serviceSide": -1,
      "layoutSource": "H44",
      "sizeStatus": "Hình bao tổ hợp từ vùng scan; chưa phải kích thước module hãng"
    },
    {
      "key": "T11",
      "sourceTag": "ODU-T11",
      "capacityKW": 68,
      "xz": [
        12.05,
        20.0
      ],
      "size": [
        2.15,
        1.9,
        1.0
      ],
      "kind": "vrf",
      "refs": [
        "H6",
        "H9",
        "H34",
        "H44",
        "H48"
      ],
      "serviceSide": 1,
      "layoutSource": "H44",
      "sizeStatus": "Hình bao tổ hợp từ vùng scan; chưa phải kích thước module hãng"
    },
    {
      "key": "T12",
      "sourceTag": "ODU-T12",
      "capacityKW": 138,
      "xz": [
        6.4,
        21.55
      ],
      "size": [
        3.7,
        1.9,
        1.0
      ],
      "kind": "vrf",
      "refs": [
        "H6",
        "H9",
        "H34",
        "H44",
        "H48"
      ],
      "serviceSide": -1,
      "layoutSource": "H44",
      "sizeStatus": "Hình bao tổ hợp từ vùng scan; chưa phải kích thước module hãng"
    },
    {
      "key": "T8",
      "sourceTag": "ODU-T8",
      "capacityKW": 11.2,
      "xz": [
        12.8,
        21.8
      ],
      "size": [
        0.85,
        0.95,
        0.36
      ],
      "kind": "split",
      "refs": [
        "H6",
        "H9",
        "H34",
        "H44",
        "H48"
      ],
      "serviceSide": -1,
      "layoutSource": "H44",
      "sizeStatus": "Hình bao tổ hợp từ vùng scan; chưa phải kích thước module hãng"
    },
    {
      "key": "T2",
      "sourceTag": "ODU-T2",
      "capacityKW": 14,
      "xz": [
        12.8,
        22.8
      ],
      "size": [
        0.9,
        1.1,
        0.36
      ],
      "kind": "split",
      "refs": [
        "H6",
        "H9",
        "H34",
        "H44",
        "H48"
      ],
      "serviceSide": -1,
      "layoutSource": "H39",
      "sizeStatus": "Hình bao tổ hợp từ vùng scan; chưa phải kích thước module hãng"
    }
  ],
  "roofCoordination": {
    "version": "V16",
    "sourceRefs": [
      "W16",
      "H44",
      "H47"
    ],
    "waterTankCentresUnchanged": [
      [
        5.3,
        14.7
      ],
      [
        5.3,
        16.7
      ]
    ],
    "correctedGroup": "T5+6",
    "originalCentre": [
      4.8,
      16.5
    ],
    "newCentre": [
      4.5,
      18.4
    ],
    "notice": "Sửa định vị mô hình theo vùng nguồn. Khoảng bảo trì / gió nóng cần model thiết bị và bản vẽ phối hợp."
  },
  "freshFans": [
    {
      "level": 1,
      "flowM3H": 850,
      "pressurePa": 200,
      "voltage": "220 V/1P/50 Hz",
      "sourceTag": "FAF-1F-01",
      "louver": [
        0.7,
        0.25
      ]
    },
    {
      "level": 2,
      "flowM3H": 1800,
      "pressurePa": 200,
      "voltage": "220 V/1P/50 Hz",
      "sourceTag": "FAF-2F-01",
      "louver": [
        1.3,
        0.4
      ]
    },
    {
      "level": 3,
      "flowM3H": 1900,
      "pressurePa": 200,
      "voltage": "220 V/1P/50 Hz",
      "sourceTag": "FAF-3F-01",
      "louver": [
        1.3,
        0.4
      ]
    },
    {
      "level": 4,
      "flowM3H": 1100,
      "pressurePa": 200,
      "voltage": "220 V/1P/50 Hz",
      "sourceTag": "FAF-4,5F-01",
      "louver": [
        0.9,
        0.25
      ]
    },
    {
      "level": 5,
      "flowM3H": 1100,
      "pressurePa": 200,
      "voltage": "220 V/1P/50 Hz",
      "sourceTag": "FAF-4,5F-01",
      "louver": [
        0.9,
        0.25
      ]
    },
    {
      "level": 6,
      "flowM3H": 1100,
      "pressurePa": 200,
      "voltage": "220 V/1P/50 Hz",
      "sourceTag": "FAF-6F-01",
      "louver": [
        0.9,
        0.25
      ]
    },
    {
      "level": 7,
      "flowM3H": 1250,
      "pressurePa": 200,
      "voltage": "220 V/1P/50 Hz",
      "sourceTag": "FAF-7F-01",
      "louver": [
        1,
        0.25
      ]
    },
    {
      "level": 8,
      "flowM3H": 950,
      "pressurePa": 200,
      "voltage": "220 V/1P/50 Hz",
      "sourceTag": "FAF-8F-01",
      "louver": [
        0.8,
        0.25
      ]
    },
    {
      "level": 9,
      "flowM3H": 1250,
      "pressurePa": 200,
      "voltage": "220 V/1P/50 Hz",
      "sourceTag": "FAF-9F-01",
      "louver": [
        1,
        0.25
      ]
    },
    {
      "level": 10,
      "flowM3H": 800,
      "pressurePa": 200,
      "voltage": "220 V/1P/50 Hz",
      "sourceTag": "FAF-10F-01",
      "louver": [
        0.7,
        0.25
      ]
    },
    {
      "level": 11,
      "flowM3H": 800,
      "pressurePa": 200,
      "voltage": "220 V/1P/50 Hz",
      "sourceTag": "FAF-11F-01",
      "louver": [
        0.7,
        0.25
      ]
    },
    {
      "level": 12,
      "flowM3H": 2500,
      "pressurePa": 200,
      "voltage": "220 V/1P/50 Hz",
      "sourceTag": "FAF-12F-01",
      "louver": [
        1.2,
        0.4
      ]
    }
  ],
  "condensateStacks": [
    {
      "key": "A1",
      "caption": "A/1-2",
      "xz": [
        0.65,
        -1.32
      ],
      "bottomLevel": 2,
      "bottomOffset": -0.25,
      "diameterOuter": 0.042
    },
    {
      "key": "A5",
      "caption": "A/4-5",
      "xz": [
        23.0,
        -1.32
      ],
      "bottomLevel": 2,
      "bottomOffset": -0.25,
      "diameterOuter": 0.042
    },
    {
      "key": "B4",
      "caption": "B/4-5",
      "xz": [
        13.75,
        11.15
      ],
      "bottomLevel": 1,
      "bottomOffset": -0.25,
      "diameterOuter": 0.042
    }
  ],
  "sourceQuantities": {
    "indoorTotal": 96,
    "indoorByType": {
      "ducted": 73,
      "wall": 20,
      "cassette": 3
    },
    "indoorByFloor": [
      6,
      8,
      6,
      9,
      9,
      5,
      8,
      8,
      8,
      8,
      10,
      11
    ],
    "outdoorGroups": 9,
    "unlocatedFans": {
      "sourceTag": "FAF-1F-12F",
      "flowM3H": 550,
      "voltage": "220 V/1P/50 Hz",
      "quantity": 35,
      "status": "Chưa phân bổ đủ vị trí / chưa xác nhận vai trò",
      "refs": [
        "H48"
      ]
    },
    "gasPipeLengths": [
      {
        "diameterMM": 6.4,
        "thicknessMM": 0.81,
        "lengthM": 125.6
      },
      {
        "diameterMM": 9.5,
        "thicknessMM": 0.81,
        "lengthM": 669.2
      },
      {
        "diameterMM": 12.7,
        "thicknessMM": 0.81,
        "lengthM": 218.3
      },
      {
        "diameterMM": 15.9,
        "thicknessMM": 1.02,
        "lengthM": 563.6
      },
      {
        "diameterMM": 19.1,
        "thicknessMM": 1.07,
        "lengthM": 442.5
      },
      {
        "diameterMM": 22.2,
        "thicknessMM": 1.14,
        "lengthM": 208.9
      },
      {
        "diameterMM": 28.6,
        "thicknessMM": 1.27,
        "lengthM": 222.5
      },
      {
        "diameterMM": 34.9,
        "thicknessMM": 1.4,
        "lengthM": 181.6
      },
      {
        "diameterMM": 41.3,
        "thicknessMM": 1.41,
        "lengthM": 259.9
      }
    ],
    "condensateLengths": [
      {
        "outsideDiameterMM": 27,
        "sourceValue": 202,
        "sourceUnit": "mm",
        "normalizedLengthM": null
      },
      {
        "outsideDiameterMM": 34,
        "sourceValue": 725,
        "sourceUnit": "mm",
        "normalizedLengthM": null
      },
      {
        "outsideDiameterMM": 42,
        "sourceValue": 198,
        "sourceUnit": "mm",
        "normalizedLengthM": null
      }
    ],
    "branchKitsByFloor": [
      5,
      7,
      5,
      9,
      8,
      5,
      7,
      7,
      7,
      8,
      9,
      11,
      7
    ],
    "plenumByCapacity": {
      "16": 14,
      "14": 9,
      "11.2": 24,
      "9": 13,
      "7.1": 8,
      "5.6": 3,
      "4.5": 1,
      "3.6": 1
    },
    "flexLengthsM": {
      "bare": {
        "100": 15.27,
        "150": 20.21,
        "200": 60.92,
        "250": 5.03
      },
      "insulated": {
        "200": 2.68,
        "250": 356.83,
        "300": 112.86,
        "350": 121.83
      }
    },
    "sourceRef": "H48"
  },
  "issues": [
    {
      "id": "H-RFI-01",
      "title": "ODU-T9+10: 141 / 145,6 kW",
      "text": "Gas, mặt bằng mái và thống kê ghi 141 kW; bảng điện tum H-0007 ghi phụ tải lạnh 145,6 kW, công suất điện 45,89 kW. Mô hình giữ 141 kW và cả giá trị bảng điện để đối chiếu.",
      "refs": [
        "H6",
        "H12",
        "H44",
        "H48"
      ]
    },
    {
      "id": "H-RFI-02",
      "title": "Mã EAF-B1-01 bị lặp",
      "text": "Cùng mã cho quạt 550 và 25.000 m³/h. Mô hình tách mã nội bộ theo vị trí, giữ nguyên nhãn nguồn.",
      "refs": [
        "H19",
        "H48"
      ]
    },
    {
      "id": "H-RFI-03",
      "title": "35 quạt 550 m³/h chưa định vị đủ",
      "text": "H-2003 ghi FAF-1F-12F, số lượng 35. Chưa tự phân bổ hoặc đổi thành EAF. Xem dòng chưa dựng trong bảng số lượng.",
      "refs": [
        "H48"
      ]
    },
    {
      "id": "H-RFI-04",
      "title": "T2: công suất / mạch P10",
      "text": "Hai máy 11,2 kW đào tạo khác dòng 14 kW trong bảng tủ; P10 có chỗ ghi dự phòng. Không tự sửa số liệu bảng điện.",
      "refs": [
        "H10",
        "H21",
        "H29",
        "H39",
        "H48"
      ]
    },
    {
      "id": "H-RFI-05",
      "title": "T5: tên quạt trong bảng điện",
      "text": "Bảng tủ tầng 5 còn ghi FAF-4F-01; mặt bằng dùng chung T4–5 và thống kê xác nhận hai quạt.",
      "refs": [
        "H12",
        "H22",
        "H48"
      ]
    },
    {
      "id": "H-RFI-06",
      "title": "Nhánh nước ngưng ghi i=0,0%",
      "text": "H-1004B tại phòng nghỉ phía trục 1 có nhãn 0,0%, khác ghi chú ≥1%. Tuyến biểu diễn dùng độ dốc 1% để xem, đánh dấu cần chốt, không thay nhãn nguồn.",
      "refs": [
        "H16",
        "H40"
      ]
    },
    {
      "id": "H-RFI-07",
      "title": "Chiều dài ngưng: tiêu đề ghi mm",
      "text": "H-2003 ghi D ngoài 27/34/42, giá trị 202/725/198 nhưng tiêu đề chiều dài (mm). Chưa tự đổi thành m hoặc DN.",
      "refs": [
        "H48"
      ]
    },
    {
      "id": "H-RFI-08",
      "title": "PN10 và CLASS 1",
      "text": "Bảng khối lượng ghi uPVC PN10, chi tiết ghi CLASS 1. Cần xác nhận vật tư thực.",
      "refs": [
        "H47",
        "H48"
      ]
    },
    {
      "id": "H-RFI-09",
      "title": "Điểm đấu nước ngưng khác phạm vi chi tiết",
      "text": "H-1018/H-1002B chỉ điểm về thoát mưa; H-2002 có chi tiết điển hình vào WC. Ba điểm cuối chỉ đặt đầu chờ tại vùng nguồn, chưa nối tùy ý vào trục V14 khi chưa chốt đầu nối.",
      "refs": [
        "H8",
        "H36",
        "H38",
        "H47"
      ]
    },
    {
      "id": "H-RFI-10",
      "title": "Mốc mái +44,850 / +44,900",
      "text": "Mặt bằng ghi +44,850, mặt cắt ghi đỉnh mái tum +44,900. Mô hình dùng mặt đặt máy +44,850 và lưu riêng mốc đỉnh.",
      "refs": [
        "H35",
        "H37",
        "H44"
      ]
    },
    {
      "id": "H-RFI-11",
      "title": "Số lõi điều khiển 0,75 mm²",
      "text": "Mặt bằng có 2C×0,75; bảng thống kê ghi 3C×0,75. Không thay nhánh nguồn 2C×2,5+E2,5 bằng dây điều khiển.",
      "refs": [
        "H29",
        "H30",
        "H48"
      ]
    },
    {
      "id": "H-RFI-12",
      "title": "Bảo ôn và máng ngoài trời",
      "text": "Chi tiết ống gió ghi 15/12 mm; hình dàn giấu trần có lớp bảo ôn/tiêu âm 50 mm. Máng gas ngoài trời t=2 mm khác máng ELV t=1,2 mm. Chưa đồng nhất vật tư.",
      "refs": [
        "H46",
        "H47",
        "H48"
      ]
    },
    {
      "id": "H-RFI-13",
      "title": "BOD / nozzle / lỗ xuyên cần phối hợp",
      "text": "XY theo scan; cốt tim/đáy biểu diễn theo không gian trần, không là BOD đã được ghi đủ trên nguồn. Model hãng, bán kính phụ kiện, khoảng bảo trì và lỗ xuyên chưa chốt; quét chỉ bao hình.",
      "refs": [
        "H16",
        "H17",
        "H35",
        "H36",
        "H46",
        "H47"
      ]
    },
    {
      "id": "H-RFI-14",
      "title": "BMS chưa có bảng điểm HVAC chi tiết",
      "text": "Giữ PC/hub/LAN và bus theo sơ đồ VRF. Chưa tạo địa chỉ BACnet, điểm điều khiển hoặc logic vận hành trực tiếp.",
      "refs": [
        "H7",
        "H9"
      ]
    }
  ]
};
