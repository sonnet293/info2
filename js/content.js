/**
 * 게임 룰 콘텐츠 정의 파일
 *
 * 각 챕터는 아래 형태의 객체입니다.
 *   { id, title, blocks: [ ...블록 ] }
 *
 * 블록 타입 목록:
 *   { type: 'heading', text }                          하위 소제목
 *   { type: 'paragraph', text }                         일반 문단 (문단 안에서 <strong>, <em> 태그로 볼드/강조 가능)
 *   { type: 'list', ordered, items }                    불릿(또는 번호) 목록. items 각 항목도 <strong> 사용 가능
 *   { type: 'table', headers, rows }                    표
 *   { type: 'quote', text, cite }                       인용구. cite는 선택 사항(출처/참고 표기)
 *   { type: 'note', text }                               강조 박스(팁/주의)
 *
 * id는 URL 해시(#/id)로 사용되므로 영문/숫자/하이픈으로만 구성하세요.
 * 새 챕터를 추가하려면 아래 배열에 객체를 하나 더 넣으면 목차/이전·다음 이동에 자동 반영됩니다.
 */

const CHAPTERS = [
  {
    id: "intro",
    title: "게임 소개",
    blocks: [
      {
        type: "paragraph",
        text: "이 문서는 <strong>노바 택틱스(Nova Tactics)</strong>의 공식 룰 가이드입니다. 2~4인이 즐기는 카드 기반 전략 게임으로, 한 판에 <strong>20~30분</strong>이 소요됩니다."
      },
      {
        type: "paragraph",
        text: "플레이어는 각자의 진영을 이끌며 자원을 모으고 유닛 카드를 배치해 상대의 본진을 먼저 함락시키는 것을 목표로 합니다."
      },
      {
        type: "note",
        text: "이 페이지는 예시 콘텐츠입니다. <code>js/content.js</code>의 CHAPTERS 배열을 수정해 실제 게임 룰로 교체하세요."
      }
    ]
  },
  {
    id: "components",
    title: "구성물",
    blocks: [
      { type: "heading", text: "상자 구성물" },
      {
        type: "list",
        ordered: false,
        items: [
          "유닛 카드 <strong>60장</strong>",
          "자원 토큰 <strong>100개</strong> (에너지 60 / 물자 40)",
          "본진 보드 4장",
          "주사위 2개",
          "선공 마커 1개"
        ]
      },
      { type: "heading", text: "카드 구성 요약" },
      {
        type: "table",
        headers: ["카드 종류", "수량", "비용", "특징"],
        rows: [
          ["기본 유닛", "24장", "1~2 에너지", "공격력이 낮지만 초반 운용에 유리"],
          ["정예 유닛", "18장", "3~4 에너지", "특수 능력 보유"],
          ["지휘관", "8장", "5 에너지", "게임당 1장만 배치 가능"],
          ["전술 카드", "10장", "1~3 물자", "즉시 효과, 손패에서 사용 후 버림"]
        ]
      }
    ]
  },
  {
    id: "setup",
    title: "게임 준비",
    blocks: [
      {
        type: "list",
        ordered: true,
        items: [
          "각 플레이어는 본진 보드를 1장씩 받아 앞에 놓습니다.",
          "유닛 카드 덱을 섞어 각자 <strong>5장</strong>씩 나눠줍니다.",
          "에너지 토큰 <strong>3개</strong>, 물자 토큰 <strong>2개</strong>를 시작 자원으로 지급합니다.",
          "주사위를 굴려 가장 높은 눈이 나온 사람이 선공을 가져갑니다."
        ]
      },
      {
        type: "quote",
        text: "처음 플레이하는 그룹이라면 정예 유닛과 전술 카드를 덱에서 제외하고, 기본 유닛만으로 한 판 진행해 보는 것을 추천합니다.",
        cite: "룰북 부록 A – 입문자 변형 규칙"
      }
    ]
  },
  {
    id: "turn",
    title: "턴 진행",
    blocks: [
      {
        type: "paragraph",
        text: "매 턴은 아래 네 단계를 순서대로 진행합니다. 한 단계를 완전히 마친 뒤에만 다음 단계로 넘어갈 수 있습니다."
      },
      {
        type: "table",
        headers: ["단계", "이름", "설명"],
        rows: [
          ["1", "자원 단계", "에너지 +2, 물자 +1을 획득합니다."],
          ["2", "배치 단계", "손에서 카드를 내 본진 주변에 배치합니다."],
          ["3", "전투 단계", "배치된 유닛으로 상대를 공격합니다."],
          ["4", "정리 단계", "손패를 최대 <strong>7장</strong>까지 유지하도록 버립니다."]
        ]
      },
      {
        type: "note",
        text: "전투 단계에서 유닛은 <strong>같은 턴에 배치 즉시 공격할 수 없습니다.</strong> (소환 후유증 규칙)"
      }
    ]
  },
  {
    id: "combat",
    title: "전투 규칙",
    blocks: [
      {
        type: "paragraph",
        text: "공격하는 유닛은 상대 유닛 하나를 지정하거나, 상대 유닛이 하나도 없다면 본진을 직접 공격할 수 있습니다."
      },
      {
        type: "list",
        ordered: false,
        items: [
          "공격력이 방어력보다 <strong>높으면</strong> 방어 유닛이 파괴됩니다.",
          "공격력과 방어력이 <strong>같으면</strong> 양쪽 모두 파괴됩니다.",
          "공격력이 <strong>낮으면</strong> 공격 유닛만 파괴됩니다."
        ]
      },
      {
        type: "quote",
        text: "본진 체력이 0이 되는 순간 게임이 즉시 종료됩니다. 동시에 0이 되면 무승부로 처리합니다."
      }
    ]
  },
  {
    id: "victory",
    title: "승리 조건",
    blocks: [
      {
        type: "list",
        ordered: false,
        items: [
          "상대 본진의 체력을 <strong>0</strong>으로 만들면 즉시 승리합니다.",
          "상대가 자원 단계 시작 시 뽑을 카드가 없으면 그 즉시 패배합니다.",
          "10턴이 지나도 승부가 나지 않으면 본진 체력이 더 높은 쪽이 승리합니다."
        ]
      }
    ]
  },
  {
    id: "faq",
    title: "자주 묻는 질문",
    blocks: [
      { type: "heading", text: "Q. 전술 카드는 상대 턴에도 사용할 수 있나요?" },
      { type: "paragraph", text: "아니요, 전술 카드는 본인의 <strong>배치 단계</strong>에만 사용할 수 있습니다." },
      { type: "heading", text: "Q. 자원 토큰이 부족하면 어떻게 하나요?" },
      { type: "paragraph", text: "공용 토큰이 소진된 경우 아무 물건으로나 대체하여 사용하셔도 무방합니다." },
      {
        type: "note",
        text: "추가 질문은 커뮤니티 Q&A 채널에 남겨주세요."
      }
    ]
  }
];
