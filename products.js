/**
 * baaglebaagle — Product Catalog Data (20 Objects)
 * Pure exhibition / showcase catalog (no pricing or e-commerce fields).
 */

// 첫 화면 오른쪽 사진 (A4 사진 파일 이름을 왼쪽부터 순서대로 적어 주세요)
window.HERO_SLIDES = [
  'hero-01.jpeg',
  'hero-02.jpeg',
  'hero-03.jpeg',
  'hero-04.jpeg',
  'hero-05.jpeg',
  'hero-06.jpeg',
  'hero-07.jpeg',
  'hero-08.jpeg',
  'hero-09.jpeg',
  'hero-10.jpeg',
  'hero-11.jpeg',
  'hero-12.jpeg',
  'hero-13.jpeg'
];

// 첫 화면에 보여줄 제품 번호 (원하는 번호로 바꿔 주세요)
window.FEATURED = ["02","04","01","06","07","03","05","20"];

// 첫 화면 BEST 6개 · NEW 6개 (번호만 바꾸면 됩니다)
window.BEST = ["02","04","01","14","16","08"];
window.NEW = ["06","07","03","05","20","19"];

window.PRODUCTS = [
  {
    "id": "long-tail-ribbon",
    "number": "01",
    "name": "",
    "enName": "",
    "tagline": "",
    "image": "product-01.jpeg",
    "images": [
      "product-01.jpeg"
    ],
    "finishCols": 4,
    "finishes": [
      {
        "name": "아이보리",
        "hex": "#F1E8D4"
      },
      {
        "name": "샌드 베이지",
        "hex": "#D9C5A8"
      },
      {
        "name": "로열 블루",
        "hex": "#1F46C8"
      },
      {
        "name": "카키 브라운",
        "hex": "#9B8366"
      },
      {
        "name": "더스티 핑크",
        "hex": "#D1ACAD"
      }
    ],
    "specs": [
      {
        "label": "원산지",
        "value": "한국"
      },
      {
        "label": "제품 크기",
        "value": "20cm × 27cm"
      },
      {
        "label": "악세사리 사이즈",
        "value": "스프링 클립 100mm"
      },
      {
        "label": "원단 소재",
        "value": "폴리 100%"
      }
    ],
    "care": "바글바글 제품은 원단부터 부자재까지 모두 한국산을 사용해 생산합니다."
  },
  {
    "id": "chiffon-curl-ribbon",
    "number": "02",
    "name": "",
    "enName": "",
    "tagline": "",
    "image": "product-02.jpeg",
    "images": [
      "product-02.jpeg"
    ],
    "finishCols": 2,
    "finishes": [
      {
        "name": "라이트 블루",
        "hex": "#9CC4EA"
      },
      {
        "name": "코랄 핑크",
        "hex": "#E3857F"
      },
      {
        "name": "베이지",
        "hex": "#C9B49E"
      },
      {
        "name": "크림 옐로우",
        "hex": "#F6DFA8"
      },
      {
        "name": "블랙",
        "hex": "#1A1A1A"
      }
    ],
    "specs": [
      {
        "label": "원산지",
        "value": "한국"
      },
      {
        "label": "제품 크기",
        "value": "20cm × 30cm"
      },
      {
        "label": "악세사리 사이즈",
        "value": "확인 중"
      },
      {
        "label": "원단 소재",
        "value": "폴리 100%"
      }
    ],
    "care": "바글바글 제품은 원단부터 부자재까지 모두 한국산을 사용해 생산합니다."
  },
  {
    "id": "satin-layer-ribbon",
    "number": "03",
    "name": "",
    "enName": "",
    "tagline": "",
    "image": "product-03.jpeg",
    "images": [
      "product-03.jpeg"
    ],
    "finishCols": 3,
    "finishes": [
      {
        "name": "웜 그레이지",
        "hex": "#D8D0C6"
      },
      {
        "name": "머스터드",
        "hex": "#D9A62A"
      },
      {
        "name": "버건디",
        "hex": "#6E1F2B"
      },
      {
        "name": "라이트 핑크",
        "hex": "#EBC9CC"
      },
      {
        "name": "블루 그레이",
        "hex": "#A6A8B5"
      }
    ],
    "specs": [
      {
        "label": "원산지",
        "value": "한국"
      },
      {
        "label": "제품 크기",
        "value": "20cm × 30cm"
      },
      {
        "label": "악세사리 사이즈",
        "value": "확인 중"
      },
      {
        "label": "원단 소재",
        "value": "폴리 100%"
      }
    ],
    "care": "바글바글 제품은 원단부터 부자재까지 모두 한국산을 사용해 생산합니다."
  },
  {
    "id": "satin-curl-ribbon",
    "number": "04",
    "name": "",
    "enName": "",
    "tagline": "",
    "image": "product-04.jpeg",
    "images": [
      "product-04.jpeg"
    ],
    "finishCols": 3,
    "finishes": [
      {
        "name": "핑크",
        "hex": "#EBC6C6"
      },
      {
        "name": "누드 베이지",
        "hex": "#D7B2A0"
      },
      {
        "name": "라일락 그레이",
        "hex": "#A9A0B4"
      },
      {
        "name": "딥 그린",
        "hex": "#1F5A48"
      },
      {
        "name": "와인",
        "hex": "#7A1D2B"
      }
    ],
    "specs": [
      {
        "label": "원산지",
        "value": "한국"
      },
      {
        "label": "제품 크기",
        "value": "20cm × 30cm"
      },
      {
        "label": "악세사리 사이즈",
        "value": "확인 중"
      },
      {
        "label": "원단 소재",
        "value": "폴리 100%"
      }
    ],
    "care": "바글바글 제품은 원단부터 부자재까지 모두 한국산을 사용해 생산합니다."
  },
  {
    "id": "chiffon-tail-ribbon",
    "number": "05",
    "name": "",
    "enName": "",
    "tagline": "",
    "image": "product-05.jpeg",
    "images": [
      "product-05.jpeg"
    ],
    "finishCols": 3,
    "finishes": [
      {
        "name": "모카 베이지",
        "hex": "#C8A68B"
      },
      {
        "name": "화이트",
        "hex": "#F4F2EE"
      },
      {
        "name": "라벤더",
        "hex": "#A98BD8"
      },
      {
        "name": "더스티 로즈",
        "hex": "#C48A98"
      },
      {
        "name": "옐로우 오렌지",
        "hex": "#F0AE3A"
      }
    ],
    "specs": [
      {
        "label": "원산지",
        "value": "한국"
      },
      {
        "label": "제품 크기",
        "value": "20cm × 30cm"
      },
      {
        "label": "악세사리 사이즈",
        "value": "확인 중"
      },
      {
        "label": "원단 소재",
        "value": "폴리 100%"
      }
    ],
    "care": "바글바글 제품은 원단부터 부자재까지 모두 한국산을 사용해 생산합니다."
  },
  {
    "id": "dot-tail-ribbon",
    "number": "06",
    "name": "",
    "enName": "",
    "tagline": "",
    "image": "product-06.jpeg",
    "images": [
      "product-06.jpeg"
    ],
    "finishes": [],
    "specs": [
      {
        "label": "원산지",
        "value": "한국"
      },
      {
        "label": "제품 크기",
        "value": "20cm × 30cm"
      },
      {
        "label": "악세사리 사이즈",
        "value": "확인 중"
      },
      {
        "label": "원단 소재",
        "value": "폴리 100%"
      }
    ],
    "care": "바글바글 제품은 원단부터 부자재까지 모두 한국산을 사용해 생산합니다."
  },
  {
    "id": "leopard-organza-ribbon",
    "number": "07",
    "name": "",
    "enName": "",
    "tagline": "",
    "image": "product-07.jpeg",
    "images": [
      "product-07.jpeg"
    ],
    "finishes": [],
    "specs": [
      {
        "label": "원산지",
        "value": "한국"
      },
      {
        "label": "제품 크기",
        "value": "20cm × 30cm"
      },
      {
        "label": "악세사리 사이즈",
        "value": "확인 중"
      },
      {
        "label": "원단 소재",
        "value": "폴리 100%"
      }
    ],
    "care": "바글바글 제품은 원단부터 부자재까지 모두 한국산을 사용해 생산합니다."
  },
  {
    "id": "organza-volume-ribbon",
    "number": "08",
    "name": "",
    "enName": "",
    "tagline": "",
    "image": "product-08.jpeg",
    "images": [
      "product-08.jpeg"
    ],
    "finishCols": 2,
    "finishes": [
      {
        "name": "블랙 · 바렛핀",
        "hex": "#1C1C1E"
      },
      {
        "name": "아이보리 · 바렛핀",
        "hex": "#E6DCCB"
      },
      {
        "name": "블랙 · 집게핀",
        "hex": "#232325"
      },
      {
        "name": "아이보리 · 집게핀",
        "hex": "#EDE4D4"
      }
    ],
    "specs": [
      {
        "label": "원산지",
        "value": "한국"
      },
      {
        "label": "제품 크기",
        "value": "확인 중"
      },
      {
        "label": "악세사리 사이즈",
        "value": "확인 중"
      },
      {
        "label": "원단 소재",
        "value": "확인 중"
      }
    ],
    "care": "바글바글 제품은 원단부터 부자재까지 모두 한국산을 사용해 생산합니다."
  },
  {
    "id": "pearl-ribbon",
    "number": "09",
    "name": "",
    "enName": "",
    "tagline": "",
    "image": "product-09.jpeg",
    "images": [
      "product-09.jpeg"
    ],
    "finishCols": 4,
    "finishes": [
      {
        "name": "아이보리",
        "hex": "#F3EBDC"
      },
      {
        "name": "레드",
        "hex": "#A8142A"
      },
      {
        "name": "더스티 핑크",
        "hex": "#D99FA6"
      },
      {
        "name": "카멜 베이지",
        "hex": "#B9917C"
      },
      {
        "name": "라이트 블루",
        "hex": "#AFCBEF"
      }
    ],
    "specs": [
      {
        "label": "원산지",
        "value": "한국"
      },
      {
        "label": "제품 크기",
        "value": "확인 중"
      },
      {
        "label": "악세사리 사이즈",
        "value": "확인 중"
      },
      {
        "label": "원단 소재",
        "value": "확인 중"
      }
    ],
    "care": "바글바글 제품은 원단부터 부자재까지 모두 한국산을 사용해 생산합니다."
  },
  {
    "id": "rose-claw-pin",
    "number": "10",
    "name": "",
    "enName": "",
    "tagline": "",
    "image": "product-10.jpeg",
    "images": [
      "product-10.jpeg"
    ],
    "finishCols": 6,
    "finishes": [
      {
        "name": "올리브",
        "hex": "#6E7A4A"
      },
      {
        "name": "블루그린",
        "hex": "#1F6F7C"
      },
      {
        "name": "그린",
        "hex": "#1E3436"
      },
      {
        "name": "라이트 퍼플",
        "hex": "#B9A0DA"
      },
      {
        "name": "라이트 블루",
        "hex": "#8DBCC0"
      }
    ],
    "specs": [
      {
        "label": "원산지",
        "value": "한국"
      },
      {
        "label": "제품 크기",
        "value": "확인 중"
      },
      {
        "label": "악세사리 사이즈",
        "value": "확인 중"
      },
      {
        "label": "원단 소재",
        "value": "확인 중"
      }
    ],
    "care": "바글바글 제품은 원단부터 부자재까지 모두 한국산을 사용해 생산합니다."
  },
  {
    "id": "double-flower-claw",
    "number": "11",
    "name": "",
    "enName": "",
    "tagline": "",
    "image": "product-11.jpeg",
    "images": [
      "product-11.jpeg"
    ],
    "finishCols": 3,
    "finishes": [
      {
        "name": "베이지",
        "hex": "#EFD2A8"
      },
      {
        "name": "더스티 로즈",
        "hex": "#BF6F7D"
      },
      {
        "name": "라이트 핑크",
        "hex": "#E9C2C8"
      },
      {
        "name": "모카 브라운",
        "hex": "#8E6B6E"
      },
      {
        "name": "블랙",
        "hex": "#1C1C1E"
      }
    ],
    "specs": [
      {
        "label": "원산지",
        "value": "한국"
      },
      {
        "label": "제품 크기",
        "value": "확인 중"
      },
      {
        "label": "악세사리 사이즈",
        "value": "확인 중"
      },
      {
        "label": "원단 소재",
        "value": "확인 중"
      }
    ],
    "care": "바글바글 제품은 원단부터 부자재까지 모두 한국산을 사용해 생산합니다."
  },
  {
    "id": "scarf-pearl-ribbon",
    "number": "12",
    "name": "",
    "enName": "",
    "tagline": "",
    "image": "product-12.jpeg",
    "images": [
      "product-12.jpeg"
    ],
    "finishes": [],
    "specs": [
      {
        "label": "원산지",
        "value": "한국"
      },
      {
        "label": "제품 크기",
        "value": "확인 중"
      },
      {
        "label": "악세사리 사이즈",
        "value": "확인 중"
      },
      {
        "label": "원단 소재",
        "value": "확인 중"
      }
    ],
    "care": "바글바글 제품은 원단부터 부자재까지 모두 한국산을 사용해 생산합니다."
  },
  {
    "id": "floral-tail-ribbon",
    "number": "13",
    "name": "",
    "enName": "",
    "tagline": "",
    "image": "product-13.jpeg",
    "images": [
      "product-13.jpeg"
    ],
    "finishes": [],
    "specs": [
      {
        "label": "원산지",
        "value": "한국"
      },
      {
        "label": "제품 크기",
        "value": "확인 중"
      },
      {
        "label": "악세사리 사이즈",
        "value": "확인 중"
      },
      {
        "label": "원단 소재",
        "value": "확인 중"
      }
    ],
    "care": "바글바글 제품은 원단부터 부자재까지 모두 한국산을 사용해 생산합니다."
  },
  {
    "id": "sheer-long-ribbon",
    "number": "14",
    "name": "",
    "enName": "",
    "tagline": "",
    "image": "product-14.jpeg",
    "images": [
      "product-14.jpeg"
    ],
    "finishes": [],
    "specs": [
      {
        "label": "원산지",
        "value": "한국"
      },
      {
        "label": "제품 크기",
        "value": "확인 중"
      },
      {
        "label": "악세사리 사이즈",
        "value": "확인 중"
      },
      {
        "label": "원단 소재",
        "value": "확인 중"
      }
    ],
    "care": "바글바글 제품은 원단부터 부자재까지 모두 한국산을 사용해 생산합니다."
  },
  {
    "id": "pleats-flower",
    "number": "15",
    "name": "",
    "enName": "",
    "tagline": "",
    "image": "product-15.jpeg",
    "images": [
      "product-15.jpeg"
    ],
    "finishes": [],
    "specs": [
      {
        "label": "원산지",
        "value": "한국"
      },
      {
        "label": "제품 크기",
        "value": "확인 중"
      },
      {
        "label": "악세사리 사이즈",
        "value": "확인 중"
      },
      {
        "label": "원단 소재",
        "value": "확인 중"
      }
    ],
    "care": "바글바글 제품은 원단부터 부자재까지 모두 한국산을 사용해 생산합니다."
  },
  {
    "id": "volume-fold-ribbon",
    "number": "16",
    "name": "",
    "enName": "",
    "tagline": "",
    "image": "product-16.jpeg",
    "images": [
      "product-16.jpeg"
    ],
    "finishes": [],
    "specs": [
      {
        "label": "원산지",
        "value": "한국"
      },
      {
        "label": "제품 크기",
        "value": "확인 중"
      },
      {
        "label": "악세사리 사이즈",
        "value": "확인 중"
      },
      {
        "label": "원단 소재",
        "value": "확인 중"
      }
    ],
    "care": "바글바글 제품은 원단부터 부자재까지 모두 한국산을 사용해 생산합니다."
  },
  {
    "id": "mesh-volume-ribbon",
    "number": "17",
    "name": "",
    "enName": "",
    "tagline": "",
    "image": "product-17.jpeg",
    "images": [
      "product-17.jpeg"
    ],
    "finishes": [],
    "specs": [
      {
        "label": "원산지",
        "value": "한국"
      },
      {
        "label": "제품 크기",
        "value": "확인 중"
      },
      {
        "label": "악세사리 사이즈",
        "value": "확인 중"
      },
      {
        "label": "원단 소재",
        "value": "확인 중"
      }
    ],
    "care": "바글바글 제품은 원단부터 부자재까지 모두 한국산을 사용해 생산합니다."
  },
  {
    "id": "paisley-ribbon",
    "number": "18",
    "name": "",
    "enName": "",
    "tagline": "",
    "image": "product-18.jpeg",
    "images": [
      "product-18.jpeg"
    ],
    "finishes": [],
    "specs": [
      {
        "label": "원산지",
        "value": "한국"
      },
      {
        "label": "제품 크기",
        "value": "확인 중"
      },
      {
        "label": "악세사리 사이즈",
        "value": "확인 중"
      },
      {
        "label": "원단 소재",
        "value": "확인 중"
      }
    ],
    "care": "바글바글 제품은 원단부터 부자재까지 모두 한국산을 사용해 생산합니다."
  },
  {
    "id": "scarf-layer-ribbon",
    "number": "19",
    "name": "",
    "enName": "",
    "tagline": "",
    "image": "product-19.jpeg",
    "images": [
      "product-19.jpeg"
    ],
    "finishes": [],
    "specs": [
      {
        "label": "원산지",
        "value": "한국"
      },
      {
        "label": "제품 크기",
        "value": "확인 중"
      },
      {
        "label": "악세사리 사이즈",
        "value": "확인 중"
      },
      {
        "label": "원단 소재",
        "value": "확인 중"
      }
    ],
    "care": "바글바글 제품은 원단부터 부자재까지 모두 한국산을 사용해 생산합니다."
  },
  {
    "id": "floral-chiffon-ribbon",
    "number": "20",
    "name": "",
    "enName": "",
    "tagline": "",
    "image": "product-20.jpeg",
    "images": [
      "product-20.jpeg"
    ],
    "finishes": [],
    "specs": [
      {
        "label": "원산지",
        "value": "한국"
      },
      {
        "label": "제품 크기",
        "value": "확인 중"
      },
      {
        "label": "악세사리 사이즈",
        "value": "확인 중"
      },
      {
        "label": "원단 소재",
        "value": "확인 중"
      }
    ],
    "care": "바글바글 제품은 원단부터 부자재까지 모두 한국산을 사용해 생산합니다."
  }
];
