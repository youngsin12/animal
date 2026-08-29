/**
 * NPC Trading / Gifting System
 * Each NPC has preferred gifts and rewards. Friendship level increases per gift.
 */

export const NPC_TRADES = {
  Moru: {
    avatar: '🐻',
    wants: { fruit: 3 },
    reward: { wood: 5 },
    rewardLabel: '🪵 목재 ×5',
    lines: [
      '오! 과일을 가져왔구나? 목재 좀 나눠줄게!',
      '맛있는 과일 고마워! 좋은 목재를 챙겨 뒀어.',
      '과일 향이 참 좋아! 여기, 벌목한 나무야.'
    ],
    friendLines: [
      '또 선물이야? 정말 친한 친구가 됐네!',
      '네 덕분에 매일이 즐거워. 감사해!',
      '이 섬에서 가장 든든한 친구야!'
    ]
  },
  Rumi: {
    avatar: '🐰',
    wants: { fruit: 2 },
    reward: { fish: 3 },
    rewardLabel: '🐟 물고기 ×3',
    lines: [
      '우와, 과일 선물이야? 물고기를 나눠줄게!',
      '고마워! 해변에서 잡은 생선이야.',
      '과일 주스 만들어 먹을게! 대신 생선 받아!'
    ],
    friendLines: [
      '너만 보면 기분이 좋아져!',
      '우리 절친이 된 것 같아, 고마워!',
      '최고의 이웃이야. 진심으로!'
    ]
  },
  Nori: {
    avatar: '🐱',
    wants: { fish: 2 },
    reward: { fruit: 4 },
    rewardLabel: '🍎 과일 ×4',
    lines: [
      '물고기? 바로 내가 좋아하는 거! 과일 가져가.',
      '싱싱한 물고기 고마워! 과일 골라 가.',
      '낚시 실력이 대단해! 과일 보답이야.'
    ],
    friendLines: [
      '네 낚시 실력, 매번 놀라워!',
      '같이 낚시하면 정말 즐겁겠다!',
      '우리 이제 낚시 파트너야!'
    ]
  },
  Miro: {
    avatar: '🎵',
    wants: { fruit: 2, wood: 1 },
    reward: { bamboo: 3 },
    rewardLabel: '🎋 대나무 ×3',
    lines: [
      '과일과 목재? 악기 만드는 데 딱이야! 대나무 가져가.',
      '영감을 주는 선물이군! 대나무로 보답할게.',
      '고마워, 이걸로 마림바를 만들 거야!'
    ],
    friendLines: [
      '자네 센스가 참 좋아. 느긋하게 한 곡 들려줄게.',
      '진정한 예술적 교감이야!',
      '이 섬의 뮤즈가 바로 자네군.'
    ]
  },
  Wolfgang: {
    avatar: '🐺',
    wants: { wood: 3 },
    reward: { fish: 4 },
    rewardLabel: '🐟 물고기 ×4',
    lines: [
      '목재를 가져왔군. 쓸만하네. 물고기 가져가라.',
      '후후, 좋은 나무야. 잡아 둔 생선이다.',
      '자네 덕에 작업이 수월해졌군. 보답이야.'
    ],
    friendLines: [
      '꽤 마음에 드는 녀석이군. 후후.',
      '내가 누군가를 신뢰하다니… 드문 일이야.',
      '이 섬에서 자네만큼 괜찮은 이웃은 없어.'
    ]
  },
  Panda: {
    avatar: '🐼',
    wants: { bamboo: 2 },
    reward: { fruit: 3, wood: 2 },
    rewardLabel: '🍎 과일 ×3 + 🪵 목재 ×2',
    lines: [
      '대나무 선물이라니! 과일이랑 목재 드릴게요!',
      '감사해요! 대나무로 멋진 걸 만들 거예요!',
      '대나무 향이 정말 좋아요! 여기, 보답이에요.'
    ],
    friendLines: [
      '이제 우리 대나무 가족이에요!',
      '최고의 이웃이에요, 정말 고마워요!',
      '대나무 숲에서 차 한 잔 해요, 우리 사이니까!'
    ]
  }
};
