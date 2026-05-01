// Fade-in анимация
const elements = document.querySelectorAll('.fade-in');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => { if(entry.isIntersecting) entry.target.classList.add('show'); });
}, { threshold: 0.2 });
elements.forEach(el => observer.observe(el));

// Google Apps Script URL (твой скрипт для Google Form/Sheet)
const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbx-52UIsAzruqEwV_RYs1ucXb48rJ44W7qwMuTv8dB_pqXrg38P_GJq72aSc6o1-k5a0g/exec';

const calendarGrid = document.getElementById('calendar-slots');
const form = document.getElementById('booking-form');
const selectedTimeInput = document.getElementById('selected-time');

// Загружаем слоты из Google Sheet
async function loadSlots() {
  try {
    const res = await fetch(SCRIPT_URL + '?action=getSlots');
    const data = await res.json();
    calendarGrid.innerHTML = '';
    data.slots.forEach(slot => {
      const btn = document.createElement('button');
      btn.textContent = slot.time;
      btn.className = 'slot';
      if(slot.booked) btn.classList.add('booked');
      btn.addEventListener('click', () => {
        if(slot.booked) return;
        selectedTimeInput.value = slot.time;
      });
      calendarGrid.appendChild(btn);
    });
  } catch(e) {
    console.error('Ошибка загрузки слотов', e);
  }
}

// Отправка брони
form.addEventListener('submit', async e => {
  e.preventDefault();
  const name = form.querySelector('input[type="text"]').value;
  const email = form.querySelector('input[type="email"]').value;
  const time = selectedTimeInput.value;
  if(!time){ alert('Please select a time slot!'); return; }

  try {
    await fetch(`${SCRIPT_URL}?action=bookSlot&name=${encodeURIComponent(name)}&email=${encodeURIComponent(email)}&time=${encodeURIComponent(time)}`);
    alert(`Спасибо, ${name}! Ваше бронирование на ${time} сохранено.`);
    form.reset();
    loadSlots(); // обновляем доступные слоты
  } catch(e) { console.error('Ошибка бронирования', e); }
});

// Фейковая Google кнопка
document.querySelector('.google-btn').addEventListener('click', () => {
  alert('Google Sign-In не требуется для тестирования.');
});

// Загрузка слотов при старте
loadSlots();
