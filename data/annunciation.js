/* 그림으로 읽는 성경 — 「수태고지」의 사이트 쪽 자료.
   VCS 해설의 번역문은 여기에 넣지 않는다. 번역문은 make.html이 대조본에서 만든 text/annunciation.js에 들어간다.
   2026-12-14 · 지훈 님 요청 · VCS(미셸 플레처 박사)에 보낼 최종본: 그림 위 번호(spots)와 고화질 확대 보기를 없애고,
     글이 가리키는 작은 부분만 잘라 낸 '부분 그림'(details)으로 바꿨다. 그림 위에는 아무것도 그리거나 쓰지 않는다.
     해설마다 쉬운 요약(summary), VCS 소개(about)와 'VCS에서 이어 보기'(more)를 더했다.
     en은 VCS 검토용 영어다. 검토용 링크에서만 보이고, 공개 페이지에는 한국어만 보인다. */
window.VCS_EXHIBIT = {
  id: 'annunciation',
  title: '수태고지',
  original: 'The Annunciation',
  // 2026-12-14 · 지훈 님 요청 · 처음 읽는 사람을 위해 본문 이야기를 두 문장으로 (성경 인용은 개역개정 38절만 짧게)
  passage: {
    ko: '누가복음 1:26–38', en: 'Luke 1:26–38', bible: 'https://bible.bskorea.or.kr/bible/NKRV/LUK.1',
    story: {
      ko: '하나님이 보낸 천사 가브리엘이 나사렛의 처녀 마리아를 찾아와, 아들을 낳을 것이니 이름을 예수라 하라고 전해요. 놀라 묻던 마리아는 마침내 “주의 여종이오니 말씀대로 내게 이루어지이다”라고 대답해요.',
      en: 'Site addition — the story in two sentences: God sends the angel Gabriel to Mary, a virgin in Nazareth, to tell her that she will bear a son and call him Jesus. Troubled and questioning at first, Mary finally answers, “Behold, I am the handmaid of the Lord; let it be to me according to your word.”'
    }
  },
  vcs: 'https://thevcs.org/annunciation',
  author: 'Dillian Gordon',
  translator: { ko: '홍지훈', en: 'Hong Ji-Hun' },
  book: '누가복음',
  order: ['rossetti', 'simone', 'lippi', 'comparative'],
  readPerMinute: 500,

  // 2026-12-14 · 지훈 님 요청 · 위쪽 'VCS 소개'에 들어가는 이 전시만의 두 줄 (thevcs.org의 필자 소개와 전시 페이지에서 확인)
  about: {
    author: {
      ko: '이 전시의 해설은 런던 내셔널 갤러리에서 1500년 이전 이탈리아 회화의 큐레이터로 일했던 딜리언 고든(Dillian Gordon)이 썼어요.',
      en: 'The commentaries are by Dillian Gordon, former curator of Italian paintings pre-1500 at the National Gallery, London.'
    },
    audio: {
      ko: 'VCS에서는 이 해설을 영어 원문으로 읽고, VCS 디렉터 벤 콰시(Ben Quash)가 읽어 주는 영어 음성으로도 들을 수 있어요.',
      en: 'On the VCS, the commentaries can be read in English and heard as audio read by the VCS Director, Ben Quash.'
    }
  },

  sections: {
    rossetti: {
      kind: 'work', no: 1, short: '로세티', // short: 차례와 비교 그림에 쓰는 짧은 이름 (2026-12-14 · 지훈 님 요청 · 차례 더함)
      en: 'A White Annunciation',
      vcsAnchor: 'white-annunciation',
      match: ['로세티'], sentences: 12, paras: [1, 4, 10, 12],
      firstLook: '천사에게 날개가 있나요? 마리아의 눈은 천사를 향하고 있나요?',
      firstLookEn: 'Does the angel have wings? Is Mary looking at the angel?',
      // 2026-12-14 · 지훈 님 요청 · 해설을 쉽게: 이 사이트가 쓴 요약 (해설 원문이 아님을 페이지에 밝힌다)
      summary: {
        ko: '로세티는 전통 상징 가운데 백합과 비둘기만 남기고 화려한 꾸밈을 모두 걷어 냈어요. 천사는 날개 없이 흰 홑옷만 입었고, 성모는 침대 구석에 움츠린 채 천사가 아니라 자기 태를 가리키는 백합 줄기를 바라봐요.',
        en: 'Rossetti keeps only two traditional symbols, the lilies and the dove, and strips away all finery. The angel is wingless in a plain white shift, and the Virgin shrinks into the corner of her bed, gazing not at the angel but at the stem of lilies pointing at her womb.'
      },
      work: { artist: '단테 가브리엘 로세티', title: '〈에케 안킬라 도미니!(수태고지)〉', date: '1849–50', medium: '캔버스에 유채', place: '런던 테이트 (N01210)' },
      // 2026-12-14 · 지훈 님 요청 · 확대 보기 대신 일부러 줄인 판(열화판) 한 장. 고화질은 VCS에서 보도록 안내한다(VCS로 가서 원본을 볼 때의 만족감을 위해)
      image: {
        src: 'img/annunciation/rossetti-web.jpg', w: 500, h: 880,
        alt: '단테 가브리엘 로세티의 〈에케 안킬라 도미니!〉. 왼쪽에 백합을 든 흰옷의 가브리엘, 오른쪽 침대 구석에 앉은 흰옷의 성모.'
      },
      credit: { file: 'Dante Gabriel Rossetti - Ecce Ancilla Domini! - Google Art Project.jpg', url: 'https://commons.wikimedia.org/wiki/File:Dante_Gabriel_Rossetti_-_Ecce_Ancilla_Domini!_-_Google_Art_Project.jpg', license: '퍼블릭 도메인', licenseEn: 'public domain' },
      // 2026-12-14 · 지훈 님 요청 · 부분 그림: 위 그림과 같은 위키미디어 파일에서 잘라 낸 것. n은 그 그림이 돕는 문장 번호
      details: [
        {
          n: [3], src: 'img/annunciation/rossetti-d3-dove.jpg', w: 370, h: 240,
          alt: '창 안쪽으로 날아드는 흰 비둘기. 머리 둘레에 가는 금빛 고리가 있다.',
          cap: '창 안쪽으로 날아든 비둘기예요. 머리 둘레에 가는 금빛 고리가 살짝 그려져 있어요.',
          en: 'The dove just inside the window, with a faint golden ring around its head.'
        },
        {
          n: [6, 10], src: 'img/annunciation/rossetti-d6-feet.jpg', w: 500, h: 566,
          alt: '허공에 뜬 가브리엘의 두 발과 그 둘레의 노란 불꽃, 바닥의 노란 빛 웅덩이. 왼쪽 아래 구석에 DGR, March 1850이라는 글씨.',
          cap: '허공에 뜬 가브리엘의 발과 그 둘레의 작은 불꽃, 바닥의 빛 웅덩이예요. 왼쪽 아래 구석에는 로세티의 머리글자 DGR과 March 1850이 적혀 있어요.',
          en: 'Gabriel’s feet in the air, the small flames around them and the pool of light below. In the bottom left corner: Rossetti’s initials, DGR, and “March 1850”.'
        }
      ],
      backstory: [
        {
          n: [12], title: '모델은 몇 사람이었을까요?',
          text: '12번 문장은 남동생이 가브리엘의, 여동생이 마리아의 모델을 섰다고 짧게 말해요. 로세티 아카이브의 기록은 조금 더 자세해요. 가브리엘의 머리는 남동생 윌리엄 마이클과 조각가 토머스 울너를 보고 그렸고, 직업 모델 세 사람도 가브리엘의 모델을 섰어요. 마리아는 처음에 여동생 크리스티나를 보고 그렸고, 머리카락은 러브(Miss Love)라는 직업 모델을 보고 그렸대요.',
          en: 'Background note: according to the Rossetti Archive, William Michael Rossetti and the sculptor Thomas Woolner sat for Gabriel’s head, and three professional models also sat for Gabriel; Christina sat for the Virgin at first, and a professional model, Miss Love, for her hair.',
          src: [{ label: '로세티 아카이브(영어)', href: 'https://rossettiarchive.iath.virginia.edu/docs/s44.rap.html' }]
        }
      ]
    },

    simone: {
      kind: 'work', no: 2, short: '시모네 마르티니',
      en: 'The Angel’s Greeting',
      vcsAnchor: 'angels-greeting',
      match: ['시모네', '마르티니'], sentences: 10, paras: [1, 6, 9],
      firstLook: '천사의 입에서 나온 금빛 글자를 손가락으로 따라가 보세요. 어디에 닿나요?',
      firstLookEn: 'Follow the golden letters from the angel’s mouth with your finger. Where do they end?',
      summary: {
        ko: '시모네 마르티니는 가브리엘이 막 땅에 내려앉아 인사하는 순간을 그렸어요. 천사의 입에서 나온 금빛 인사말이 놀란 성모의 귀로 곧장 들어가요. 글귀는 대성당 성직자들의 마음에, 금박과 비단과 대리석이 빛나는 표면은 신자들의 눈에 와닿았을 거예요.',
        en: 'Simone Martini paints the moment Gabriel has just alighted and greets Mary: the golden words from his mouth go straight to the ear of the troubled Virgin. The texts spoke to the cathedral clergy, while the shimmering gold, silk and marble delighted lay worshippers.'
      },
      work: { artist: '시모네 마르티니·리포 멤미', title: '〈수태고지〉', date: '1333', medium: '목판에 템페라, 금박', place: '피렌체 우피치 미술관' },
      image: {
        src: 'img/annunciation/simone-web.jpg', w: 900, h: 703,
        alt: '시모네 마르티니와 리포 멤미의 〈수태고지〉 제단화 전체. 가운데 왼쪽에 무릎 꿇은 가브리엘, 오른쪽 옥좌에 앉은 성모, 양옆에 두 성인.'
      },
      // 2022년 9월 18일 미술관에서 액자째 찍은 사진(Diego Delso, CC BY-SA 4.0). 사진가는 "Diego Delso, delso.photo, License CC BY-SA"를 그림 곁에 읽기 쉽게 적어 달라고 했다.
      credit: {
        file: 'Galería Uffizi, Florencia, Italia, 2022-09-18, DD 26.jpg', url: 'https://commons.wikimedia.org/wiki/File:Galer%C3%ADa_Uffizi,_Florencia,_Italia,_2022-09-18,_DD_26.jpg',
        author: 'Diego Delso', authorSite: 'delso.photo', authorUrl: 'https://delso.photo',
        license: 'CC BY-SA 4.0', licenseEn: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/deed.ko',
        changes: '일부를 잘라 내고 크기를 줄임', changesEn: 'cropped and resized',
        sa: '이렇게 고친 사진도 같은 CC BY-SA 4.0을 따릅니다', saEn: 'the adapted images are shared under the same CC BY-SA 4.0 licence'
      },
      photoNote: '사진은 액자째 찍은 것이라 양옆의 두 성인과 위쪽의 예언자 메달까지 보여요.',
      details: [
        {
          n: [6], src: 'img/annunciation/simone-d6-greeting.jpg', w: 680, h: 256,
          alt: '가브리엘의 입 앞에서 성모 쪽으로 비스듬히 올라가는 금빛 돋을새김 글자와, 고개를 기울인 성모.',
          cap: '가브리엘의 입에서 성모의 귀 쪽으로 이어지는 금빛 돋을새김 글자예요. 성모는 고개를 기울이고 망토를 여미고 있어요.',
          en: 'The raised gilded letters running from Gabriel’s mouth towards the Virgin’s ear; she inclines her head and draws her cloak around her.'
        },
        {
          n: [7], src: 'img/annunciation/simone-d7-isaiah.jpg', w: 378, h: 333,
          alt: '액자 위쪽 둥근 메달 속, 글귀가 적힌 두루마리를 든 예언자 이사야.',
          cap: '성모 바로 위, 액자의 둥근 메달 속 예언자 이사야와 그의 예언 글귀예요.',
          en: 'The prophet Isaiah with his text, in the roundel of the frame directly above the Virgin.'
        }
      ]
    },

    lippi: {
      kind: 'work', no: 3, short: '리피',
      en: 'Openings',
      vcsAnchor: 'openings',
      match: ['리피'], sentences: 15, paras: [1, 10, 13],
      firstLook: '이 그림에서 움직이고 있는 것을 하나만 찾아보세요.',
      firstLookEn: 'Find the one thing that is moving in this painting.',
      summary: {
        ko: '리피의 그림에서 천사는 이미 오래전에 도착했고, 움직이는 것은 하나님의 손이 보낸 성령의 비둘기뿐이에요. 성모는 순종하며 시선을 내리깔고, 옷의 트임에서 나오는 금빛 광선이 잉태의 순간을 알려요. 아마도 메디치 가문의 궁을 위해 그린 그림이라 가문의 문양이 들어 있고, 짝 그림 〈일곱 성인〉과 함께 문 위에 걸렸을 거예요.',
        en: 'In Lippi’s painting the angel has long since arrived; the only movement is the dove of the Holy Ghost, sent by the hand of God. The Virgin lowers her gaze in submission, and golden rays from a slit in her dress intimate the moment of conception. Probably painted for the Medici palace, it bears the family emblem and probably hung above a door with its pendant, the Seven Saints.'
      },
      work: { artist: '필리포 리피', title: '〈수태고지〉', date: '1450–53', medium: '목판에 템페라', place: '런던 내셔널 갤러리 (NG666)' },
      image: {
        src: 'img/annunciation/lippi-web.jpg', w: 1000, h: 452,
        alt: '필리포 리피의 〈수태고지〉. 왼쪽 정원에 무릎 꿇은 가브리엘, 오른쪽 방 안에 앉은 성모.'
      },
      credit: { file: 'Fra Filippo Lippi.png', url: 'https://commons.wikimedia.org/wiki/File:Fra_Filippo_Lippi.png', license: '퍼블릭 도메인', licenseEn: 'public domain' },
      details: [
        {
          n: [4], src: 'img/annunciation/lippi-d4-hand-dove.jpg', w: 480, h: 600,
          alt: '맨 위 구름에서 내려온 하나님의 손과 금빛 점선, 아래쪽에서 성모를 향해 날아가는 흰 비둘기.',
          cap: '맨 위 구름에서 나온 하나님의 손과, 금빛 점선에 싸여 성모 쪽으로 날아가는 흰 비둘기예요.',
          en: 'The hand of God emerging from the cloud at the top, and the white dove flying towards the Virgin within dotted golden light.'
        },
        {
          n: [6], src: 'img/annunciation/lippi-d6-slit.jpg', w: 390, h: 367,
          alt: '성모의 오른손과 그 아래 분홍 옷의 트임, 그 둘레의 작은 금빛 점들.',
          cap: '성모의 오른손 아래, 옷의 트임과 그 둘레의 작은 금빛 점들이에요. 아주 작으니 눌러서 크게 보세요.',
          en: 'The slit in the Virgin’s dress below her right hand, with tiny golden dots around it.'
        },
        {
          n: [9], src: 'img/annunciation/lippi-d9-emblem.jpg', w: 318, h: 600,
          alt: '백합이 꽂힌 돌 항아리와, 그 아래 받침에 새긴 반지와 깃털과 리본으로 된 문양.',
          cap: '백합 항아리와 메디치 가문의 문양(다이아몬드 반지와 깃털)이에요.',
          en: 'The urn of lilies and the Medici emblem (a diamond ring with feathers).'
        }
      ],
      // 2026-12-14 · 지훈 님 요청 · 예전 도판은 그림 위에 네모·번호·글씨를 그려 넣은 것이라 쓰지 않는다. 그림만 잘라 낸 두 성인으로 바꿈.
      // 제목 '12번 그림으로 보기'는 번역문의 옮긴이 주가 이 이름으로 가리키므로 그대로 둔다.
      figure: {
        after: 12,
        title: '12번 그림으로 보기',
        en: 'Sentence 12 in pictures (site addition)',
        lead: '〈일곱 성인〉(런던 내셔널 갤러리, NG667)의 두 성인이에요. 12번 문장은 코스마스가 건너편 〈수태고지〉 맨 위의 하나님의 손을 올려다보고, 세례 요한이 성모 곁의 비둘기를 내려다본다고 읽어요. 하나님의 손과 비둘기는 위의 ‘4번 문장’ 부분 그림에서 볼 수 있어요. 눈길이 이어진다는 것은 필자의 해석이고, 두 그림이 실제로 어떻게 걸렸는지는 알 수 없어요.',
        leadEn: 'Two saints from the Seven Saints (National Gallery, London, NG667). Sentence 12 reads Cosmas as looking up at the hand of God at the top of the Annunciation, and John the Baptist as looking down at the dove beside the Virgin; both can be seen in the detail for sentence 4. How the two panels were actually hung is not known.',
        items: [
          { src: 'img/annunciation/lippi-d12-cosmas.jpg', w: 560, h: 418, alt: '〈일곱 성인〉의 코스마스. 붉은 모자를 쓰고 두 손바닥을 펴 든 채 위를 올려다본다.', cap: '코스마스: 두 손바닥을 펴 들고 비스듬히 위를 올려다봐요. 오른쪽 끝의 손은 세례 요한의 손이에요.', en: 'Cosmas, raising his open hands and looking up and across (the hand at the right edge is John the Baptist’s).' },
          { src: 'img/annunciation/lippi-d12-john.jpg', w: 560, h: 418, alt: '〈일곱 성인〉의 세례 요한. 가느다란 십자가를 든 채 옆으로 비스듬히 아래를 본다.', cap: '세례 요한: 가느다란 십자가를 든 채 옆으로 비스듬히 아래를 봐요.', en: 'John the Baptist, holding a slender cross and looking down and across.' }
        ],
        verses: [
          { ref: '누가복음 3:22', text: '성령이 비둘기 같은 형체로 그의 위에 강림하시더니', url: 'https://bible.bskorea.or.kr/bible/NKRV/LUK.3' },
          { ref: '요한복음 1:32', text: '내가 보매 성령이 비둘기 같이 하늘로부터 내려와서 그의 위에 머물렀더라', url: 'https://bible.bskorea.or.kr/bible/NKRV/JHN.1' }
        ],
        credit: {
          text: '부분 그림: 런던 내셔널 갤러리 소장 〈일곱 성인〉(NG667)의 사진에서 잘라 냄.',
          en: 'Details cropped from a photograph of the Seven Saints (National Gallery, London, NG667).',
          files: [{ file: 'Lippi, sette santi.jpg', url: 'https://commons.wikimedia.org/wiki/File:Lippi,_sette_santi.jpg', license: '퍼블릭 도메인', licenseEn: 'public domain' }]
        }
      },
      backstory: [
        {
          n: [3], title: '둥근 그림은 처음부터 둥글었을까요?',
          text: '지금 이 그림은 위쪽이 둥근 반원 모양이에요. 그런데 런던 내셔널 갤러리는 이 반원 모양이 처음부터 그랬던 것은 아닐 수 있다고 소개해요. 처음에는 네모난 그림이었을 수도 있고, 침대 머리판으로 쓰였을 수도 있대요. 3번 문장이 말하는 그림의 윤곽은 지금 모습을 두고 한 말로 읽으면 돼요.',
          en: 'Background note: the National Gallery notes that the semicircular shape may not be original; the panel may have been designed as a rectangle, possibly as a bedhead. Sentence 3 can be read as describing its present shape.',
          src: [{ label: '런던 내셔널 갤러리 작품 소개(영어)', href: 'https://www.nationalgallery.org.uk/paintings/fra-filippo-lippi-the-annunciation' }]
        }
      ]
    },

    comparative: {
      kind: 'comparative',
      en: 'Phases of the Annunciation',
      url: 'https://thevcs.org/campaign/phases-annunciation',
      match: ['비교'], sentences: 34, paras: [1, 2, 3, 4, 6, 7, 10, 11, 15, 19, 23, 29],
      firstLook: '세 그림의 마리아를 나란히 보고, 가장 마음이 가는 마리아를 골라 보세요.',
      firstLookEn: 'Look at the three Marys side by side and choose the one you feel closest to.',
      summary: {
        ko: '13세기 신학자 보나벤투라는 수태고지를 세 단계로 나누었어요. 천사의 도착과 인사, 가브리엘의 역할, 그리고 성육신의 순간과 성모의 응답이에요. 시모네는 앞의 두 단계를, 리피는 마지막 단계를 그렸고, 로세티는 성모의 응답을 제목으로 삼았어요. 대성당의 제단, 메디치 가문의 집, 주문 없이 그린 그림처럼 쓰임이 달라서 그리는 방식도 달라졌어요.',
        en: 'Bonaventure divided the Annunciation into three phases: the angel’s arrival and greeting, Gabriel’s role, and the moment of the Incarnation with the Virgin’s response. Simone shows the first two, Lippi the third, and Rossetti took the Virgin’s response as his title. Made for a cathedral altar, a Medici residence and no commission at all, the three works were painted very differently.'
      },
      // 2026-12-14 · 지훈 님 요청 · 세 그림 전체 대신 '먼저 보기'가 묻는 세 마리아만 나란히 (같은 위키미디어 파일에서 잘라 냄)
      compare: {
        title: '세 그림의 마리아', en: 'The three Marys (details)',
        items: [
          { work: 'rossetti', src: 'img/annunciation/rossetti-mary.jpg', w: 303, h: 520, alt: '로세티 그림의 마리아. 흰 홑옷 차림으로 침대 구석에 움츠려 앉아 있다.' },
          { work: 'simone', src: 'img/annunciation/simone-mary.jpg', w: 237, h: 520, alt: '시모네 마르티니·리포 멤미 그림의 마리아. 푸른 망토를 여미며 몸을 돌리고, 손에 붉은 책을 쥐고 있다.' },
          { work: 'lippi', src: 'img/annunciation/lippi-mary.jpg', w: 335, h: 520, alt: '리피 그림의 마리아. 푸른 망토를 두르고 앉아 시선을 내리깔고 있다.' }
        ]
      },
      backstory: [
        {
          n: [11], title: '오른쪽 성녀의 이름은?',
          text: '11번 문장은 시모네 마르티니 제단화의 오른쪽 성녀를 안사노의 어머니 마시마라고 해요. 이탈리아 문화재 목록도 이 성녀를 마시마로 보지만, 성녀의 발치에 ‘S(ANCTA) IULITTA’(성녀 율리타)라는 글씨가 있고 1458년 목록에는 ‘성녀 마르가리타’로 나온다고 함께 적어 두었어요. 우피치 미술관도 이 그림을 〈성녀 마르가리타와 성 안사노가 있는 수태고지〉라고 불러요. 이름은 달라도 같은 그림이에요.',
          en: 'Background note: the Italian heritage catalogue identifies the saint as Massima, but also records the inscription S(ANCTA) IULITTA at her feet and the name Saint Margaret in a 1458 inventory; the Uffizi titles the work “Annunciation with St Margaret and St Ansanus”.',
          src: [
            { label: '이탈리아 문화재 목록(이탈리아어)', href: 'https://sigecweb.beniculturali.it/sigec/item/print/ICCD15767446' },
            { label: '우피치 미술관(영어)', href: 'https://www.uffizi.it/en/artworks/annunciation-with-st-margaret-and-st-ansanus' }
          ]
        },
        {
          n: [13], title: '로렌체티 형제와 두 이름의 그림',
          text: '런던 내셔널 갤러리는 암브로조 로렌체티를 피에트로의 ‘아마도’ 동생이라고, 한발 물러서서 소개해요. 또 13번 문장의 〈성모의 정결례〉를 우피치 미술관은 〈성전 봉헌〉이라는 이름으로 소개해요. 두 이름은 누가복음 2:22–38의 같은 장면을 가리켜요. 마리아 쪽에서 보면 아이를 낳은 뒤 치르는 정결 예식이고, 아기 예수 쪽에서 보면 하나님께 드리는 봉헌이에요.',
          en: 'Background note: the National Gallery describes Ambrogio as “probably” Pietro’s brother, and the Uffizi titles Ambrogio’s panel “Presentation at the Temple”; both names refer to the same scene in Luke 2:22–38.',
          src: [
            { label: '런던 내셔널 갤러리(영어)', href: 'https://nationalgallery.org.uk/artists/ambrogio-lorenzetti' },
            { label: '우피치 미술관(영어)', href: 'https://www.uffizi.it/en/artworks/presentation-at-the-temple' },
            { label: '누가복음 2장(개역개정)', href: 'https://bible.bskorea.or.kr/bible/NKRV/LUK.2' }
          ]
        }
      ]
    }
  },

  verses: [
    { v: '28절', text: '은혜를 받은 자여 평안할지어다', go: [['simone', 6]] },
    { v: '29절', text: '놀라', go: [['simone', 6], ['rossetti', 9]] },
    { v: '30·31·35절', desc: '천사의 영대에 새긴 글귀', go: [['simone', 8]] },
    { v: '35절', text: '지극히 높으신 이의 능력이 너를 덮으시리니', go: [['rossetti', 7], ['lippi', 4]] },
    { v: '38절', text: '주의 여종이오니 말씀대로 내게 이루어지이다', go: [['lippi', 5], ['comparative', 4]] },
    { v: '함께 읽기 · 이사야 7:14', text: '보라 처녀가 잉태하여', go: [['simone', 7]], url: 'https://bible.bskorea.or.kr/bible/NKRV/ISA.7' }
  ],

  // 2026-12-14 · 지훈 님 요청 · VCS 검토용 영어(en)를 낱말마다 붙임 — 검토용 링크의 안내판에만 보인다
  glossary: [
    { t: '라파엘 전파', d: '1848년 영국에서 로세티 등이 만든 젊은 화가 모임이에요. 라파엘로 이전의 그림처럼 자연을 정직하게 그리자고 했어요.', en: 'Pre-Raphaelites: a group of young painters founded in England in 1848 by Rossetti and others, who wanted to paint nature honestly, as painters did before Raphael.' },
    { t: '영예의 휘장', d: '왕이나 성인 뒤에 드리워 그분을 높이던 천이에요.', en: 'Cloth of honour: a cloth hung behind a ruler or a saint to honour them.' },
    { t: '홑옷', d: '안감 없이 한 겹으로 지은 옷이에요.', en: 'Shift: a garment made of a single layer, without lining.' },
    { t: '시에나', d: '이탈리아 토스카나의 도시예요. 14세기에 금빛 바탕 그림으로 이름났어요.', en: 'Siena: a city in Tuscany, famous in the 14th century for gold-ground painting.' },
    { t: '케루빔과 세라핌', d: '하나님 곁을 지키는 천사들이에요. 개역개정 성경은 ‘그룹’과 ‘스랍’이라고 불러요(창 3:24, 사 6:2).', en: 'Cherubim and seraphim: angels who attend God; the Korean Bible used in churches calls them 그룹 and 스랍 (Gen 3:24, Isa 6:2).' },
    { t: '젯소', d: '그림 바탕에 바르는 석고 반죽이에요. 도드라진 무늬를 만들 때도 써요.', en: 'Gesso: a plaster paste used as a ground for painting, and also for raised decoration.' },
    { t: '제단화', d: '교회 제단 뒤나 위에 세우는 그림이에요.', en: 'Altarpiece: a painting set behind or above a church altar.' },
    { t: '타타르 비단', d: '몽골 제국을 거쳐 이탈리아로 들어온 귀한 비단이에요.', en: 'Tartar silk: precious silk that reached Italy by way of the Mongol Empire.' },
    { t: '금란', d: '금실을 섞어 짠 화려한 비단이에요.', en: 'Cloth of gold: rich silk woven with gold thread.' },
    { t: '달마티카', d: '집사(부제)가 예배 때 입는, 소매가 넓은 겉옷이에요.', en: 'Dalmatic: a wide-sleeved outer vestment worn by a deacon at worship.' },
    { t: '가르멜회', d: '중세에 갈멜산에서 시작된 수도회예요.', en: 'Carmelites: a religious order that began on Mount Carmel in the Middle Ages.' },
    { t: '닫힌 정원', d: '아가 4:12의 ‘잠근 동산’에서 온, 성모의 순결을 뜻하는 상징이에요.', en: 'Enclosed garden: a symbol of the Virgin’s purity, from the “garden locked” of the Song of Songs 4:12.' },
    { t: '메디치', d: '15세기 피렌체를 이끈 은행가 가문이에요.', en: 'Medici: the banking family that led 15th-century Florence.' },
    { t: '짝 그림', d: '둘이 한 쌍이 되도록 함께 그린 그림이에요.', en: 'Pendant: a painting made to form a pair with another.' },
    { t: '코스마스', d: '의사였던 성인으로, 메디치 가문의 수호성인이에요. 코시모 데 메디치의 이름이 이 성인에서 왔어요.', en: 'Cosmas: a physician saint, patron saint of the Medici; Cosimo de’ Medici was named after him.' },
    { t: '산티시마 안눈치아타', d: '피렌체의 성당이에요. 이름의 뜻은 ‘지극히 거룩한 수태고지’예요.', en: 'Santissima Annunziata: a church in Florence whose name means “Most Holy Annunciation”.' },
    { t: '프레스코', d: '마르지 않은 회벽에 물감이 스며들게 그리는 벽화예요.', en: 'Fresco: wall painting in which the paint soaks into wet plaster.' },
    { t: '보나벤투라', d: '13세기 프란치스코회 신학자예요.', en: 'Bonaventure: a 13th-century Franciscan theologian.' },
    { t: '성육신', d: '하나님의 아들이 사람의 몸을 입고 오신 일이에요.', en: 'Incarnation: the Son of God taking on a human body.' },
    { t: '묵주기도', d: '묵주 알을 하나씩 세며 기도문을 거듭 바치는 가톨릭 기도예요.', en: 'Rosary: a Catholic prayer in which prayers are repeated while counting beads.' },
    { t: '정결례', d: '아이를 낳은 어머니가 율법에 따라 치르던 정결 예식이에요(눅 2:22).', en: 'Purification: the rite a mother underwent after childbirth according to the Law (Luke 2:22).' },
    { t: '하늘의 여왕', d: '가톨릭 전통에서 성모를 높여 부르는 이름이에요.', en: 'Queen of Heaven: a title of honour for the Virgin in Catholic tradition.' }
  ],

  questions: [
    '마리아는 왜 몸을 움츠렸을까요?',
    '세 그림에서 천사와 마리아 사이의 거리는 어떻게 다른가요?',
    '세 그림 가운데 어느 마리아 곁에 앉아 보고 싶나요? 왜 그런가요?'
  ],
  questionsEn: [
    'Why might Mary be shrinking back?',
    'How does the distance between the angel and Mary differ in the three paintings?',
    'Beside which of the three Marys would you like to sit, and why?'
  ],
  course: { label: '질문 받기 연습실의 대림절 1주 과정에서 이어 보기', href: 'https://hunj08423-debug.github.io/hun/advent.html#week1' },

  // 2026-12-14 · 지훈 님 요청 · 'VCS에서 이어 보기': 수태고지 다음 장면들(누가복음 1–2장)과 성탄 묶음. thevcs.org에서 하나씩 열어 확인함
  more: {
    lead: {
      ko: '수태고지 다음 이야기도 VCS에서 그림과 해설로 만날 수 있어요. 모두 무료예요.',
      en: 'The story continues on the VCS, free of charge.'
    },
    next: [
      {
        ref: '누가복음 1:39–45', title: 'The Visitation: Quickening Creation', href: 'https://thevcs.org/visitation-quickening-creation',
        ko: '마리아가 엘리사벳을 찾아간 장면이에요. 14세기 키프로스의 벽화와 폰토르모, 엘 그레코의 그림을 함께 읽어요.',
        en: 'Mary visits Elizabeth: a 14th-century Cypriot wall painting, Pontormo and El Greco.'
      },
      {
        ref: '누가복음 1:46–56', title: 'Magnificat, The Song of Mary', href: 'https://thevcs.org/magnificat-song-mary',
        ko: '마리아의 노래예요. 프리다 칼로와 마크 퀸 같은 현대 작가의 작품도 함께 읽어요.',
        en: 'Mary’s song, with works including Frida Kahlo and Marc Quinn.'
      },
      {
        ref: '누가복음 2:7', title: 'Unto us a Child is Born', href: 'https://thevcs.org/unto-us-child-born', star: true,
        ko: '예수의 탄생이에요. 17세기 에티오피아의 벽화, 파울라 레고의 그림과 함께, 한국 화가 운보 김기창이 한국전쟁 중에 그린 〈예수의 생애〉 연작의 한 점을 읽어요.',
        en: 'The birth of Jesus, including a painting from the Korean artist Kim Ki-chang (Unbo)’s Life of Jesus series, made during the Korean War.'
      },
      {
        ref: '누가복음 2:8–20', title: 'The Adoration of the Shepherds', href: 'https://thevcs.org/adoration-shepherds',
        ko: '목자들이 아기 예수를 찾아온 장면이에요. 대영박물관과 런던 내셔널 갤러리의 관장을 지낸 닐 맥그리거(Neil MacGregor)가 해설을 썼어요.',
        en: 'The shepherds come to the child, with commentaries by Neil MacGregor, former Director of the British Museum and the National Gallery.'
      }
    ],
    series: {
      title: 'Christmas', href: 'https://thevcs.org/curated-commentaries/christmas',
      ko: 'VCS가 성탄을 주제로 해설 일곱 편을 골라 엮은 묶음이에요. 맨 처음에 이 페이지의 「하얀 수태고지」가 있어요.',
      en: 'A curated series of seven Christmas commentaries, beginning with “A White Annunciation”, translated on this page.'
    }
  }
};
