const { jsPDF } = require('jspdf');
const fs = require('fs');
const path = require('path');

function createResumePDF() {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'pt',
    format: 'a4' // 595.28 x 841.89 pt
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const leftMargin = 38;
  const rightMargin = pageWidth - 38;
  const contentWidth = rightMargin - leftMargin;

  let y = 38;

  // Header - Name
  doc.setFont('times', 'bold');
  doc.setFontSize(22);
  doc.text('Essessvi Vadlamudi', pageWidth / 2, y, { align: 'center' });

  // Subtitle
  y += 18;
  doc.setFont('times', 'normal');
  doc.setFontSize(11);
  doc.text('Aspiring Product Manager', pageWidth / 2, y, { align: 'center' });

  // Contact line
  y += 15;
  doc.setFont('times', 'normal');
  doc.setFontSize(9.5);
  const contactText = '9392964456  ◇  vessessvi2005@gmail.com  ◇  Chittoor, Andhra Pradesh, India  ◇  LinkedIn  ◇  GitHub  ◇  Portfolio';
  doc.text(contactText, pageWidth / 2, y, { align: 'center' });

  // Add clickable links over contact items
  // Phone link
  // doc.linkWithText could be done or link rect
  const contactY = y - 8;
  // Estimate positions for clickable links:
  // LinkedIn
  doc.link(355, contactY, 40, 11, { url: 'https://linkedin.com/in/essessvi-vadlamudi' });
  // GitHub
  doc.link(405, contactY, 35, 11, { url: 'https://github.com/vessessvi' });
  // Portfolio
  doc.link(450, contactY, 45, 11, { url: 'https://essessvi.vercel.app' });
  // Email
  doc.link(115, contactY, 110, 11, { url: 'mailto:vessessvi2005@gmail.com' });
  // Phone
  doc.link(50, contactY, 55, 11, { url: 'tel:9392964456' });

  function drawSectionHeader(title) {
    y += 16;
    doc.setFont('times', 'bold');
    doc.setFontSize(10.5);
    doc.text(title, leftMargin, y);
    y += 3;
    doc.setLineWidth(0.75);
    doc.setDrawColor(0, 0, 0);
    doc.line(leftMargin, y, rightMargin, y);
    y += 11;
  }

  // 1. SUMMARY
  drawSectionHeader('SUMMARY');
  doc.setFont('times', 'normal');
  doc.setFontSize(9.5);
  const summaryText = 'Aspiring Product Manager with hands-on experience building AI-powered WhatsApp workflows and three user-research-driven product projects. Skilled at identifying user problems, researching markets and competitors, mapping user journeys, and defining MVP features. Focused on using AI and automation to solve practical, real-world problems.';
  const summaryLines = doc.splitTextToSize(summaryText, contentWidth);
  doc.text(summaryLines, leftMargin, y);
  y += summaryLines.length * 12 + 2;

  // 2. EXPERIENCE
  drawSectionHeader('EXPERIENCE');
  // Row 1: Title and Date
  doc.setFont('times', 'bold');
  doc.setFontSize(10);
  doc.text('AI Workflow Engineer', leftMargin, y);
  doc.text("Dec '25 — Apr '26", rightMargin, y, { align: 'right' });
  y += 12;

  // Row 2: Company and Location
  doc.setFont('times', 'normal');
  doc.setFontSize(9.5);
  doc.text('AgentRoomAI', leftMargin, y);
  doc.text('Chittoor, Andhra Pradesh', rightMargin, y, { align: 'right' });
  y += 13;

  // Bullets
  const expBullets = [
    'Identified customer friction across incomplete orders, unclear messages, confirmations, and support requests, including key ordering edge cases.',
    'Designed and built AI-powered WhatsApp workflows using n8n, OpenAI, and WhatsApp Business API to understand customer intent, automate repetitive interactions, and generate real-time responses.',
    'Tested and iterated workflows based on observed user interactions, making the ordering process faster, simpler, and more reliable.'
  ];

  expBullets.forEach(b => {
    doc.setFont('times', 'normal');
    doc.setFontSize(9.5);
    doc.text('•', leftMargin + 6, y);
    const lines = doc.splitTextToSize(b, contentWidth - 18);
    doc.text(lines, leftMargin + 16, y);
    y += lines.length * 11.5 + 2.5;
  });

  // 3. SKILLS
  drawSectionHeader('SKILLS');
  const skillsList = [
    {
      category: 'Product Management :',
      items: ' User Research, Product Discovery, Problem Framing, Customer Journey Mapping, Market Research, Market Analysis, Product Analysis, MVP Definition, Prototyping, Process Automation, Competitor Analysis, Feature Analysis'
    },
    {
      category: 'AI & Tools :',
      items: ' APIs, LLMs, OpenAI, Google AI Studio, Gemini API, WhatsApp Business API, Prompt Engineering, Workflow Automation, Notion'
    },
    {
      category: 'Technical Skills :',
      items: ' SQL, Google Sheets'
    },
    {
      category: 'Soft Skills :',
      items: ' Communication, Problem Solving, Analytical Thinking, Teamwork, Adaptability, Quick Learning'
    }
  ];

  skillsList.forEach(s => {
    doc.setFont('times', 'bold');
    doc.setFontSize(9.5);
    const catWidth = doc.getTextWidth(s.category);
    doc.text(s.category, leftMargin, y);

    doc.setFont('times', 'normal');
    const itemLines = doc.splitTextToSize(s.items, contentWidth - catWidth);
    doc.text(itemLines[0], leftMargin + catWidth, y);
    
    if (itemLines.length > 1) {
      for (let i = 1; i < itemLines.length; i++) {
        y += 11.5;
        doc.text(itemLines[i], leftMargin + 12, y);
      }
    }
    y += 12.5;
  });

  // 4. PROJECTS
  drawSectionHeader('PROJECTS');
  
  // Project 1: SparexChange
  doc.setFont('times', 'bold');
  doc.setFontSize(10);
  doc.text('SparexChange', leftMargin, y);
  doc.text("Jan '25 — Mar '25", rightMargin, y, { align: 'right' });
  y += 12;

  const spareBullets = [
    'Conducted market research and competitor analysis to identify customer needs, market gaps, and friction points in the automobile spare-parts buying journey.',
    'Mapped user journeys and prioritized product features based on user needs and business requirements, defining an MVP focused on spare-part discovery, inventory visibility, and transaction management.',
    'Designed an OTP-based payment and verification flow to improve transaction reliability and create a smoother customer experience.'
  ];
  spareBullets.forEach(b => {
    doc.setFont('times', 'normal');
    doc.setFontSize(9.5);
    doc.text('•', leftMargin + 6, y);
    const lines = doc.splitTextToSize(b, contentWidth - 18);
    doc.text(lines, leftMargin + 16, y);
    y += lines.length * 11.5 + 2.5;
  });
  y += 2;

  // Project 2: Mango Farmer Token System
  doc.setFont('times', 'bold');
  doc.setFontSize(10);
  doc.text('Mango Farmer Token System', leftMargin, y);
  doc.text("Mar '26 — May '26", rightMargin, y, { align: 'right' });
  y += 12;

  const farmerBullets = [
    'Conducted field-based user research by observing farmers and factory staff and speaking directly with farmers to understand their day-to-day challenges with token and queue processes.',
    'Mapped the existing workflow and identified friction and visibility gaps, translating field observations into product opportunities.',
    'Designed a simple app-based workflow for token management and process visibility, focusing on an intuitive user experience for users with varying levels of technical familiarity.'
  ];
  farmerBullets.forEach(b => {
    doc.setFont('times', 'normal');
    doc.setFontSize(9.5);
    doc.text('•', leftMargin + 6, y);
    const lines = doc.splitTextToSize(b, contentWidth - 18);
    doc.text(lines, leftMargin + 16, y);
    y += lines.length * 11.5 + 2.5;
  });
  y += 2;

  // Project 3: JobLence
  doc.setFont('times', 'bold');
  doc.setFontSize(10);
  doc.text('JobLence', leftMargin, y);
  doc.text("May '26 — Jun '26", rightMargin, y, { align: 'right' });
  y += 12;

  const jobBullets = [
    'Identified job-search friction among students and early-career candidates.',
    'Analysed the job-discovery journey and designed a simplified experience.',
    'Defined core MVP features around job search, filtering, and relevance to improve the overall discovery experience.'
  ];
  jobBullets.forEach(b => {
    doc.setFont('times', 'normal');
    doc.setFontSize(9.5);
    doc.text('•', leftMargin + 6, y);
    const lines = doc.splitTextToSize(b, contentWidth - 18);
    doc.text(lines, leftMargin + 16, y);
    y += lines.length * 11.5 + 2.5;
  });

  // 5. EDUCATION
  drawSectionHeader('EDUCATION');
  const educationItems = [
    { title: 'B. Tech CSE, The Apollo University (GPA: 7.17)', date: "Oct '22 — Jun '26" },
    { title: 'Intermediate, Govt. Jr. College', date: "Jul '20 — Jun '22" },
    { title: 'SSC, Camford English High School', date: "Jun '19 — Mar '20" }
  ];
  educationItems.forEach(e => {
    doc.setFont('times', 'bold');
    doc.setFontSize(9.5);
    doc.text(e.title, leftMargin, y);
    doc.text(e.date, rightMargin, y, { align: 'right' });
    y += 13;
  });

  // 6. CERTIFICATIONS
  drawSectionHeader('CERTIFICATIONS');
  const certItems = [
    { title: 'IBM Data Fundamentals, IBM', date: "Dec '25" },
    { title: 'Acquiring Data AI Fundamentals, Nasscom', date: "Nov '24" },
    { title: 'Aha! Product Management Professional Certificate, LinkedIn', date: "May '26" }
  ];
  certItems.forEach(c => {
    doc.setFont('times', 'bold');
    doc.setFontSize(9.5);
    doc.text(c.title, leftMargin, y);
    doc.text(c.date, rightMargin, y, { align: 'right' });
    y += 13;
  });

  const pdfOutput = doc.output('arraybuffer');
  
  // Write to public/Essessvi_Vadlamudi_Resume.pdf and public/resume.pdf
  fs.writeFileSync(path.join(__dirname, 'public', 'Essessvi_Vadlamudi_Resume.pdf'), Buffer.from(pdfOutput));
  fs.writeFileSync(path.join(__dirname, 'public', 'resume.pdf'), Buffer.from(pdfOutput));

  console.log('Resume PDF generated successfully at public/Essessvi_Vadlamudi_Resume.pdf and public/resume.pdf');
}

createResumePDF();
