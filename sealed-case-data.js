export const records = {
  report: {
    title: '사고 종결서', type: '공식 기록', date: '2024.11.04',
    text: '방화문 사슬을 풀러 내려갔던 정우를 00:26에 지하 설비 전실 문 뒤에서 발견. 연기 흡입으로 사망. 조사 요약에는 「누전 후 자동 격리. 외부 인원 개입 없음」이라고 적혀 있다.\n\n서하는 ‘외부 인원’에 밑줄을 그었다. 사람이 직접 문을 열 수 있었는지부터 확인할 필요가 있었다.',
  },
  door: {
    title: '전실 양면 사진', type: '현장', date: '2024.11.04',
    text: '사진 속 문은 2023년 화재의 피난문과 다른, 설비 전실의 격리문이다. 안쪽 손잡이는 철거 공사 때 제거됐다. 바깥쪽에는 비상 개방 손잡이가 남아 있다.\n\n안쪽 사진에는 벽 가까이에 웅크린 자국이 있고, 바깥쪽 사진에는 비상 손잡이의 봉인지가 뜯긴 흔적이 없다. 누군가 열 수 있는 쪽에 있었는지가 중요하다.',
  },
  mijeong: {
    title: '미정의 초동 진술', type: '증언', date: '2024.11.04',
    text: '서하: “문이 닫히기 전에 소리가 났다고 적혀 있어요. 어떤 소리였어요?”\n\n미정: “00:16에 경보가 울렸어. 출동 전화에 시각을 불러 주고 있는데, 3분쯤 지나 문이 닫히는 소리가 났지. 처음엔 경보가 문을 닫은 줄 알았어. 정우 씨가 안에 있는 건 그 뒤에 알았고.”\n\n서하: “닫히는 소리만 들으신 거죠?”\n\n미정: “응. 누가 닫았는지는 못 봤어. 그건 내 이름으로 쓰면 안 돼.”',
  },
  log: {
    title: '제어기 원본 출력', type: '장치 기록', date: '2024.11.04',
    text: '00:16  연기 경보 수신. 자동 폐쇄 보류.\n00:17  바깥 조작반에서 경보 확인.\n00:19  바깥 조작반에서 수동 폐쇄.\n00:26  구조대가 현장에서 강제 개방.\n\n출력 원본은 조작의 종류를 남긴다. 조작한 사람의 이름은 적히지 않는다. 원본 여백에는 봉인기록 번호 R-24가 찍혀 있다.',
  },
  dohyun: {
    title: '도현에게 확인한 장치 기록', type: '증언', date: '2026.11.03',
    text: '서하: “00:19의 수동 폐쇄가 화재 때문에 자동으로 찍힐 수도 있어요?”\n\n도현: “자동 격리라면 그 줄에는 ‘자동’이 찍힙니다. 원본에서 바깥 조작반으로 돼 있으면 현장에서 누른 겁니다. 당시 저는 철거 외곽에 있었어요. 제 말은 장치가 어떻게 기록하는지까지만 쓰세요.”\n\n서하: “그럼 원격 명령을 보낸 사람을 찾을 일이 아니네요. 현장에 누가 있었는지 확인해야겠어요.”',
  },
  movement: {
    title: '외부 출입 대조표', type: '기록 대조', date: '2024.11.04',
    text: '00:12 정우 입실. 회수품 칸에는 「원본 장부」.\n00:17 해린의 비상 열쇠로 바깥 조작반 구역 출입. 이후 구조대 도착 전까지 추가 출입 기록 없음.\n\n출입 기록만으로는 누른 손을 증명할 수 없다. 서하는 그 2분 사이에 녹음된 비상 내선을 찾았다.',
  },
  audio: {
    title: '비상 내선 R-24', type: '녹취', date: '2024.11.04',
    text: '00:18.\n정우: “해린 씨, 안에 연기가 차요. 밖에서 열어 줘요.”\n해린: “지금 장부 들고 나올 거죠?”\n정우: “두고 갈 테니까 먼저 문 좀 열어요.”\n\n00:19. 금속음.\n해린: “제가 닫았어요. 장부 두겠다는 말, 한 번 더 듣고 열게요.”\n\n이후 정우의 대답은 없다. 조작 기록에도 구조대가 올 때까지 개방이 없다.',
  },
  deletion: {
    title: '종결서 수정 이력', type: '원본·공개본 대조', date: '2024.11.05',
    text: '원본 「경보 확인 뒤 수동 폐쇄」 → 공개본 「누전 후 자동 격리」.\n공개본에서 삭제한 첨부자료 「비상 내선 R-24」.\n\n수정 승인란에는 해린의 이름이 있다. 이 기록은 사망 당시 조작과 별개로, 다음 날 무엇이 기록에서 사라졌는지를 보여 준다.',
  },
};

