// Show only the clicked section
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');

    // Hide all sections first
    document.querySelectorAll('.content-section').forEach(sec => {
      sec.classList.add('d-none');
      sec.classList.remove('show');
    });

    // Show the selected one
    const section = document.querySelector(targetId);
    if (section) {
      section.classList.remove('d-none');
      setTimeout(() => {
        section.classList.add('show');
        section.scrollIntoView({ behavior: 'smooth' });
      }, 50);
    }
  });
});
