/* ------------------------------------------------------------
 * 사이트의 모든 텍스트·이미지 경로 (예전 people.json 과 내용 동일)
 * index.html 을 더블클릭해도 열리도록 .js 로 바꿨습니다.
 * 편집 규칙은 JSON 과 똑같아요: 따옴표 "" 와 쉼표 , 만 조심하세요.
 * 맨 앞의 'window.PEOPLE_DATA =' 와 맨 끝의 ';' 는 지우지 마세요.
 * ---------------------------------------------------------- */
window.PEOPLE_DATA = {
  "_readme": "모든 텍스트는 더미입니다. 내용만 바꾸면 사이트에 반영됩니다. 이미지 경로는 GitHub Pages 하위 경로에서도 동작하도록 '/'로 시작하지 않는 상대경로로 적어주세요. 파일이 없으면 자동으로 placeholder 박스가 보입니다. 텍스트 안의 {STUDIO}는 js/config.js의 스튜디오 이름으로 치환됩니다.",

  "opening": {
    "_note": "첫 화면 알림. 처음 하나는 바로 뜨고, 나머지는 가만히 있으면 1초 간격으로 점점 빨라지며 저절로 쌓임(스크롤해도 진행). 다 쌓이면 확인창에서 멈추고 예를 눌러야 넘어감. 위에서부터 순서대로.",
    "_types": "type: message(메시지) / call(부재중 전화). repeat: 같은 알림을 몇 통 연달아(도로로록) 쌓을지. repeat 묶음은 스크롤 한 번에 한꺼번에 뜸.",
    "notifications": [
      { "type": "message", "sender": "A사 담당자", "text": "얼마나 하셨어요?" },
      { "type": "call",    "sender": "A사 담당자", "text": "부재중 전화" },
      { "type": "message", "sender": "B사 담당자", "text": "레퍼런스 대체 뭘 보신 거예요?" },
      { "type": "call",    "sender": "대표님",     "text": "부재중 전화", "repeat": 10 },
      { "type": "message", "sender": "C사 담당자", "text": "아 그냥 시키는 것만 하세요" },
      { "type": "call",    "sender": "B사 담당자", "text": "부재중 전화" },
      { "type": "message", "sender": "A사 담당자", "text": "오늘 안으로 가능할까요?" },
      { "type": "call",    "sender": "대표님",     "text": "부재중 전화", "repeat": 3 },
      { "type": "message", "sender": "D사 담당자", "text": "주무세요?" }
    ],
    "dialog": {
      "_note": "알림이 다 쌓이고 나면 알림이 사라지면서 뜨는 macOS 확인창. '예'를 누르면 다음 이야기(만화 인트로)로, '아니오'는 창이 흔들리기만 함.",
      "title": "끊임없는 알람,",
      "body": "외주 스튜디오가 겪은 갑질을 알아보시겠습니까?",
      "no": "아니오",
      "yes": "예"
    }
  },

  "chat": {
    "_note": "확인창에서 '예'를 누르면 나오는 메시지 대화. 독자 = 을(디자이너). me: 내가 보냄(오른쪽 파랑) / them: 담당자(왼쪽 회색) / time: 가운데 날짜·시간 / system: 매너콜·부재중 같은 회색 안내 문자(첫 줄 굵게, 줄바꿈은 \\n) / read: 바로 위 내 메시지 아래 '읽음'. 스크롤 한 번에 한 줄씩. 아래 대화는 전부 더미(예시)이니 실제 인터뷰 내용으로 바꿔주세요.",
    "contact": "A사 담당자",
    "items": [
      { "type": "time", "text": "2월 9일 (월) 오후 7:33" },
      { "type": "them", "text": "시안 확인했습니다~" },
      { "type": "them", "text": "근데 저희가 생각한 느낌이랑은 좀 달라서요" },
      { "type": "me",   "text": "어떤 부분이 다르게 느껴지셨을까요?" },
      { "type": "them", "text": "음 그냥 전체적으로요? 좀 더 아련한데 세게요" },
      { "type": "me",   "text": "넵! 수정해서 다시 드리겠습니다" },
      { "type": "time", "text": "2월 10일 (화) 오전 2:13" },
      { "type": "system", "text": "★ 부재중 전화 ★\n대표님\n02/10 오전 02:13" },
      { "type": "them", "text": "주무세요?" },
      { "type": "them", "text": "내일 오전 회의 전까지 하나만 더 받아볼 수 있을까요" },
      { "type": "me",   "text": "네 가능합니다" },
      { "type": "read" },
      { "type": "time", "text": "2월 12일 (목) 오후 11:48" },
      { "type": "them", "text": "얼마나 하셨어요?" },
      { "type": "them", "text": "레퍼런스 대체 뭘 보신 거예요?" },
      { "type": "me",   "text": "보내주신 무드보드 기준으로 잡았습니다…" },
      { "type": "them", "text": "아 그냥 시키는 것만 하세요" },
      { "type": "them", "text": "1차 시안으로 가시죠" },
      { "type": "me",   "text": "1차 시안이요…?" },
      { "type": "me",   "text": "알겠습니다 정리해서 보내드릴게요" },
      { "type": "them", "text": "아 그리고 이번 건 크레딧은 따로 안 들어가요" },
      { "type": "me",   "text": "넵" },
      { "type": "read" }
    ],
    "next": "계속 →"
  },

  "intro": {
    "kicker": "PROLOGUE",
    "title": "새벽, 스튜디오",
    "panels": [
      { "src": "assets/comic/01.png", "label": "COMIC 01", "ratio": "4/3", "caption": "01:58. 사무실 불은 내 자리만 켜져 있다." },
      { "src": "assets/comic/02.png", "label": "COMIC 02", "ratio": "4/3", "caption": "02:13. 모니터 속 앨범 커버. 오늘만 네 번째 시안." },
      { "src": "assets/comic/03.png", "label": "COMIC 03", "ratio": "1/1", "caption": "02:30. 식은 커피, 손목 보호대. 저장 버튼을 또 누른다." },
      { "src": "assets/comic/04.png", "label": "COMIC 04", "ratio": "4/3", "caption": "02:46. 메신저의 ‘1’이 사라졌다. 읽었다는 뜻이다." },
      { "src": "assets/comic/05.png", "label": "COMIC 05", "ratio": "3/4", "caption": "02:47. 책상 위 휴대폰이 진동하기 시작한다." }
    ],
    "endTime": "02:47",
    "endText": "전화가 온다."
  },

  "call": {
    "time": "02:47",
    "caller": "A사 담당자",
    "subtitle": "휴대전화",
    "sliderLabel": "밀어서 사연보기"
  },

  "people": [
    {
      "id": "01",
      "project": "아이돌 미니앨범 BI 및 피지컬 디자인",
      "type": "무한 수정",
      "client": "A사",
      "year": 2025,
      "hoverQuote": "“이거 그냥 느낌만 좀 바꿔주세요.” 그게 열네 번째였어요.",
      "interviewee": "디자이너 A (가명)",
      "testimony": [
        { "from": "note", "text": "2025. 03 — 2025. 06 · 수정 요청 총 14회" },
        { "from": "q", "text": "처음 수정 요청은 어떤 내용이었어요?" },
        { "from": "a", "text": "로고 자간을 조금만 줄여달라고요. 그건 괜찮았어요. 첫 번째였으니까." },
        { "from": "a", "text": "그다음부터는 피드백이 전부 ‘느낌’이었어요. 좀 더 아련하게, 근데 세게. 그런 거요." },
        { "from": "q", "text": "몇 번째쯤 이상하다고 느꼈어요?" },
        { "from": "a", "text": "일곱 번째에 1차 시안으로 돌아가자고 하더라고요. 그때 웃음이 났어요." },
        { "from": "a", "text": "“이거 그냥 느낌만 좀 바꿔주세요.” 그게 열네 번째였어요." },
        { "from": "a", "text": "계약서에는 수정 3회라고 적혀 있었어요. 아무도 그 얘기는 안 했어요. 저도요." }
      ],
      "gallery": [
        { "layout": 1, "items": [ { "src": "assets/people/01/01.png", "label": "WORK 01", "ratio": "16/9", "caption": "최종 납품 커버" } ] },
        { "layout": 3, "items": [
          { "src": "assets/people/01/02.png", "label": "COMIC 01", "ratio": "3/4" },
          { "src": "assets/people/01/03.png", "label": "COMIC 02", "ratio": "3/4" },
          { "src": "assets/people/01/04.png", "label": "COMIC 03", "ratio": "3/4" }
        ] },
        { "layout": 1, "items": [ { "src": "assets/people/01/05.png", "label": "WORK 02", "ratio": "21/9", "caption": "시안 v1 — v14" } ] },
        { "layout": 2, "items": [
          { "src": "assets/people/01/06.png", "label": "WORK 03", "ratio": "4/5" },
          { "src": "assets/people/01/07.png", "label": "COMIC 04", "ratio": "4/5" }
        ] }
      ]
    },
    {
      "id": "02",
      "project": "콘서트 MD 그래픽",
      "type": "크레딧 누락",
      "client": "B사",
      "year": 2025,
      "hoverQuote": "“크레딧은 다음에 꼭 넣어드릴게요.” 다음은 없었어요.",
      "interviewee": "디자이너 B (가명)",
      "testimony": [
        { "from": "q", "text": "MD가 나온 걸 처음 본 건 어디서였어요?" },
        { "from": "a", "text": "팬들이 올린 언박싱 영상이요. 제가 그린 그래픽이 티셔츠에 있었어요." },
        { "from": "a", "text": "택에도, 공지에도, 상세페이지에도 제 이름은 없었어요. 스튜디오 이름도요." },
        { "from": "q", "text": "따로 문의해봤어요?" },
        { "from": "a", "text": "“크레딧은 다음에 꼭 넣어드릴게요.” 다음은 없었어요." },
        { "from": "a", "text": "포트폴리오에 올려도 되냐고 물었더니 비공개 계약이라 안 된대요. 그런 계약서는 받은 적이 없어요." },
        { "from": "a", "text": "제가 만든 걸 제가 만들었다고 말할 수가 없는 거예요." }
      ],
      "gallery": [
        { "layout": 1, "items": [ { "src": "assets/people/02/01.png", "label": "WORK 01", "ratio": "16/9" } ] },
        { "layout": 3, "items": [
          { "src": "assets/people/02/02.png", "label": "COMIC 01", "ratio": "3/4" },
          { "src": "assets/people/02/03.png", "label": "WORK 02", "ratio": "3/4" },
          { "src": "assets/people/02/04.png", "label": "COMIC 02", "ratio": "3/4" }
        ] },
        { "layout": 1, "items": [ { "src": "assets/people/02/05.png", "label": "WORK 03", "ratio": "21/9", "caption": "택 — 이름 없음" } ] },
        { "layout": 2, "items": [
          { "src": "assets/people/02/06.png", "label": "COMIC 03", "ratio": "4/5" },
          { "src": "assets/people/02/07.png", "label": "WORK 04", "ratio": "4/5" }
        ] }
      ]
    },
    {
      "id": "03",
      "project": "티저 포스터 시리즈",
      "type": "새벽 연락",
      "client": "C사",
      "year": 2024,
      "hoverQuote": "새벽 3시 12분, “주무세요? 아니시죠?”",
      "interviewee": "디자이너 C (가명)",
      "testimony": [
        { "from": "note", "text": "03:12 · 카카오톡 1건" },
        { "from": "a", "text": "새벽 3시 12분에 “주무세요? 아니시죠?”라고 왔어요." },
        { "from": "q", "text": "답장했어요?" },
        { "from": "a", "text": "했죠. 안 하면 아침에 ‘연락이 안 돼서 일정이 밀렸다’고 하니까요." },
        { "from": "a", "text": "티저가 닷새 연속 공개라 매일 새벽에 내일 것 수정이 들어왔어요. 정확히는 오늘 것이요." },
        { "from": "a", "text": "한 달 동안 휴대폰을 무음으로 해본 적이 없어요. 지금도 진동이 오면 심장이 먼저 뛰어요." },
        { "from": "q", "text": "담당자도 같은 시간에 깨어 있었던 거잖아요." },
        { "from": "a", "text": "네. 그래서 더 화를 못 냈어요. 다들 그렇게 일한다고 하니까." }
      ],
      "gallery": [
        { "layout": 1, "items": [ { "src": "assets/people/03/01.png", "label": "WORK 01", "ratio": "16/9" } ] },
        { "layout": 3, "items": [
          { "src": "assets/people/03/02.png", "label": "TEASER D-5", "ratio": "2/3" },
          { "src": "assets/people/03/03.png", "label": "TEASER D-4", "ratio": "2/3" },
          { "src": "assets/people/03/04.png", "label": "TEASER D-3", "ratio": "2/3" }
        ] },
        { "layout": 1, "items": [ { "src": "assets/people/03/05.png", "label": "COMIC 01", "ratio": "21/9", "caption": "03:12" } ] },
        { "layout": 2, "items": [
          { "src": "assets/people/03/06.png", "label": "TEASER D-2", "ratio": "2/3" },
          { "src": "assets/people/03/07.png", "label": "TEASER D-1", "ratio": "2/3" }
        ] }
      ]
    },
    {
      "id": "04",
      "project": "앨범 로고 리뉴얼",
      "type": "대금 지연",
      "client": "D사",
      "year": 2024,
      "hoverQuote": "“정산은 다음 달 말에 일괄로 들어가요.” 그게 일곱 달 전이에요.",
      "interviewee": "디자이너 D (가명)",
      "testimony": [
        { "from": "a", "text": "납품은 9월이었어요. 입금은… 아직 일부만 들어왔어요." },
        { "from": "a", "text": "“정산은 다음 달 말에 일괄로 들어가요.” 그게 일곱 달 전이에요." },
        { "from": "q", "text": "계약서는 있었어요?" },
        { "from": "a", "text": "메일로 견적서를 주고받은 게 전부예요. 그게 계약이라고 생각했어요." },
        { "from": "a", "text": "독촉 메일을 쓸 때마다 열 번은 고쳐 써요. 너무 세 보이면 다음 일이 끊기니까." },
        { "from": "a", "text": "로고는 이미 앨범에도, 음원 사이트에도, 광고판에도 걸려 있어요. 돈만 안 들어왔어요." },
        { "from": "note", "text": "미지급 잔금 · 견적가의 60%" }
      ],
      "gallery": [
        { "layout": 1, "items": [ { "src": "assets/people/04/01.png", "label": "WORK 01", "ratio": "16/9" } ] },
        { "layout": 3, "items": [
          { "src": "assets/people/04/02.png", "label": "LOGO A", "ratio": "1/1" },
          { "src": "assets/people/04/03.png", "label": "LOGO B", "ratio": "1/1" },
          { "src": "assets/people/04/04.png", "label": "LOGO C", "ratio": "1/1" }
        ] },
        { "layout": 1, "items": [ { "src": "assets/people/04/05.png", "label": "COMIC 01", "ratio": "21/9", "caption": "입금 내역 0원" } ] },
        { "layout": 2, "items": [
          { "src": "assets/people/04/06.png", "label": "WORK 02", "ratio": "4/5" },
          { "src": "assets/people/04/07.png", "label": "COMIC 02", "ratio": "4/5" }
        ] }
      ]
    }
  ],

  "delivery": {
    "folder": "납품_최종",
    "note": "파일을 클릭하세요.",
    "files": [
      { "name": "최종.ai", "date": "2025. 3. 14. 오후 6:02", "size": "38.1MB", "testimony": "처음엔 정말 최종인 줄 알았어요." },
      { "name": "최종_수정.ai", "date": "2025. 3. 17. 오후 11:40", "size": "38.4MB" },
      { "name": "최종_수정2.ai", "date": "2025. 3. 19. 오전 1:15", "size": "39.0MB", "testimony": "파일명에 ‘수정’이 붙는 순간부터 숫자 세는 걸 그만뒀어요." },
      { "name": "최종_수정2_반영.ai", "date": "2025. 3. 22. 오전 2:47", "size": "39.2MB" },
      { "name": "최종_찐최종.ai", "date": "2025. 3. 28. 오전 3:31", "size": "41.7MB" },
      { "name": "최종_진짜최종.ai", "date": "2025. 4. 2. 오전 4:05", "size": "41.9MB", "testimony": "‘진짜’라는 단어는 제가 붙였어요. 저한테 하는 말이었어요." },
      { "name": "최종_진짜최종_v2.ai", "date": "2025. 4. 5. 오전 1:58", "size": "42.0MB" },
      { "name": "최종_진짜최종_v5.ai", "date": "2025. 4. 19. 오전 2:20", "size": "44.6MB" },
      { "name": "최종_진짜최종_v8.ai", "date": "2025. 5. 3. 오전 3:12", "size": "45.3MB" },
      { "name": "최종_진짜최종_v11.ai", "date": "2025. 5. 26. 오전 2:09", "size": "46.8MB" },
      { "name": "최종_진짜최종_v12.ai", "date": "2025. 6. 2. 오전 2:47", "size": "47.2MB", "testimony": "v12를 보내고 30분 뒤에 ‘1번 시안이 제일 나은 것 같아요’라는 답이 왔어요." },
      { "name": "최종_진짜최종_v12_컨펌.ai", "date": "2025. 6. 3. 오전 5:30", "size": "47.2MB", "testimony": "파일명에 ‘컨펌’이라고 써놓고, 한 번 더 수정을 받았어요." },
      { "name": "1차시안.ai", "date": "2025. 3. 10. 오후 4:12", "size": "36.9MB", "testimony": "결국 납품된 건 이 파일이에요." }
    ]
  },

  "info": {
    "about": "{STUDIO}는 존재하지 않는 디자인 스튜디오입니다.\n\n이 사이트는 외주 디자인 스튜디오 종사자들이 겪은 갑질을 직접 취재한 인터랙션 저널입니다. 매끈한 포트폴리오의 문법을 빌려, 완성된 결과물 뒤에 지워진 과정과 사람을 기록합니다.",
    "method": [
      "외주 디자인 종사자 4명 심층 인터뷰",
      "인터뷰이·클라이언트 전원 익명 처리 (A–D사)",
      "증언은 당사자 확인을 거쳐 일부 축약",
      "만화는 증언을 바탕으로 재구성"
    ],
    "reporter": [
      { "name": "기자 이름", "dept": "○○대학교 시각디자인학과" }
    ],
    "contact": [
      { "label": "EMAIL", "text": "email@example.com", "href": "mailto:email@example.com" },
      { "label": "INSTAGRAM", "text": "@instagram", "href": "https://instagram.com/" }
    ]
  }
};
