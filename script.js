const backgrounds = {
  home: "url('images/home.jpg')",
  courses: "url('images/courses.jpg')",
  projects: "url('images/projects.jpg')",
  internships: "url('images/internships.jpg')",
  notes: "url('images/notes.jpg')",
  tools: "url('images/tools.jpg')",
  contact: "url('images/contact.jpg')"
};
let historyStack = ['home'];
function navigate(id) {
  document.querySelectorAll('main section').forEach(sec => sec.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  document.body.style.backgroundImage = backgrounds[id] || backgrounds.home;
  historyStack.push(id);
  document.getElementById('backBtn').style.display = historyStack.length > 1 ? 'inline-block' : 'none';
}
function goBack() {
  if (historyStack.length > 1) {
    historyStack.pop();
    const prev = historyStack[historyStack.length - 1];
    navigateWithoutPush(prev);
  }
}
function navigateWithoutPush(id) {
  document.querySelectorAll('main section').forEach(sec => sec.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  document.body.style.backgroundImage = backgrounds[id] || backgrounds.home;
  document.getElementById('backBtn').style.display = historyStack.length > 1 ? 'inline-block' : 'none';
}
function toggleDarkMode() { document.body.classList.toggle('dark-mode'); }
document.body.style.backgroundImage = backgrounds.home;
document.getElementById('contactForm')?.addEventListener('submit', function(e) {
  e.preventDefault();
  const form = e.target;
  fetch(form.action, {
    method: form.method,
    body: new FormData(form),
    headers: { 'Accept': 'application/json' }
  }).then(response => {
    if (response.ok) {
      document.getElementById('formStatus').style.display = 'block';
      form.reset();
    } else {
      alert('❌ There was a problem sending your message. Please try again.');
    }
  }).catch(() => {
    alert('❌ There was a problem sending your message. Please try again.');
  });
});
