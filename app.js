const tabs = document.querySelectorAll('.tab');
const portals = document.querySelectorAll('[data-portal]');
const previews = document.querySelectorAll('[data-preview]');

const setRole = (role) => {
  tabs.forEach((tab) => {
    tab.classList.toggle('active', tab.dataset.role === role);
  });

  portals.forEach((portal) => {
    portal.classList.toggle('active', portal.dataset.portal === role);
  });

  previews.forEach((preview) => {
    preview.hidden = preview.dataset.preview !== role;
  });
};

tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    setRole(tab.dataset.role);
  });
});

setRole('student');
