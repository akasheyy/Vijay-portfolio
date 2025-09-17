 function toggleMenu() {
      document.getElementById('vijaySidebar').classList.toggle('open');
    }
function showSection(sectionId) {
  const sections = document.querySelectorAll('section');
  sections.forEach(sec => sec.style.display = 'none');
  document.getElementById(sectionId).style.display = 'block';
  document.getElementById("sideMenu").style.right = "-300px";
}