const display = document.getElementById('display');
const buttons = document.querySelectorAll('button');

buttons.forEach(btn => {
  btn.addEventListener('click', () => {
    if (btn.dataset.action === 'clear') {
      display.value = '';
    } else if (btn.dataset.action === 'delete') {
      display.value = display.value.slice(0, -1);
    } else if (btn.dataset.action === 'equals') {
      try {
        display.value = eval(display.value) || '';
      } catch {
        display.value = 'Error';
      }
    } else {
      display.value += btn.dataset.value;
    }
  });
});
