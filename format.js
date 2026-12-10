export function formatTime(text) {
  return text.split('T')[1];
}

export function statusLabel(code) {
  const status = {
    1: 'In yard',
    2: 'Loading',
    3: 'Departed'
  };
  if (code in status) {
    return status[code];
  } else {
    return 'Unknown';
  }
}