export const incidentSequence = [
  ['close', '바깥 조작반의 수동 폐쇄'],
  ['rescue', '구조대의 강제 개방'],
  ['confirm', '바깥 조작반에서 경보 확인'],
  ['alarm', '연기 경보 수신'],
];

export const phases = [
  {
    title: '닫힘의 순서',
    prompt: '경보와 문이 닫힌 시각을 맞춰 보세요. 공식 종결서의 설명과 충돌하는 기록은 무엇인가요?',
    evidence: ['report', 'door', 'mijeong', 'log'],
    claims: [
      ['auto', '경보가 울리자 자동으로 문이 닫혔다'],
      ['manual', '경보를 확인한 뒤, 바깥에서 문을 닫았다'],
      ['inside', '정우가 전실 안에서 스스로 문을 잠갔다'],
    ],
    answer: ['manual', 'log'],
    hint: '출력 원본에서 00:16, 00:17, 00:19를 분리해서 읽어 보세요. 증언이 말하는 순서와 기록이 말하는 조작 방식도 구분해야 합니다.',
    result: '경보와 폐쇄 사이에 3분이 있었다. 자동 격리는 보류됐고, 바깥 조작반에서 수동 명령을 보냈다.',
  },
  {
    title: '문 바깥의 사람',
    prompt: '조작반 구역에 들어갔다는 사실과 실제로 문을 닫았다는 사실을 구분하세요. 누가 어떤 기록에서 자신의 조작을 인정하나요?',
    evidence: ['dohyun', 'movement', 'audio'],
    claims: [
      ['dohyun', '장치를 아는 도현이 멀리서 닫았다'],
      ['mijeong', '문소리를 들은 미정이 현장에서 닫았다'],
      ['haerin', '해린이 정우의 구조 요청을 듣고도 문을 닫았다'],
    ],
    answer: ['haerin', 'audio'],
    hint: '출입표는 현장에 들어갈 수 있었음을 보여 줍니다. 내선의 금속음 바로 앞과 뒤에 누가 무엇을 말했는지 확인하세요.',
    result: '해린은 연기와 구조 요청을 알았다. 장부를 돌려받기 위해 직접 닫았다고 내선에서 말했다.',
  },
  {
    title: '사고가 된 기록',
    prompt: '사망 뒤에 무엇을 지웠는지 입증하세요. 당시의 행위와 이튿날의 은폐는 별개의 증거로 남습니다.',
    evidence: ['deletion'],
    claims: [
      ['error', '원본 시간이 틀려서 종결서를 정정했다'],
      ['cover', '수동 조작을 자동으로 바꾸고 내선 녹취를 뺐다'],
      ['destroy', '장부를 없앴다는 사실이 기록으로 확인된다'],
    ],
    answer: ['cover', 'deletion'],
    hint: '시각이 달라졌는지, 조작 방식과 첨부자료가 달라졌는지 공개본과 원본을 비교하세요.',
    result: '이튿날 해린은 공개본에서 자기 조작을 자동 폐쇄로 바꾸고, 구조 요청과 답변이 담긴 녹취를 뺐다.',
  },
];

export function freshCase() {
  return {phase: 0, read: [], filed: false};
}

export function restoreCase(raw) {
  try {
    const saved = JSON.parse(raw);
    if (!Number.isInteger(saved.phase) || saved.phase < 0 || saved.phase > phases.length
      || !Array.isArray(saved.read) || saved.read.some(id => !Object.hasOwn(records, id))) return freshCase();
    const available = phases.slice(0, saved.phase + 1).flatMap(phase => phase.evidence);
    const read = [...new Set(saved.read.filter(id => available.includes(id)))];
    if (phases.slice(0, saved.phase).some(phase => phase.evidence.some(id => !read.includes(id)))) return freshCase();
    return {phase: saved.phase, read, filed: saved.phase === phases.length && saved.filed === true};
  } catch {
    return freshCase();
  }
}

export function reviewCase(state, claim, exhibit, sequence = []) {
  const phase = phases[state.phase];
  if (!phase || phase.evidence.some(id => !state.read.includes(id))) return {ok: false, message: '이번 단계의 자료를 먼저 모두 열람하세요.'};
  if (state.phase === 0 && sequence.join(',') !== 'alarm,confirm,close,rescue') {
    return {ok: false, message: '경보 수신부터 구조대가 문을 열 때까지, 네 사건을 일어난 순서대로 놓아 보세요.'};
  }
  if (claim !== phase.answer[0] || exhibit !== phase.answer[1]) return {ok: false, message: phase.hint};
  return {ok: true, message: phase.result};
}
