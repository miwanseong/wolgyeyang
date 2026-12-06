const accessKey = 'janryu-sealed-case-access';
export const caseUrl = './sealed-case.html';

export function unlockCase(storage) {
  try {
    storage?.setItem(accessKey, '1');
    return storage?.getItem(accessKey) === '1';
  } catch {
    return false;
  }
}

export function caseUnlocked(storage) {
  try {
    if (storage?.getItem(accessKey) === '1') return true;
    for (let slot = 1; slot <= 3; slot++) {
      try {
        const {flags} = JSON.parse(storage.getItem('janryu-save-' + slot) || '{}');
        if (flags?.sealedCaseFound || flags?.shadowCaseClosed || flags?.shadowWallExamined) return true;
      } catch {
        // A damaged slot should not hide access earned in another slot.
      }
    }
  } catch {}
  return false;
}
