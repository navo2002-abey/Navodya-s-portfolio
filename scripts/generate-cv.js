/**
 * Generates Navodya_Abeywickrama_CV.pdf into client/public and project root.
 * Run: node scripts/generate-cv.js
 */
import PDFDocument from 'pdfkit';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');

const doc = new PDFDocument({ margin: 50, size: 'A4' });
const outputPaths = [
  path.join(root, 'client', 'public', 'Navodya_Abeywickrama_CV.pdf'),
  path.join(root, 'Navodya_Abeywickrama_CV.pdf'),
];

const stream = fs.createWriteStream(outputPaths[0]);
doc.pipe(stream);

const gold = '#C9A012';
const dark = '#1a1a2e';

function heading(text) {
  doc.moveDown(0.5).fillColor(gold).fontSize(13).font('Helvetica-Bold').text(text.toUpperCase());
  doc.moveDown(0.2).strokeColor(gold).lineWidth(1).moveTo(50, doc.y).lineTo(545, doc.y).stroke();
  doc.moveDown(0.4);
}

function body(text, opts = {}) {
  doc.fillColor('#333333').fontSize(10).font('Helvetica').text(text, opts);
}

doc.fillColor(dark).fontSize(22).font('Helvetica-Bold').text('NAVODYA ABEYWICKRAMA');
doc.fillColor('#555').fontSize(11).font('Helvetica').text('Information Technology Undergraduate | Aspiring Full-Stack & Mobile App Developer');
doc.moveDown(0.3);
body('+94 70 504 4426 (Call)  |  +94 76 444 9102 (WhatsApp)  |  navodya.abewickrama@gmail.com');
body('linkedin.com/in/navodya-abeywickrama-280aa6319  |  github.com/navo2002-abey');
body('Malabe, Colombo, Sri Lanka');

heading('Career Objective');
body(
  'Motivated and detail-oriented Information Technology undergraduate seeking an IT internship to apply expertise in full-stack web development, mobile application development, UI/UX engineering, and quality assurance. Eager to contribute to real-world projects using modern technologies while gaining hands-on industry experience.'
);

heading('Technical Skills');
body('Programming Languages: C, C++, Java, Python, JavaScript, PHP, HTML5, CSS3');
body('Frameworks & Libraries: React.js, Node.js, Express.js, Spring Boot (REST API), Tailwind CSS');
body('Databases: MySQL, MongoDB  |  Mobile: Android, Kotlin, Android Studio');
body('UI/UX: Figma, Mockflow, Draw.io  |  DevOps: Git, GitHub, GitHub Actions');

heading('Education');
body('BSc (Honours) in Information Technology — SLIIT, Malabe (Oct 2023 – Present | 3rd Year)');
body('Diploma in English — ESOFT Metro Campus, Matara (Feb 2022 – Oct 2022)');
body('G.C.E. Advanced Level (Physical Science) — Godapitiya National School, Matara (2022)');

heading('Selected Projects');
body('Smart-Gym — MERN Stack gym management system for SLIIT campus gym');
body('Smart-Campus — Spring Boot + React facility & asset management platform with RBAC');
body('MediCura — MERN Stack online medical center with appointments & authentication');
body('Wellness — Kotlin Android wellness app with local data persistence');
body('TicketiLanka — Java bus ticket reservation system with seat booking');
body('LandLanka — PHP/MySQL responsive property listing platform');

heading('Certifications');
body('MongoDB Data Modeling Path (MongoDB University, 2026)');
body('Full-Stack Web Development Certificate (2026)  |  AI/ML Engineer Stage 1 & 2 (SLIIT, 2026)');
body('Preparation for Job Interviews  |  SEO with Squarespace  |  Project Management with ClickUp (2026)');

heading('Core Competencies');
body('Technical: Software Development, Problem Solving, Attention to Detail');
body('Professional: Team Collaboration, Communication, Time Management, Adaptability');
body('Leadership: Initiative-Taking, Pressure Handling, Group Project Leadership');

doc.end();

stream.on('finish', () => {
  fs.copyFileSync(outputPaths[0], outputPaths[1]);
  console.log('CV PDF generated:');
  outputPaths.forEach((p) => console.log(' -', p));
});
