export function formatTime(text) {
  return text.split('T')[1];
}

export function statusLabel(code) {
  const status = {
    IN_YARD: 'In yard',
    LOADING: 'Loading',
    DEPARTED: 'Departed'
  };
  if (code in status) {
    return status[code];
  } else {
    return 'Unknown';
  }
}
