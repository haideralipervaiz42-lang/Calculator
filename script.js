const display = document.getElementById('display');
const buttons = document.querySelector('.buttons');

buttons.addEventListener('click', (e) => {
  if (!e.target.matches('button')) return;

  const value = e.target.dataset.value;
  const action = e.target.dataset.action;

  if (value !== undefined) {
    if (display.textContent === '0' || display.textContent === 'Error') {
      display.textContent = value;
    } else {
      display.textContent += value;
    }
  } else if (action === 'clear') {
    display.textContent = '0';
  } else if (action === 'delete') {
    if (display.textContent === 'Error') {
      display.textContent = '0';
    } else {
      display.textContent = display.textContent.slice(0, -1) || '0';
    }
  } else if (action === 'equals') {
    try {
      display.textContent = Function(`'use strict'; return (${display.textContent})`)();
    } catch {
      display.textContent = 'Error';
    }
  }
});