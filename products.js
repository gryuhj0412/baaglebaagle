/**
 * baaglebaagle — Product Catalog Data (22 Objects)
 * Pure exhibition / showcase catalog (no pricing or e-commerce fields).
 */

window.CATALOG_CATEGORIES = [
  { id: 'all', label: '전체', en: 'All Objects' },
  { id: 'lighting', label: '자동핀', en: 'Auto Hair Pin' },
  { id: 'audio-tech', label: '바나나핀', en: 'Banana Hair Pin' },
  { id: 'desk', label: '집게핀', en: 'Claw Clip' },
  { id: 'living', label: '리본테이프', en: 'Ribbon Tape' },
  { id: 'hair', label: '헤어', en: 'Hair Accessories' }
];

window.PRODUCTS = [
  {
    id: 'lumen-table-lamp',
    number: '01',
    name: '루멘 테이블 램프',
    enName: 'Lumen Cordless Table Lamp',
    category: 'lighting',
    categoryLabel: '자동핀',
    tagline: '아노다이징 알루미늄 바디와 부드러운 반구형 쉐이드의 무선 조명',
    image: 'product-01.jpeg',
    images: ['product-01.jpeg'],
    finishes: [
      { name: '실버 알루미늄', hex: '#D4D3CE' },
      { name: '차콜 블랙', hex: '#2B2B29' },
      { name: '웜 샴페인', hex: '#C7B8A1' }
    ],
    description:
      '루멘 테이블 램프는 선이 없는 자유로운 배치와 균형 잡힌 비례감에 집중해 설계된 포터블 조명입니다. 정밀 가공된 알루미늄 기둥 위로 얹어진 반구형 디퓨저는 직사광선을 가리고 테이블 표면에 고요하고 온화한 빛의 원형을 그려냅니다.',
    designNote:
      '상단 터치 센서를 통해 3단계 밝기 조절이 가능하며, 눈의 피로를 줄이는 2700K의 따뜻한 색온도를 유지하도록 조율했습니다.',
    features: [
      '3단계 터치 디밍 (15% / 50% / 100%) 지원',
      'USB-C 고속 충전 및 완충 시 최대 36시간 연속 점등',
      '알루미늄 아노다이징 표면 마감으로 지문 및 스크래치 방지',
      '하단 고밀도 실리콘 패드로 안정적인 거치'
    ],
    specs: [
      { label: '원산지', value: '한국' },
      { label: '크기', value: 'Ø 140 × H 255 mm' },
      { label: '무게', value: '680 g' },
      { label: '소재', value: '아노다이징 알루미늄, 폴리카보네이트 디퓨저' },
    ],
    care: '바글바글이 한국에서 하나하나 정성껏 만들고 꼼꼼하게 검수한 제품입니다.'
  },
  {
    id: 'arc-desk-light',
    number: '02',
    name: '아크 데스크 태스크 라이트',
    enName: 'Arc Architectural Desk Light',
    category: 'lighting',
    categoryLabel: '자동핀',
    tagline: '초슬림 브러시드 스틸 바가 선명한 집중광을 비추는 건축적 데스크 램프',
    image: 'product-02.jpeg',
    images: ['product-02.jpeg'],
    finishes: [
      { name: '브러시드 스틸', hex: '#B9B9B4' },
      { name: '매트 흑연', hex: '#383836' }
    ],
    description:
      '수직 기둥과 수평 라이트 바의 최소한의 교차만으로 완성된 건축적인 태스크 램프입니다. 작업 공간에서 시야를 가리지 않는 얇은 실루엣을 유지하면서도 책상 전면에 고른 조도를 제공합니다.',
    designNote:
      '연색성 CRI 95+ 광원을 채택해 종이의 질감, 드로잉의 색감, 작업물의 디테일을 왜곡 없이 본연 그대로 표현합니다.',
    features: [
      '연색성 CRI 95+ 고품질 플리커 프리 LED 모듈',
      '라이트 바 180도 회전 힌지로 간접·직접광 전환 가능',
      '무게 중심이 낮은 원형 스틸 베이스로 흔들림 최소화',
      '로터리 노브 방식의 무단 밝기 조절'
    ],
    specs: [
      { label: '원산지', value: '한국' },
      { label: '크기', value: 'W 420 × D 150 × H 410 mm' },
      { label: '무게', value: '1,420 g' },
      { label: '소재', value: '브러시드 스테인리스 스틸, 아크릴 광확산판' },
    ],
    care: '바글바글이 한국에서 하나하나 정성껏 만들고 꼼꼼하게 검수한 제품입니다.'
  },
  {
    id: 'glow-ambient-orb',
    number: '03',
    name: '글로우 앰비언트 오브',
    enName: 'Glow Opal Glass Orb',
    category: 'lighting',
    categoryLabel: '자동핀',
    tagline: '반투명 오팔 글라스가 공간 전체를 은은하게 채우는 구형 무드 오브제',
    image: 'product-03.jpeg',
    images: ['product-03.jpeg'],
    finishes: [
      { name: '오팔 화이트 / 다크 베이스', hex: '#EDEBE6' },
      { name: '스모크 글라스 / 브라스 베이스', hex: '#A79E93' }
    ],
    description:
      '유리 장인의 블로잉 공정으로 빚어낸 이중 오팔 글라스가 빛의 입자를 고르게 분산시켜 눈부심 없는 부드러운 빛을 만들어냅니다. 조명을 켜지 않은 낮 시간에도 공간의 여백을 채우는 조각적 오브제로 기능합니다.',
    designNote:
      '구체를 감싸는 최소 높이의 매트 알루미늄 링 베이스는 빛이 바닥과 맞닿으며 떠오르는 듯한 시각적 인상을 줍니다.',
    features: [
      '수작업 에칭 무광 오팔 글라스 쉐이드',
      '360도 전방향 균일한 빛 확산 구조',
      '침실 협탁, 선반, 거실 코너 등 다양한 배치 호환',
      '전선 노출을 최소화한 히든 케이블 홈 베이스'
    ],
    specs: [
      { label: '원산지', value: '한국' },
      { label: '크기', value: 'Ø 180 × H 192 mm' },
      { label: '무게', value: '940 g' },
      { label: '소재', value: '핸드블로운 오팔 글라스, 아노다이징 알루미늄' },
    ],
    care: '바글바글이 한국에서 하나하나 정성껏 만들고 꼼꼼하게 검수한 제품입니다.'
  },
  {
    id: 'sonic-one-speaker',
    number: '04',
    name: '소닉 원 블루투스 스피커',
    enName: 'Sonic One Acoustic Speaker',
    category: 'audio-tech',
    categoryLabel: '바나나핀',
    tagline: '우븐 패브릭과 월넛 다이얼이 어우러진 360도 무지향성 사운드 오브제',
    image: 'product-04.jpeg',
    images: ['product-04.jpeg'],
    finishes: [
      { name: '차콜 패브릭 / 월넛', hex: '#3D3B38' },
      { name: '샌드 그레이 / 오크', hex: '#B9B3A9' }
    ],
    description:
      '음향 투과율이 높은 덴마크 스타일 우븐 패브릭과 천연 월넛 원목 상판이 조화를 이루는 포터블 스피커입니다. 전자기기의 차가운 인상을 덜어내고 가구처럼 공간에 스며드는 따뜻한 사운드를 지향합니다.',
    designNote:
      '상단의 월넛 원목 링 전체가 아날로그 볼륨 다이얼로 작동해 화면을 보지 않고도 직관적으로 음량을 조절할 수 있습니다.',
    features: [
      '360도 전방향 음향 분산 풀레인지 드라이버 & 패시브 라디에이터',
      'Bluetooth 5.3 멀티포인트 연결 및 스테레오 페어링 지원',
      '천연 월넛 로터리 볼륨 컨트롤 및 햅틱 피드백',
      '1회 충전 최대 18시간 연속 재생'
    ],
    specs: [
      { label: '원산지', value: '한국' },
      { label: '크기', value: 'Ø 112 × H 168 mm' },
      { label: '무게', value: '890 g' },
      { label: '소재', value: '어쿠스틱 우븐 패브릭, 아메리칸 월넛, 알루미늄' },
      { label: '출력 / 연결', value: '20W RMS · Bluetooth 5.3 / USB-C 오디오' },
    ],
    care: '바글바글이 한국에서 하나하나 정성껏 만들고 꼼꼼하게 검수한 제품입니다.'
  },
  {
    id: 'chrono-desk-timer',
    number: '05',
    name: '크로노 메탈 데스크 타이머',
    enName: 'Chrono Rotary Desk Timer',
    category: 'audio-tech',
    categoryLabel: '바나나핀',
    tagline: '정밀 가공된 스테인리스 스틸 베젤을 돌려 시간을 맞추는 집중 타이머',
    image: 'product-05.jpeg',
    images: ['product-05.jpeg'],
    finishes: [
      { name: '스테인리스 실버', hex: '#C5C6C2' },
      { name: '건메탈 티타늄', hex: '#5A5B58' }
    ],
    description:
      '스마트폰의 방해 없이 몰입의 시간을 측정하기 위해 탄생한 데스크 타이머입니다. 손끝에 묵직하게 감기는 메탈 외곽 베젤을 회전시켜 원하는 분(Minute)을 직관적으로 설정할 수 있습니다.',
    designNote:
      '내부 마그네틱 댐퍼가 회전 시 미세하고 정갈한 기계적 클릭감을 전달하며, 뒷면 스위치로 무음 LED 알림과 차임 알림을 선택할 수 있습니다.',
    features: [
      '최대 99분 카운트다운 및 스톱워치 모드 전환',
      '고해상도 히든 매트릭스 LED 디스플레이',
      '레이저 각인 눈금 인덱스 & 정밀 60스텝 로터리 인코더',
      '마그네틱 후면 부착 및 데스크 15도 틸트 거치 겸용'
    ],
    specs: [
      { label: '원산지', value: '한국' },
      { label: '크기', value: 'Ø 78 × D 32 mm' },
      { label: '무게', value: '245 g' },
      { label: '소재', value: 'SUS304 브러시드 스테인리스 스틸, 강화유리' },
      { label: '전원', value: '내장 리튬 배터리 (USB-C 충전, 대기 4개월)' },
    ],
    care: '바글바글이 한국에서 하나하나 정성껏 만들고 꼼꼼하게 검수한 제품입니다.'
  },
  {
    id: 'magstand-aluminum-dock',
    number: '06',
    name: '맥스탠드 마그네틱 독',
    enName: 'MagStand CNC Charging Dock',
    category: 'audio-tech',
    categoryLabel: '바나나핀',
    tagline: '통알루미늄 CNC 절삭으로 완성한 안정적인 각도의 무선 충전 스탠드',
    image: 'product-06.jpeg',
    images: ['product-06.jpeg'],
    finishes: [
      { name: '내추럴 실버', hex: '#D8D8D4' },
      { name: '스페이스 그레이', hex: '#636462' }
    ],
    description:
      '통 알루미늄 블록을 통째로 깎아낸 이음새 없는 유니바디 구조의 마그네틱 충전 독입니다. 책상 위에서 스마트폰을 가장 편안하게 바라볼 수 있는 인체공학적 각도와 한 손으로도 기기를 탈착할 수 있는 묵직한 하중을 갖추었습니다.',
    designNote:
      '충전 패드와 스탠드 암의 접합부 각도를 15도 범위 내에서 부드럽게 조절할 수 있어 화상 회의나 스탠바이 모드 활용에 적합합니다.',
    features: [
      'Qi2 공식 규격 호환 최대 15W 고속 무선 충전',
      '통알루미늄 CNC 절삭 및 비드 블라스트 무광 마감',
      '강력한 네오디뮴 마그네틱 어레이로 가로/세로 거치 지원',
      '발열 제어를 위한 패시브 알루미늄 히트싱크 설계'
    ],
    specs: [
      { label: '원산지', value: '한국' },
      { label: '크기', value: 'W 92 × D 98 × H 138 mm' },
      { label: '무게', value: '410 g' },
      { label: '소재', value: '6061 알루미늄 합금, 마이크로 스웨이드 패드' },
      { label: '입력 / 출력', value: 'USB-C PD 20W 이상 / 무선 15W Max' },
    ],
    care: '바글바글이 한국에서 하나하나 정성껏 만들고 꼼꼼하게 검수한 제품입니다.'
  },
  {
    id: 'solid-brass-pen',
    number: '07',
    name: '솔리드 브라스 만년필',
    enName: 'Solid Brass Hexagonal Pen',
    category: 'desk',
    categoryLabel: '집게핀',
    tagline: '사용자의 손길과 시간의 흐름에 따라 깊은 에이징이 더해지는 황동 필기구',
    image: 'product-07.jpeg',
    images: ['product-07.jpeg'],
    finishes: [
      { name: '로우 브라스 (무도금)', hex: '#C7A961' },
      { name: '브러시드 브론즈', hex: '#8F764A' }
    ],
    description:
      '표면 코팅을 최소화한 순수 황동(Solid Brass)을 육각 단면으로 정밀 가공한 만년필입니다. 처음의 맑은 금빛에서 시작해 사용자의 손이 닿을수록 서서히 짙고 차분한 앤티크 톤으로 변해가는 에이징의 매력을 담았습니다.',
    designNote:
      '적당한 무게감이 펜촉을 종이에 자연스럽게 밀착시켜 손목에 힘을 주지 않고도 유려한 필기가 가능합니다.',
    features: [
      '육각 배럴 디자인으로 책상 위 구름 방지',
      '독일 슈미트(Schmidt) F/EF 스테인리스 스틸 닙 호환',
      '스크류 타입 캡 밀폐 구조로 잉크 증발 최소화',
      '컨버터 및 국제 표준 규격 카트리지 겸용'
    ],
    specs: [
      { label: '원산지', value: '한국' },
      { label: '크기', value: 'Ø 10.5 × L 136 mm' },
      { label: '무게', value: '48 g (캡 포함)' },
      { label: '소재', value: 'C36000 솔리드 브라스, 스테인리스 스틸 닙' },
      { label: '펜촉 굵기', value: 'EF (0.38mm) / F (0.5mm)' },
    ],
    care: '바글바글이 한국에서 하나하나 정성껏 만들고 꼼꼼하게 검수한 제품입니다.'
  },
  {
    id: 'atelier-valet-tray',
    number: '08',
    name: '아틀리에 레더 데스크 트레이',
    enName: 'Atelier Vegetable Leather Tray',
    category: 'desk',
    categoryLabel: '집게핀',
    tagline: '이탈리아 베지터블 가죽을 몰딩 성형한 절제된 곡선의 소품 트레이',
    image: 'product-08.jpeg',
    images: ['product-08.jpeg'],
    finishes: [
      { name: '탠 카멜', hex: '#A9784E' },
      { name: '에스프레소 브라운', hex: '#4B362A' },
      { name: '올리브 블랙', hex: '#2D2E29' }
    ],
    description:
      '책상 위 흩어지기 쉬운 만년필, 시계, 열쇠, 이어폰 등의 일상 소지품을 정돈해 주는 가죽 트레이입니다. 스냅 버튼이나 바느질 선을 드러내지 않고 통가죽을 열압축 몰딩하여 단정하고 조각적인 실루엣을 완성했습니다.',
    designNote:
      '모서리의 완만한 곡률은 작은 물건도 손가락 끝으로 부드럽게 집어 올릴 수 있도록 계산된 수치입니다.',
    features: [
      '이탈리아 토스카나 산 베지터블 태닝 풀그레인 소가죽',
      '무봉제 열압축 성형으로 매끄러운 일체형 엣지',
      '내측 바닥 스웨이드 라이닝으로 금속 시계·안경 스크래치 방지',
      '수납 구획에 맞춰 조합 가능한 모듈형 비율'
    ],
    specs: [
      { label: '원산지', value: '한국' },
      { label: '크기', value: 'W 220 × D 130 × H 22 mm' },
      { label: '무게', value: '195 g' },
      { label: '소재', value: '베지터블 태닝 카우하이드, 에코 스웨이드' },
    ],
    care: '바글바글이 한국에서 하나하나 정성껏 만들고 꼼꼼하게 검수한 제품입니다.'
  },
  {
    id: 'mono-analog-clock',
    number: '09',
    name: '모노 아날로그 탁상시계',
    enName: 'Mono Silent Sweep Clock',
    category: 'desk',
    categoryLabel: '집게핀',
    tagline: '초침 소리 없는 스윕 무브먼트와 군더더기 없는 다이얼의 미니멀 탁상시계',
    image: 'product-09.jpeg',
    images: ['product-09.jpeg'],
    finishes: [
      { name: '매트 블랙 / 오프화이트', hex: '#262624' },
      { name: '실버 알루미늄 / 화이트', hex: '#DCDCD7' }
    ],
    description:
      '숫자 대신 간결한 바(Bar) 인덱스만을 배치해 시간의 흐름을 직관적인 시각 요소로 환원한 아날로그 탁상시계입니다. 무소음 연속 초침 무브먼트를 적용해 조용한 서재나 침실에서도 거슬림 없는 정적을 유지합니다.',
    designNote:
      '무반사 코팅 미네랄 글라스 아래로 미세하게 떠 있는 매트 알루미늄 핸즈가 선명한 대비감을 만들어냅니다.',
    features: [
      '완전 무소음 스윕(Sweep) 쿼츠 무브먼트 탑재',
      '빛 반사를 억제하는 저반사 미네랄 글라스 전면 커버',
      '직관적인 야간 시인성을 위한 소프트 백라이트 버튼',
      '일체형 알루미늄 하우징과 5도 상향 기울기 설계'
    ],
    specs: [
      { label: '원산지', value: '한국' },
      { label: '크기', value: 'W 105 × D 46 × H 105 mm' },
      { label: '무게', value: '340 g' },
      { label: '소재', value: '알루미늄 합금, 미네랄 글라스' },
      { label: '전원', value: 'AA 건전지 1개 (약 1년 사용)' },
    ],
    care: '바글바글이 한국에서 하나하나 정성껏 만들고 꼼꼼하게 검수한 제품입니다.'
  },
  {
    id: 'stoneware-pour-mug',
    number: '10',
    name: '세라믹 드립 머그 세트',
    enName: 'Stoneware Handcrafted Mug',
    category: 'living',
    categoryLabel: '리본테이프',
    tagline: '거친 흙의 질감과 부드러운 립 라인이 공존하는 무광 샌드 스톤웨어 머그',
    image: 'product-10.svg',
    images: ['product-10.svg', 'product-10-2.svg', 'product-10-3.svg'],
    finishes: [
      { name: '내추럴 샌드', hex: '#D9D2C5' },
      { name: '카본 슬레이트', hex: '#494845' }
    ],
    description:
      '국내 도예 공방과의 협업으로 1,250도 고온 소성 과정을 거쳐 완성된 스톤웨어 머그입니다. 외부 표면에는 흙 본연의 미세한 철분 입자와 매트한 감촉을 남기고, 입술이 닿는 내측과 림 부분은 투명 유약으로 매끄럽게 마감했습니다.',
    designNote:
      '보온력을 높이기 위해 바닥으로 갈수록 두터워지는 벽체 구조와 손가락 두 개가 편안하게 걸리는 각진 핸들 비율을 적용했습니다.',
    features: [
      '1,250℃ 환원 소성으로 높은 밀도와 뛰어난 보온성',
      '외부 무광 텍스처 / 내부 유광 글레이징으로 착색 최소화',
      '전자레인지 및 식기세척기 사용 가능',
      '동일 톤의 세라믹 코스터 1매 포함 구성'
    ],
    specs: [
      { label: '원산지', value: '한국' },
      { label: '크기 / 용량', value: 'Ø 86 × H 92 mm · 320 ml' },
      { label: '무게', value: '310 g (머그 기준)' },
      { label: '소재', value: '국내산 정제 백토 & 철분 혼합 스톤웨어' },
      { label: '제작 방식', value: '물레 성형 및 핸드 글레이징' },
    ],
    care: '바글바글이 한국에서 하나하나 정성껏 만들고 꼼꼼하게 검수한 제품입니다.'
  },
  {
    id: 'pure-glass-carafe',
    number: '11',
    name: '클리어 보로실리케이트 카라페',
    enName: 'Pure Borosilicate Carafe Set',
    category: 'living',
    categoryLabel: '리본테이프',
    tagline: '뚜껑이 텀블러로 포개어지는 얇고 투명한 내열 유리 워터 카라페',
    image: 'product-11.svg',
    images: ['product-11.svg', 'product-11-2.svg', 'product-11-3.svg'],
    finishes: [
      { name: '크리스탈 클리어', hex: '#E8ECEE' },
      { name: '스모크 틴트', hex: '#9DA2A6' }
    ],
    description:
      '실험실용 기구에도 쓰이는 고순도 붕규산(Borosilicate) 내열 유리를 수작업 블로잉으로 얇게 성형한 카라페 세트입니다. 상단 텀블러를 뒤집어 씌우면 먼지 유입을 막는 뚜껑 역할을 하며 테이블 위 공간 점유를 줄여줍니다.',
    designNote:
      '물을 따를 때 물방울이 병목을 타고 흐르지 않도록 미세하게 외향 곡선 처리된 주둥이 설계가 특징입니다.',
    features: [
      '열충격에 강한 붕규산 내열 유리 (-20℃ ~ 150℃ 대응)',
      '텀블러 겸용 리드(Lid) 구조로 위생적인 보관',
      '물줄기가 깔끔하게 끊어지는 정밀 림 가공',
      '가벼운 무게감과 맑고 왜곡 없는 투명도'
    ],
    specs: [
      { label: '원산지', value: '한국' },
      { label: '크기 / 용량', value: 'Ø 88 × H 235 mm · 카라페 800 ml / 컵 220 ml' },
      { label: '무게', value: '290 g (세트 총합)' },
      { label: '소재', value: '3.3 보로실리케이트 내열 유리' },
      { label: '내열 범위', value: '-20℃ ~ 150℃ (식기세척기 상단 사용 가능)' },
    ],
    care: '바글바글이 한국에서 하나하나 정성껏 만들고 꼼꼼하게 검수한 제품입니다.'
  },
  {
    id: 'basalt-incense-holder',
    number: '12',
    name: '스톤 인센스 홀더',
    enName: 'Basalt & Brass Incense Tray',
    category: 'living',
    categoryLabel: '리본테이프',
    tagline: '거친 현무암 트레이와 원형 황동 홀더가 빚어내는 고요한 향의 의식',
    image: 'product-12.svg',
    images: ['product-12.svg', 'product-12-2.svg', 'product-12-3.svg'],
    finishes: [
      { name: '차콜 현무암 / 브라스', hex: '#444442' },
      { name: '라이트 그레이 스톤 / 실버', hex: '#9D9C97' }
    ],
    description:
      '자연의 기공이 살아있는 다크 현무암을 길게 깎아낸 트레이 위에 작은 원통형 황동 인센스 홀더를 결합한 오브제입니다. 스틱 인센스가 타면서 떨어지는 재를 긴 돌판이 넉넉히 받아주어 일상 속에서 차분한 리추얼을 즐길 수 있습니다.',
    designNote:
      '홀더와 트레이가 자석 없이 무게감으로 분리되는 구조라 재를 비우거나 물로 세척하기가 매우 간편합니다.',
    features: [
      '천연 현무암 원석 절삭으로 각기 다른 고유한 표면 기공',
      '1.5mm ~ 3.0mm 스틱 인센스 모두 거치 가능한 황동 홀더',
      '긴 트레이 설계로 재 날림 및 주변 오염 방지',
      '바닥면 코르크 패드 부착으로 테이블 스크래치 방지'
    ],
    specs: [
      { label: '원산지', value: '한국' },
      { label: '크기', value: 'W 240 × D 55 × H 18 mm' },
      { label: '무게', value: '520 g' },
      { label: '소재', value: '천연 현무암(Basalt), 솔리드 브라스' },
      { label: '호환 스틱', value: '직경 1.5~3.0 mm 인센스 스틱' },
    ],
    care: '바글바글이 한국에서 하나하나 정성껏 만들고 꼼꼼하게 검수한 제품입니다.'
  },
  {
    id: 'halo-wall-sconce',
    number: '13',
    name: '헤일로 월 스콘스 램프',
    enName: 'Halo Architectural Wall Sconce',
    category: 'lighting',
    categoryLabel: '자동핀',
    tagline: '벽면에 부드러운 빛의 고리를 그려내는 간접 확산형 알루미늄 벽부등',
    image: 'product-13.svg',
    images: ['product-13.svg', 'product-13-2.svg', 'product-13-3.svg'],
    finishes: [
      { name: '아노다이징 차콜 / 브라스', hex: '#262624' },
      { name: '웜 실버 / 스틸', hex: '#CFCBC2' }
    ],
    description:
      '직접적인 눈부심을 차단하고 벽면 반사광을 통해 공간의 깊이를 더하는 건축적 월 스콘스입니다. 이중 알루미늄 원반 사이로 스며 나오는 간접광이 복도, 침실, 거실 벽면에 고요한 빛의 후광(Halo)을 형성합니다.',
    designNote:
      '전면 중앙 디스크가 볼트 없이 마그네틱 방식으로 결합되어 설치 후에도 깔끔하고 일체감 있는 마감을 유지합니다.',
    features: [
      '눈부심 없는 360도 후면 간접 반사광 구조',
      '직결 매립 및 노출 플러그 코드 2가지 설치 방식 지원',
      '위상 제어(Triac) 디머 스위치 호환',
      '중앙 브라스 포인트 볼트 디테일'
    ],
    specs: [
      { label: '원산지', value: '한국' },
      { label: '크기', value: 'Ø 260 × D 58 mm' },
      { label: '무게', value: '1,180 g' },
      { label: '소재', value: '아노다이징 알루미늄, 솔리드 브라스, 폴리카보네이트' },
    ],
    care: '바글바글이 한국에서 하나하나 정성껏 만들고 꼼꼼하게 검수한 제품입니다.'
  },
  {
    id: 'prisma-pendant-light',
    number: '14',
    name: '프리즈마 플루티드 펜던트',
    enName: 'Prisma Fluted Glass Pendant',
    category: 'lighting',
    categoryLabel: '자동핀',
    tagline: '수직 플루티드 유리 실린더와 황동 소켓이 빚어내는 투명한 빛의 기둥',
    image: 'product-14.svg',
    images: ['product-14.svg', 'product-14-2.svg', 'product-14-3.svg'],
    finishes: [
      { name: '브러시드 브라스 / 클리어', hex: '#B9995A' },
      { name: '매트 블랙 / 스모크', hex: '#282826' }
    ],
    description:
      '규칙적인 수직 요철(Fluted) 패턴이 성형된 두꺼운 유리 실린더를 통해 빛이 굴절되며 다채로운 음영을 만들어내는 펜던트 조명입니다. 식탁 위 단일 포인트나 키친 아일랜드 위 다중 배열 모두에 자연스럽게 어울립니다.',
    designNote:
      '유리 쉐이드 하단이 개방되어 있어 테이블 위로는 또렷한 하향광을, 측면으로는 부드럽게 산란된 빛을 동시에 전달합니다.',
    features: [
      '수작업 성형 4.5mm 두께 플루티드 보로실리케이트 유리 쉐이드',
      '최대 1.8m 길이 조절 가능한 패브릭 직조 전선',
      '천장 밀착형 매트 알루미늄 캐노피 포함',
      '표준 E26 소켓 적용으로 원하는 색온도 전구 교체 용이'
    ],
    specs: [
      { label: '원산지', value: '한국' },
      { label: '크기', value: 'Ø 156 × H 320 mm (코드 최대 1,800 mm)' },
      { label: '무게', value: '1,350 g' },
      { label: '소재', value: '플루티드 유리, 솔리드 브라스, 직조 패브릭 코드' },
    ],
    care: '바글바글이 한국에서 하나하나 정성껏 만들고 꼼꼼하게 검수한 제품입니다.'
  },
  {
    id: 'pulse-dac-amp',
    number: '15',
    name: '펄스 데스크톱 DAC 앰프',
    enName: 'Pulse Desktop DAC Amplifier',
    category: 'audio-tech',
    categoryLabel: '바나나핀',
    tagline: '정밀 CNC 알루미늄 섀시와 노치 볼륨 휠을 갖춘 고해상도 헤드폰 앰프',
    image: 'product-15.svg',
    images: ['product-15.svg', 'product-15-2.svg', 'product-15-3.svg'],
    finishes: [
      { name: '실버 알루미늄 / 차콜 다이얼', hex: '#C8C6BF' },
      { name: '아노다이징 블랙', hex: '#232321' }
    ],
    description:
      '데스크 위에서 헤드폰과 액티브 스피커의 잠재력을 끌어내는 올인원 DAC 및 헤드폰 앰프입니다. 전면의 큼직한 널링(Knurled) 볼륨 다이얼과 미니멀한 OLED 상태창만으로 직관적인 오디오 컨트롤 환경을 제공합니다.',
    designNote:
      '전원부와 디지털·아날로그 회로를 내부 알루미늄 격벽으로 분리해 화이트 노이즈를 억제하고 정갈한 배경 정숙도를 확보했습니다.',
    features: [
      '32bit / 384kHz PCM 및 DSD256 네이티브 디코딩 지원',
      '6.35mm 싱글엔드 및 4.4mm 밸런스드 헤드폰 출력 단자',
      '고감도 IEM부터 고임피던스 헤드폰까지 대응하는 3단계 게인 스위치',
      'USB-C / 옵티컬(Optical) / 동축(Coaxial) 디지털 입력 및 프리앰프 출력'
    ],
    specs: [
      { label: '원산지', value: '한국' },
      { label: '크기', value: 'W 188 × D 136 × H 48 mm' },
      { label: '무게', value: '1,120 g' },
      { label: '소재', value: '6061 CNC 아노다이징 알루미늄' },
      { label: '출력 사양', value: '최대 1,800 mW @ 32Ω (4.4mm Balanced)' },
    ],
    care: '바글바글이 한국에서 하나하나 정성껏 만들고 꼼꼼하게 검수한 제품입니다.'
  },
  {
    id: 'nimbus-ambient-dock',
    number: '16',
    name: '님버스 3-in-1 충전 스테이션',
    enName: 'Nimbus Tri-Zone Charging Pad',
    category: 'audio-tech',
    categoryLabel: '바나나핀',
    tagline: '린넨 패브릭과 알루미늄 프레임 위로 세 가지 기기를 동시에 충전하는 슬림 패드',
    image: 'product-16.svg',
    images: ['product-16.svg', 'product-16-2.svg', 'product-16-3.svg'],
    finishes: [
      { name: '웜 오트밀 / 실버', hex: '#D6D1C6' },
      { name: '슬레이트 그레이 / 다크 스틸', hex: '#5E5D59' }
    ],
    description:
      '책상이나 침대 협탁 위 여러 가닥의 충전 케이블을 하나로 정리해 주는 멀티 무선 충전 패드입니다. 따뜻한 질감의 직조 린넨 패드 위에 스마트폰, 무선 이어버드, 스마트워치 충전 영역을 섬세한 음각과 스티치로 구분했습니다.',
    designNote:
      '야간 수면을 방해하지 않도록 전면 충전 표시 LED의 광량을 낮추고 충전 시작 10초 뒤 자동으로 소등되도록 설계했습니다.',
    features: [
      'Qi2 스마트폰(15W) · 이어버드(5W) · 워치 전용 모듈 동시 충전',
      '열 전도율이 높은 알루미늄 하부 프레임으로 저발열 유지',
      '이물질 감지(FOD) 및 과전류·과전압 다중 보호 회로',
      '케이블 1개로 깔끔한 데스크 셋업 완성'
    ],
    specs: [
      { label: '원산지', value: '한국' },
      { label: '크기', value: 'W 236 × D 98 × H 14 mm' },
      { label: '무게', value: '395 g' },
      { label: '소재', value: '벨기에산 직조 린넨 패브릭, 알루미늄 합금, 실리콘' },
      { label: '입력 / 출력', value: 'USB-C PD 35W 이상 / 총 25W 무선 출력' },
    ],
    care: '바글바글이 한국에서 하나하나 정성껏 만들고 꼼꼼하게 검수한 제품입니다.'
  },
  {
    id: 'monolith-pen-stand',
    number: '17',
    name: '모놀리스 스틸 펜 스탠드',
    enName: 'Monolith Machined Pen Stand',
    category: 'desk',
    categoryLabel: '집게핀',
    tagline: '정밀 절삭된 솔리드 스틸 블록에 15도 기울기 홀을 가공한 데스크 펜 홀더',
    image: 'product-17.svg',
    images: ['product-17.svg', 'product-17-2.svg', 'product-17-3.svg'],
    finishes: [
      { name: '브러시드 스테인리스', hex: '#B9BAB5' },
      { name: '매트 PVD 블랙', hex: '#282826' }
    ],
    description:
      '묵직한 원통형 스테인리스 스틸 원재료를 가공해 만든 데스크 문진 겸용 펜 스탠드입니다. 가장 자주 쓰는 만년필이나 볼펜 한 자루를 손이 가장 자연스럽게 닿는 15도 각도로 세워두어 작업의 흐름을 정돈해 줍니다.',
    designNote:
      '홀 내부에는 펜 배럴의 스크래치를 방지하는 얇은 울 펠트 슬리브가 삽입되어 있어 고급 필기구도 안심하고 꽂을 수 있습니다.',
    features: [
      '한 손으로 펜을 뽑아도 흔들리지 않는 580g 고중량 스틸 바디',
      '직경 8mm ~ 13.5mm 필기구까지 호환되는 정밀 보링 홀',
      '내부 울 펠트 보호 슬리브 및 하단 논슬립 코르크 패드',
      '솔리드 브라스 만년필(MA-DK-07)과 완벽한 비례 매칭'
    ],
    specs: [
      { label: '원산지', value: '한국' },
      { label: '크기', value: 'Ø 56 × H 48 mm' },
      { label: '무게', value: '580 g' },
      { label: '소재', value: 'SUS304 솔리드 스테인리스 스틸, 메리노 울 펠트, 코르크' },
      { label: '홀 각도 / 내경', value: '15° 기울기 · Ø 14 mm' },
    ],
    care: '바글바글이 한국에서 하나하나 정성껏 만들고 꼼꼼하게 검수한 제품입니다.'
  },
  {
    id: 'folio-archival-notebook',
    number: '18',
    name: '폴리오 아카이벌 노트북',
    enName: 'Folio Smyth-Sewn Archival Notebook',
    category: 'desk',
    categoryLabel: '집게핀',
    tagline: '180도 평면으로 펼쳐지는 실 제본과 120gsm 크림 코튼지의 하드커버 노트',
    image: 'product-18.svg',
    images: ['product-18.svg', 'product-18-2.svg', 'product-18-3.svg'],
    finishes: [
      { name: '차콜 린넨 / 브론즈 밴드', hex: '#262624' },
      { name: '스톤 그레이 / 블랙 밴드', hex: '#9A9890' }
    ],
    description:
      '아이디어 스케치부터 장기 프로젝트 기록까지 오래 보존할 수 있도록 제작된 아카이브 노트북입니다. 접착제에만 의존하지 않는 전통 스마이스 실 제본(Smyth-Sewn) 방식을 적용해 어느 페이지를 펼쳐도 바닥에 평평하게 놓입니다.',
    designNote:
      '만년필 잉크의 번짐과 뒷비침을 최소화하기 위해 120gsm의 두터운 산성 프리(Acid-free) 코튼 혼방 내지를 채택했습니다.',
    features: [
      '180도 완벽 개방(Lay-flat) 스마이스 실 제본 구조',
      '만년필 친화적 120gsm 미색 무산지(Acid-Free) 192페이지',
      '5mm 미세 도트 그리드 인쇄 및 페이지 넘버링 수록',
      '내구성 높은 북클로스 하드커버 및 가름끈·인덱스 스티커 포함'
    ],
    specs: [
      { label: '원산지', value: '한국' },
      { label: '크기', value: 'W 148 × H 210 × D 17 mm (A5)' },
      { label: '무게', value: '420 g' },
      { label: '소재', value: '아카이벌 북클로스, 120gsm 코튼 혼방 내추럴 페이퍼' },
      { label: '페이지 / 레이아웃', value: '192p · 5mm 도트 그리드' },
    ],
    care: '바글바글이 한국에서 하나하나 정성껏 만들고 꼼꼼하게 검수한 제품입니다.'
  },
  {
    id: 'terra-fluted-vase',
    number: '19',
    name: '테라 플루티드 세라믹 화병',
    enName: 'Terra Matte Ceramic Vase',
    category: 'living',
    categoryLabel: '리본테이프',
    tagline: '고요한 직선 리브 패턴과 무광 스톤 그레이 유약이 어우러진 조형 화병',
    image: 'product-19.svg',
    images: ['product-19.svg', 'product-19-2.svg', 'product-19-3.svg'],
    finishes: [
      { name: '스톤 그레이', hex: '#9A958C' },
      { name: '오프화이트 백토', hex: '#DEDAD0' }
    ],
    description:
      '건축 기둥의 플루티드(Fluted) 요철에서 영감을 받아 세라믹 표면에 섬세한 세로 홈을 새긴 화병입니다. 꽃이나 나뭇가지를 꽂지 않은 상태에서도 빛의 방향에 따라 결을 따라 생기는 미세한 그림자가 공간의 리듬을 만들어줍니다.',
    designNote:
      '입구가 좁고 하부가 안정감 있게 퍼지는 비율 덕분에 한두 줄기의 계절 가지나 드라이플라워만으로도 손쉽게 균형 잡힌 연출이 가능합니다.',
    features: [
      '수작업 석고 몰드 캐스팅 및 고온 소성 세라믹',
      '내부 완전 방수 유약 코팅으로 생화 및 물꽂이 완벽 지원',
      '빛의 각도에 따라 입체감이 살아나는 수직 리브 텍스처',
      '선반·식탁·콘솔 어디서나 안정적인 저중심 베이스'
    ],
    specs: [
      { label: '원산지', value: '한국' },
      { label: '크기', value: 'Ø 146 × H 254 mm (입구 내경 Ø 52 mm)' },
      { label: '무게', value: '860 g' },
      { label: '소재', value: '스톤웨어 세라믹 (내부 투명 방수 유약)' },
      { label: '제작 방식', value: '슬립 캐스팅 및 핸드 트리밍' },
    ],
    care: '바글바글이 한국에서 하나하나 정성껏 만들고 꼼꼼하게 검수한 제품입니다.'
  },
  {
    id: 'kanso-cast-bookend',
    number: '20',
    name: '칸소 주물 북엔드 세트',
    enName: 'Kanso Cast Iron Bookend Pair',
    category: 'living',
    categoryLabel: '리본테이프',
    tagline: '묵직한 무광 주철을 기하학 아치 형태로 주조해 책과 오브제를 지지하는 북엔드',
    image: 'product-20.svg',
    images: ['product-20.svg', 'product-20-2.svg', 'product-20-3.svg'],
    finishes: [
      { name: '매트 주물 블랙 / 브라스 엣지', hex: '#252523' },
      { name: '다크 브론즈 아이언', hex: '#4B463F' }
    ],
    description:
      '두꺼운 아트북이나 바이닐 레코드, 대형 매거진도 흔들림 없이 받쳐주는 고중량 주철(Cast Iron) 북엔드 2개 세트입니다. 건축의 아치(Arch)를 단순화한 조형미 덕분에 책장 위나 데스크 선반에서 조각 작품 같은 존재감을 드러냅니다.',
    designNote:
      '개당 1.35kg에 달하는 묵직한 자체 중량과 바닥 전체에 부착된 고밀도 실리콘 시트 덕분에 얇은 철판형 북엔드와 달리 밀림 현상이 없습니다.',
    features: [
      '모래 주조(Sand-cast) 공법 특유의 깊이 있고 차분한 표면 질감',
      '좌·우 1쌍(2ea) 구성으로 자유로운 간격 배치 가능',
      '부식 방지 파우더 코팅 및 하단 브라스 라인 포인트',
      '대형 화보집·LP 레코드까지 지지하는 총 2.7kg 고중량 설계'
    ],
    specs: [
      { label: '원산지', value: '한국' },
      { label: '크기', value: 'W 86 × D 92 × H 158 mm (1ea 기준)' },
      { label: '무게', value: '1,350 g × 2ea (총 2,700 g)' },
      { label: '소재', value: '파우더 코팅 주철(Cast Iron), 황동 라인, 실리콘 패드' },
      { label: '마감', value: '매트 샌드블라스트 파우더 코팅' },
    ],
    care: '바글바글이 한국에서 하나하나 정성껏 만들고 꼼꼼하게 검수한 제품입니다.'
  },
  {
    id: 'silk-satin-scrunchie',
    number: '21',
    name: '실크 새틴 헤어 스크런치',
    enName: 'Silk Satin Hair Scrunchie',
    category: 'hair',
    categoryLabel: '헤어',
    tagline: '부드러운 새틴 광택과 넉넉한 볼륨으로 머릿결에 자국을 남기지 않는 헤어 스크런치',
    image: 'product-21.svg',
    images: ['product-21.svg', 'product-21-2.svg', 'product-21-3.svg'],
    finishes: [
      { name: '샌드 베이지', hex: '#B99C84' },
      { name: '모카 브라운', hex: '#7A5F4A' },
      { name: '아이보리', hex: '#E6E2DA' }
    ],
    description:
      '실크 새틴 헤어 스크런치는 매끄러운 원단이 모발 위를 부드럽게 미끄러지도록 설계된 헤어 액세서리입니다. 넉넉한 볼륨의 주름이 빛을 받아 은은한 광택을 만들어내, 단정하게 묶은 머리에도 차분한 포인트를 더해줍니다.',
    designNote:
      '과하지 않은 톤다운 컬러와 둥근 실루엣으로 어떤 옷차림에도 자연스럽게 어우러지며, 손목에 착용해도 팔찌처럼 단정한 인상을 줍니다.',
    features: [
      '모발 엉킴과 눌림 자국을 줄여주는 부드러운 새틴 원단',
      '내부 고탄성 밴드로 풍성한 머리숱도 안정적으로 고정',
      '손목에 착용해도 어울리는 넉넉하고 둥근 볼륨 디자인',
      '세탁 후에도 형태가 쉽게 변하지 않는 봉제 마감'
    ],
    specs: [
      { label: '원산지', value: '한국' },
      { label: '크기', value: 'Ø 110 × 두께 35 mm' },
      { label: '무게', value: '12 g' },
      { label: '소재', value: '폴리에스터 새틴, 고탄성 고무 밴드' },
      { label: '제작 방식', value: '핸드 소잉 및 밴드 봉합 마감' },
    ],
    care: '바글바글이 한국에서 하나하나 정성껏 만들고 꼼꼼하게 검수한 제품입니다.'
  },
  {
    id: 'brass-arc-hair-clip',
    number: '22',
    name: '브라스 아치 헤어 클립',
    enName: 'Brass Arc Hair Clip',
    category: 'hair',
    categoryLabel: '헤어',
    tagline: '건축적인 아치 형태를 담아낸 황동 소재의 미니멀 헤어 클립',
    image: 'product-22.svg',
    images: ['product-22.svg', 'product-22-2.svg', 'product-22-3.svg'],
    finishes: [
      { name: '새틴 브라스', hex: '#C29E55' },
      { name: '브러시드 실버', hex: '#C9C8C2' }
    ],
    description:
      '브라스 아치 헤어 클립은 아치의 곡선을 단순화한 형태의 금속 클립입니다. 하나로 올려 묶은 업스타일부터 한쪽 사이드 고정까지, 한 번의 집기만으로 깔끔한 마무리를 완성해 줍니다.',
    designNote:
      '무광에 가까운 새틴 마감으로 반짝임을 절제해 데일리 룩에도, 격식 있는 자리에도 자연스럽게 어울리도록 다듬었습니다.',
    features: [
      '두꺼운 머리숱도 단단하게 잡아주는 스프링 장력 구조',
      '머리카락이 끼지 않도록 매끄럽게 연마한 안쪽 마감',
      '시간이 지나며 깊어지는 황동 고유의 색감',
      '업스타일·하프업·사이드 고정 등 다양한 연출 지원'
    ],
    specs: [
      { label: '원산지', value: '한국' },
      { label: '크기', value: 'W 95 × D 28 × H 52 mm' },
      { label: '무게', value: '28 g' },
      { label: '소재', value: '황동(Brass), 스테인리스 스프링' },
      { label: '마감', value: '새틴 브러시드 + 투명 코팅' },
    ],
    care: '바글바글이 한국에서 하나하나 정성껏 만들고 꼼꼼하게 검수한 제품입니다.'
  }
];
