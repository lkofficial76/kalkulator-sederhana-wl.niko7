const display = document.getElementById('display');

// Tambah angka/operator
document.querySelectorAll('button[data-val]').forEach(btn => {
  btn.addEventListener('click', () => {
    display.value += btn.getAttribute('data-val');
  });
});

// Tombol hasil "="
document.getElementById('equal').addEventListener('click', () => {
  try {
    if (!/^[0-9+\-*/.() ]+$/.test(display.value)) throw "Invalid";
    display.value = Function("return " + display.value)();
  } catch {
    display.value = "Error";
  }
});

// Tombol titik "."
document.getElementById('dot').addEventListener('click', () => {
  const parts = display.value.split(/[+\-*/]/);
  const last = parts[parts.length - 1];
  if (!last.includes('.')) display.value += '.';
});

// Tombol backspace
document.getElementById('backspace').addEventListener('click', () => {
  display.value = display.value.slice(0, -1);
});

// Tombol clear
document.getElementById('clear').addEventListener('click', () => {
  display.value = '';
});
