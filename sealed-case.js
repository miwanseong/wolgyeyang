import {incidentSequence, phases, records, restoreCase, reviewCase} from './sealed-case-data.js?v=646bfeadd1a6';

const get = id => document.getElementById(id);
const key = 'janryu-sealed-case-r24';
let raw;
try { raw = localStorage.getItem(key); } catch {}
const state = restoreCase(raw);
let accepted = false;
let activeExhibit;
const sequence = [];

function save() {
  try {
    localStorage.setItem(key, JSON.stringify(state));
  } catch {
    get('save-status').textContent = '이 브라우저에서는 조사 진행을 저장할 수 없습니다.';
  }
}

function optionList(select, options, placeholder) {
  select.replaceChildren(new Option(placeholder, ''));
  for (const [id, label] of options) select.add(new Option(label, id));
}

function showExhibit(id) {
  const record = records[id];
  activeExhibit = id;
  get('exhibit-meta').textContent = record.type + ' · ' + record.date;
  get('exhibit-title').textContent = record.title;
  get('exhibit-text').textContent = record.text;
  if (!state.read.includes(id)) {
    state.read.push(id);
    save();
  }
  renderDocuments();
  refreshEvidence();
  get('exhibit-title').focus();
}

function renderDocuments() {
  const list = get('documents');
  list.replaceChildren();
  for (const {evidence} of phases.slice(0, state.phase + 1)) {
    for (const id of evidence) {
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.exhibit = id;
      button.setAttribute('aria-pressed', String(id === activeExhibit));
      button.textContent = records[id].title;
      if (!state.read.includes(id)) button.classList.add('unread');
      button.onclick = () => showExhibit(id);
      list.append(button);
    }
  }
}

function refreshEvidence() {
  const select = get('evidence');
  const selected = select.value;
  optionList(select, state.read.map(id => [id, records[id].title]), '열람한 증거를 선택하세요');
  if (state.read.includes(selected)) select.value = selected;
}

function renderEnding() {
  get('investigation').hidden = true;
  get('case-ending').hidden = false;
  get('case-findings').replaceChildren(...phases.map(phase => {
    const line = document.createElement('li');
    line.textContent = phase.result;
    return line;
  }));
  get('ending-title').textContent = state.filed ? '새 접수 번호' : '봉인을 풀다';
  get('ending-text').textContent = state.filed
    ? '날이 밝은 뒤, 서하는 봉투를 조사관 앞에 내려놓았다. 접수증에는 피난문 화재와 다른 사건 번호가 찍혔다. 누가 문을 닫았는지, 구조 요청을 언제 들었는지, 다음 날 무엇을 지웠는지. 서하는 세 가지를 따로 읽어 주었다.\n\n돌아 나오는 길에 유리문에 자신의 그림자가 비쳤다. 이번에는 문을 닫는 소리가 나도 돌아보지 않았다.'
    : '서하는 서류에 적힌 ‘자동’ 위에 펜을 올려놓았다가 도로 내려놓았다. 그 글자까지 남겨야 누가 어떻게 사고로 바꿨는지 보일 것이다. 종결서와 원본을 한 봉투에 넣었다.';
  get('file-case').hidden = state.filed;
  get('case-home').hidden = !state.filed;
  get('ending-title').focus();
}

function renderSequence() {
  const choices = get('sequence-choices');
  choices.replaceChildren();
  for (const [id, label] of incidentSequence) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = label;
    button.disabled = sequence.includes(id);
    button.onclick = () => {
      sequence.push(id);
      renderSequence();
      (choices.querySelector('button:not(:disabled)') || get('claim')).focus();
    };
    choices.append(button);
  }
  get('sequence-order').replaceChildren(...sequence.map(id => {
    const line = document.createElement('li');
    line.textContent = incidentSequence.find(item => item[0] === id)[1];
    return line;
  }));
}

get('sequence-clear').onclick = () => {
  sequence.length = 0;
  renderSequence();
  get('sequence-choices').firstElementChild.focus();
};

function renderPhase(focus = false) {
  const phase = phases[state.phase];
  if (!phase) { renderEnding(); return; }
  accepted = false;
  get('sequence').hidden = state.phase !== 0;
  if (state.phase === 0) renderSequence();
  get('phase-count').textContent = '대조 ' + (state.phase + 1) + ' / ' + phases.length;
  get('review-title').textContent = phase.title;
  get('phase-prompt').textContent = phase.prompt;
  get('review-status').textContent = '';
  get('deduction').hidden = false;
  get('advance').hidden = true;
  optionList(get('claim'), phase.claims, '판단을 선택하세요');
  renderDocuments();
  refreshEvidence();
  if (focus) get('review-title').focus();
}

get('deduction').onsubmit = event => {
  event.preventDefault();
  const result = reviewCase(state, get('claim').value, get('evidence').value, sequence);
  get('review-status').textContent = result.message;
  if (!result.ok) return;
  accepted = true;
  get('deduction').hidden = true;
  get('advance').textContent = state.phase === phases.length - 1 ? '재조사 기록을 작성한다' : '다음 기록을 연다';
  get('advance').hidden = false;
  get('advance').focus();
};

get('advance').onclick = () => {
  if (!accepted) return;
  state.phase++;
  save();
  renderPhase(true);
};

get('file-case').onclick = () => {
  state.filed = true;
  save();
  renderEnding();
};

renderPhase();
