  const display = document.getElementById('display');
const buttons = document.querySelectorAll('button');

let currentInput = '';

buttons.forEach(button => {
  button.addEventListener('click', () => {
    const value = button.textContent;

    if (value === 'RESET') {
      currentInput = '';
      display.textContent = '0';
    } else if (value === 'DEL') {
      currentInput = currentInput.slice(0, -1);
      display.textContent = currentInput || '0';
    } else if (value === '=') {
      try {
        const result = eval(currentInput.replace('x', '*'));
        display.textContent = result;
        currentInput = result.toString();
      } catch {
        display.textContent = 'Error';
      }
    } else {
      currentInput += value;
      display.textContent = currentInput;
    }
  });
});
