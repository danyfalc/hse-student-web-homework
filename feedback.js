const form = document.querySelector('#feedback-form');
const statusMessage = document.querySelector('#form-status');
const submitButton = form.querySelector('button[type="submit"]');

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const data = new FormData(form);
  const name = data.get('name').trim();
  const message = data.get('message').trim();

  if (!name || !message) {
    statusMessage.textContent = 'Укажи имя и напиши сообщение';
    form.elements.namedItem(name ? 'message' : 'name').focus();
    return;
  }

  const feedback = {
    name,
    email: data.get('email').trim(),
    topic: data.get('topic'),
    kind: data.get('kind'),
    message
  };

  try {
    localStorage.setItem('hse-student-homework-feedback', JSON.stringify(feedback));
  } catch {
    statusMessage.textContent = 'Не удалось сохранить отзыв в этом браузере';
    return;
  }

  form.reset();
  statusMessage.textContent = 'Отзыв сохранён в этом браузере';
});

submitButton.disabled = false;
