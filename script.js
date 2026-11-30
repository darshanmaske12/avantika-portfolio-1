const skills = [
  'Customer communication',
  'Complaint handling & resolution',
  'Project planning & coordination',
  'MS Office Suite',
  'Customer support',
  'CRM integration',
  'Web design',
  'AI tools testing'
];

const education = [
  ['MCA', 'Master of Computer Applications', 'Chhatrapati Shivaji Maharaj University, Navi Mumbai', '2026'],
  ['BCA', 'Bachelor of Computer Applications', "Smt. P.N. Doshi Women’s College, Ghatkopar", '2024'],
  ['HSC', 'Higher Secondary Certificate', 'Rajabhau Mone Junior College, Goregaon', '2021'],
  ['SSC', 'Secondary School Certificate', 'Ashokdada Sabale Vidyalay, Mangaon', '2019']
];

const certificates = [
  'Maharashtra State Certificate in Information Technology',
  'Certificate Course in Web Designer',
  'Certificate Course in Ethical Hacking',
  'Certificate Course in Software Tester'
];

const educationList = document.getElementById('education-list');
if (educationList) {
  educationList.innerHTML = education
    .map(
      ([degree, title, school, year]) => `
      <div class="timeline-row">
        <span class="timeline-dot"></span>
        <div class="timeline-meta">
          <b>${degree}</b>
          <time>${year}</time>
        </div>
        <h4>${title}</h4>
        <p>${school}</p>
      </div>`
    )
    .join('');
}

const skillsList = document.getElementById('skills-list');
if (skillsList) {
  skillsList.innerHTML = skills.map((skill) => `<span>${skill}</span>`).join('');
}

const certificatesList = document.getElementById('certificates-list');
if (certificatesList) {
  certificatesList.innerHTML = certificates.map((cert) => `<li>${cert}</li>`).join('');
}

const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}
