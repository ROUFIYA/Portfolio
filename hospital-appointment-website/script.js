const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');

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

document.getElementById('year').textContent = new Date().getFullYear();

const dateInput = document.getElementById('appointmentDate');
const today = new Date();
const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
  .toISOString().split('T')[0];
dateInput.min = localToday;

const appointmentForm = document.getElementById('appointmentForm');
const formMessage = document.getElementById('formMessage');

appointmentForm.addEventListener('submit', (event) => {
  event.preventDefault();
  formMessage.textContent = '';

  if (!appointmentForm.reportValidity()) return;

  const formData = new FormData(appointmentForm);
  const patientName = String(formData.get('name')).trim();
  const chosenDate = String(formData.get('date'));

  if (chosenDate < localToday) {
    formMessage.textContent = 'Please choose today or a future date.';
    return;
  }

  formMessage.textContent = `Thanks, ${patientName}. Your demo request has been validated locally. No appointment was booked and no information was sent.`;
  appointmentForm.reset();
  dateInput.min = localToday;
});
