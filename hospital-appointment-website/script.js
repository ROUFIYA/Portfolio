'use strict';

const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');

if (menuToggle && mainNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.textContent = isOpen ? '×' : '☰';
  });

  mainNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.textContent = '☰';
    });
  });
}

const yearElement = document.getElementById('year');
if (yearElement) yearElement.textContent = new Date().getFullYear();

const appointmentForm = document.getElementById('appointmentForm');
const dateInput = document.getElementById('appointmentDate');
const formMessage = document.getElementById('formMessage');

function getLocalDateString(date) {
  const localDate = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
  return localDate.toISOString().split('T')[0];
}

const localToday = getLocalDateString(new Date());
if (dateInput) dateInput.min = localToday;

if (appointmentForm && dateInput && formMessage) {
  appointmentForm.addEventListener('submit', (event) => {
    event.preventDefault();
    formMessage.textContent = '';

    if (!appointmentForm.reportValidity()) return;

    if (dateInput.value < getLocalDateString(new Date())) {
      formMessage.textContent = 'Please choose today or a future date.';
      return;
    }

    const submittedName = new FormData(appointmentForm).get('name');
    const name = String(submittedName || '').trim();
    formMessage.textContent = `Thanks, ${name}. Your demo request was validated locally. No appointment was booked and no data was sent.`;
    appointmentForm.reset();
    dateInput.min = getLocalDateString(new Date());
  });
}
