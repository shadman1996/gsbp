/* ==========================================================================
   GSBP.LIFE Interactive Application Logic
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  calculateTaxSavings();
});

// Mobile Navigation Toggle
function initNavigation() {
  const toggleBtn = document.getElementById('mobileToggle');
  const mainNav = document.getElementById('mainNav');

  if (toggleBtn && mainNav) {
    toggleBtn.addEventListener('click', () => {
      mainNav.classList.toggle('active');
    });
  }

  // Smooth scroll active links highlight
  window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.pageYOffset;

    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 100;
      const sectionId = current.getAttribute('id');
      const navLink = document.querySelector(`.main-nav a[href*=${sectionId}]`);

      if (navLink) {
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          navLink.classList.add('active');
        } else {
          navLink.classList.remove('active');
        }
      }
    });
  });
}

function scrollToSection(id) {
  const element = document.getElementById(id);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
}

/* ==========================================================================
   SGO Tax Credit Calculator & State Check
   ========================================================================== */
function calculateTaxSavings() {
  const statusSelect = document.getElementById('filingStatusCalc');
  const amountInput = document.getElementById('pledgeInputCalc');
  const creditOut = document.getElementById('calcCreditOut');
  const netCostOut = document.getElementById('calcNetCost');

  if (!statusSelect || !amountInput || !creditOut || !netCostOut) return;

  const maxCap = parseFloat(statusSelect.value);
  let amount = parseFloat(amountInput.value) || 0;

  if (amount < 0) amount = 0;

  // Tax credit is dollar-for-dollar up to the statutory cap
  const estimatedCredit = Math.min(amount, maxCap);
  const netCost = Math.max(0, amount - estimatedCredit);

  creditOut.textContent = `$${estimatedCredit.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  netCostOut.textContent = `$${netCost.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

function checkStateStatus() {
  const select = document.getElementById('stateCheckSelect');
  const msgBox = document.getElementById('stateStatusMsg');

  if (!select || !msgBox) return;

  const val = select.value;
  if (val === 'WA') {
    msgBox.className = 'state-status-box pending';
    msgBox.innerHTML = '⚠️ <strong>Washington State:</strong> Governor Bob Ferguson has not yet opted WA into the SGO program. Pledging now reserves your tax credit pipeline for launch!';
  } else {
    msgBox.className = 'state-status-box active';
    msgBox.innerHTML = '✅ <strong>Program Active:</strong> State has opted into the federal Education Freedom Tax Credit program. SGO donations yield dollar-for-dollar federal tax credits.';
  }
}

/* ==========================================================================
   Program Tabs Navigation
   ========================================================================== */
function switchTab(tabId) {
  const allTabs = document.querySelectorAll('.tab-pane');
  const allBtns = document.querySelectorAll('.tab-btn');

  allTabs.forEach(pane => pane.classList.remove('active'));
  allBtns.forEach(btn => btn.classList.remove('active'));

  const targetPane = document.getElementById(tabId);
  const targetBtn = document.querySelector(`.tab-btn[data-tab="${tabId}"]`);

  if (targetPane) targetPane.classList.add('active');
  if (targetBtn) targetBtn.classList.add('active');
}

/* ==========================================================================
   Partnerships Directory Filter
   ========================================================================== */
function filterPartners(category) {
  const filterBtns = document.querySelectorAll('.p-filter');
  const pCards = document.querySelectorAll('.p-card');

  filterBtns.forEach(btn => btn.classList.remove('active'));
  event.target.classList.add('active');

  pCards.forEach(card => {
    if (category === 'all' || card.getAttribute('data-cat') === category) {
      card.style.display = 'flex';
    } else {
      card.style.display = 'none';
    }
  });
}

/* ==========================================================================
   Modal Dialog Controllers
   ========================================================================== */
function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
}

function closeModalOnBackdrop(event, modalId) {
  if (event.target.id === modalId) {
    closeModal(modalId);
  }
}

function setModalPledge(amount) {
  const input = document.getElementById('modalPledgeInput');
  if (input) input.value = amount;
}

function selectDonationTier(amount) {
  alert(`Thank you for selecting the $${amount.toLocaleString()} tier! Opening giving options...`);
  scrollToSection('sgo-scholarships');
}

/* ==========================================================================
   Leadership Bios Content & Modal Loader
   ========================================================================== */
const LEADERSHIP_BIOS = {
  narima: {
    name: "Narima Amin",
    role: "President & Founding Director",
    bio: `
      <p>Narima Amin is the Founding Director of Global Social Business Partners (GSBP). With over 20 years of experience as a researcher and social business innovator, she has dedicated her career to developing best practices and scalable, sustainable solutions to combat world hunger and injustice.</p>
      <p class="mt-2">Narima holds a B.A. in Economics and International Development Studies from the University of Toronto and has completed various leadership and social transformation programs.</p>
      <p class="mt-2">She is also a passionate community mental health advocate, actively serving on NAMI Eastside's public policy committee and facilitating Bellevue's monthly NAMI Family Support group.</p>
    `
  },
  joao: {
    name: "Joao Vilca Soto",
    role: "Secretary",
    bio: `
      <p>Joao Vilca Soto is an Indigenous Agroforester and Environmental Activist. He graduated from Cascadia College with a Degree in Sustainable Practices. To further his understanding of environmental issues, Joao has completed fieldwork in the Amazon Rainforest, Iceland, and throughout the Western United States.</p>
      <p class="mt-2">Joao is the Founder of <em>Ruta Verde Sustainability</em>, a non-profit focused on Indigenous agronomic research like Agroforestry throughout the PNW. He is also a Financial Consultant and Co-Chair of the Environmental Sustainability Employee Resource Group at BECU, bridging environmental action with financial institutions.</p>
      <p class="mt-2">He speaks internationally on nature-based solutions and Indigenous philosophies such as <em>Ayni</em> (the law of reciprocity).</p>
    `
  },
  zainab: {
    name: "Zainab Alli-Akinsanya",
    role: "Treasurer",
    bio: `
      <p>Zainab Alli-Akinsanya is a dedicated Muslima, mother, Real Estate Professional, and Certified Public Accountant (CPA) with over a decade of private accounting, financial analysis, and auditing experience for governmental and non-profit clients.</p>
      <p class="mt-2">Zainab transitioned from core finance to real estate investment and asset acquisition. Her extensive audit background brings rigorous detail orientation, fiduciary integrity, and collaboration to GSBP's financial governance and CPA oversight.</p>
    `
  },
  don: {
    name: "Don Hawkins",
    role: "Board Member",
    bio: `
      <p>Don Hawkins is a Harvard graduate student and passionate advocate for social change. With over seven years of experience in social entrepreneurship, he has consulted across public, private, and non-profit sectors.</p>
      <p class="mt-2">His thoroughness and passion fuel his work supporting solidarity economic systems, community empowerment, and intelligent sustainable growth models for youth.</p>
    `
  }
};

function openBioModal(leaderKey) {
  const data = LEADERSHIP_BIOS[leaderKey];
  const container = document.getElementById('bioModalContent');

  if (!data || !container) return;

  container.innerHTML = `
    <div class="bio-modal-header mb-3">
      <div class="badge badge-gold mb-1">${data.role}</div>
      <h2 class="text-emerald">${data.name}</h2>
    </div>
    <div class="bio-modal-body text-gray-700 text-sm leading-relaxed">
      ${data.bio}
    </div>
    <div class="mt-4 pt-3 border-top text-right">
      <button class="btn btn-emerald btn-sm" onclick="closeModal('bio-modal')">Close Bio</button>
    </div>
  `;

  openModal('bio-modal');
}

/* ==========================================================================
   RayNari 8 Sub-Ventures Modal Loader
   ========================================================================== */
const VENTURE_DETAILS = {
  ecommerce: {
    title: "Ecommerce Sub-Venture",
    tag: "Online Store & Merchandising",
    desc: "Browse products, Morgan Cosmetics Organic Oils, Bachir Abba Moroccan artisan line, shopping cart, invoice generation, customer notifications, and affiliated products."
  },
  consultancy: {
    title: "Consultancy Sub-Venture",
    tag: "Business & Impact Strategy",
    desc: "Mentorship and strategic consulting services for youth entrepreneurs, social business development, and sustainability research."
  },
  retreat: {
    title: "Retreat Sub-Venture",
    tag: "Wellness & Leadership",
    desc: "Browse and apply for retreat programs focused on community healing, youth leadership, and nature-based reflection."
  },
  construction: {
    title: "Construction Sub-Venture",
    tag: "Sustainable Eco-Building",
    desc: "Eco-construction, climate-resilient structure design, and facility development for Wayfinder Hub and affordable housing integrations."
  },
  ecoresort: {
    title: "Ecoresort Sub-Venture",
    tag: "Wellness EcoResort Model",
    desc: "Book resort rooms and spaces, check real-time availability, and explore gallery photos from international practicum sites."
  },
  capital: {
    title: "Capital Sub-Venture",
    tag: "Patient Zero-Interest Capital",
    desc: "Request zero-interest capital funding, submit project proposals, and connect with patient impact investors."
  },
  legal: {
    title: "Legal Services Sub-Venture",
    tag: "Pro-Bono & Apprentice Support",
    desc: "Legal support pathways in partnership with UW Law School, Harvard, and apprentice lawyers serving social entrepreneurs."
  },
  accounting: {
    title: "Accounting Services Sub-Venture",
    tag: "CPA Oversight & Financial Literacy",
    desc: "Accounting audits overseen by CPA Treasurer Zainab Alli-Akinsanya, tax guidance, and youth financial literacy training."
  }
};

function openVentureModal(ventureKey) {
  const data = VENTURE_DETAILS[ventureKey];
  const container = document.getElementById('ventureModalContent');

  if (!data || !container) return;

  container.innerHTML = `
    <div class="modal-header mb-3">
      <span class="badge badge-emerald">${data.tag}</span>
      <h3 class="text-emerald mt-1">${data.title}</h3>
    </div>
    <div class="modal-body text-gray-700 text-sm leading-relaxed">
      <p>${data.desc}</p>
    </div>
    <div class="mt-4 text-right">
      <button class="btn btn-gold btn-sm" onclick="openModal('internship-apply-modal'); closeModal('venture-modal');">Get Involved &rarr;</button>
      <button class="btn btn-outline-emerald btn-sm" onclick="closeModal('venture-modal')">Close</button>
    </div>
  `;

  openModal('venture-modal');
}

function openInternshipModal(pathwayNum) {
  const select = document.getElementById('internshipPathwaySelect');
  if (select) select.value = pathwayNum;
  openModal('internship-apply-modal');
}

/* ==========================================================================
   Form Submission Handlers
   ========================================================================== */
function handlePledgeSubmit(event) {
  event.preventDefault();
  const input = document.getElementById('modalPledgeInput');
  const amount = input ? input.value : '1,700';

  alert(`🎉 Thank you! Your 2027 Education Freedom Tax Credit Pledge reservation for $${amount} has been received. An email confirmation has been logged for CPA review.`);
  closeModal('sgo-pledge-modal');
}

function handleWaitlistSubmit(event) {
  event.preventDefault();
  alert("✨ Thank you! Your student has been added to the GSBP Education Freedom Scholarship Waitlist. We will notify you as soon as Washington State SGO guidance opens.");
  closeModal('family-waitlist-modal');
}

function handleInternshipSubmit(event) {
  event.preventDefault();
  alert("✨ Thank you! Your application for the GSBP Youth Internship Pathway has been submitted. Our program coordinators will be in touch shortly.");
  closeModal('internship-apply-modal');
}

function handleNewsletterSubmit(event) {
  event.preventDefault();
  alert("📧 Thank you for subscribing to the GSBP E-Magazine newsletter!");
}
