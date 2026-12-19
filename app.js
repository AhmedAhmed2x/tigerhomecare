(function () {
"use strict";
const company = {
  name: "Tiger Home Health Care, LLC",
  phone: "216-490-3633",
  tel: "+12164903633",
  fax: "877-335-2599",
  email: "info@tigerhomehealth.com",
  address: "11811 Shaker Blvd, Suite 120, Cleveland, OH 44120"
};

const nav = [
  ["home", "Home", "index.html"],
  ["about", "About Us", "about.html"],
  ["services", "Our Services", "services.html"],
  ["insurance", "Insurance", "insurance.html"],
  ["areas", "Service Areas", "areas.html"],
  ["careers", "Careers", "careers.html"],
  ["contact", "Contact", "contact.html"]
];

const services = {
  personal: {
    title: "Personal Care",
    sub: "When everyday self-care becomes more difficult, our caregivers provide respectful, non-medical assistance with personal routines, helping you feel comfortable and maintain your independence at home.",
    desc: "Personal care supports everyday activities such as bathing, grooming, dressing, and moving safely around the home. We take time to understand your preferences, protect your privacy, and assist with daily routines in a way that respects your dignity. Services are based on individual needs and authorized care.",
    tasks: ["Bathing and grooming", "Dressing assistance", "Mobility assistance", "Personal hygiene support"],
    img: "personal-img",
    href: "personal-care.html",
    icon: "person"
  },
  homemaker: {
    title: "Homemaker Services",
    sub: "A clean, comfortable home can make everyday life easier. Our homemaker services offer practical support with household tasks, allowing you to focus on what matters most while maintaining your own routines.",
    desc: "Homemaker services provide help with light housekeeping, laundry, meal preparation, and other approved household tasks. Our goal is to help maintain a comfortable home environment while respecting your preferences and daily routines. Support is based on individual needs and authorized services.",
    tasks: ["Light housekeeping", "Laundry and linen changes", "Meal preparation", "Household organization"],
    img: "homemaker-img",
    href: "homemaker.html",
    icon: "home"
  }
};

function icon(type) {
  const paths = {
    person: '<circle cx="12" cy="7" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/>',
    home: '<path d="m3 10 9-7 9 7v11H3z"/><path d="M9 21v-7h6v7"/>',
    heart: '<path d="M20 8c0-3-4-5-8-1-4-4-8-2-8 1 0 4 8 11 8 11s8-7 8-11z"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    check: '<path d="m5 12 4 4L19 6"/>'
  };
  return '<span class="icon-box"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
    'stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    (paths[type] || paths.check) + '</svg></span>';
}

const brand = () => '<a class="brand" href="index.html" aria-label="Tiger Home Health Care home">' +
  '<img src="assets/tiger-logo.png" alt="" width="72" height="65">' +
  '<span class="brand-name"><strong>Tiger</strong><span>Home Health Care, LLC</span></span></a>';

const photo = (cls, alt) => '<div class="photo ' + cls + '" role="img" aria-label="' + alt + '"></div>';

const button = (text, url, style = "") => '<a class="btn ' + style + '" href="' + url + '">' + text + '</a>';

const call = () => button("Call " + company.phone, "tel:" + company.tel, "outline-light");
const getStarted = () => button("Get Started &rarr;", "intake.html", "orange");

function header(page) {
  const current = ["personal","homemaker"].includes(page) ? "services" : page === "passport" ? "insurance" : page;
  return `<a class="skip-link" href="#main">Skip to content</a>
  <div class="topbar"><div class="container">
    <span class="top-location">Cleveland, Ohio</span>
    <div class="contact-links">
      <a href="tel:${company.tel}">${company.phone}</a>
      <a href="mailto:${company.email}">${company.email}</a>
    </div></div></div>
  <header class="site-header"><div class="container header-inner">
    ${brand()}
    <button class="menu-toggle" aria-label="Open navigation" aria-expanded="false" aria-controls="navigation">
      <span></span><span></span><span></span>
    </button>
    <nav class="nav" id="navigation" aria-label="Main navigation">
      ${nav.map(([id,label,href]) => {
        const active = id === current;
        return '<a href="' + href + '"' + (active ? ' class="active" aria-current="page"' : '') + '>' + label + '</a>';
      }).join("")}
      ${getStarted()}
    </nav></div></header>`;
}

function footer() {
  return `<footer class="site-footer">
    <div class="container footer-grid">
      <div>${brand()}<p>Respectful non-medical personal care and homemaker services in Cleveland, Ohio.</p></div>
      <div><h3>Explore</h3><ul>
        <li><a href="about.html">About Us</a></li><li><a href="services.html">Our Services</a></li>
        <li><a href="areas.html">Service Areas</a></li><li><a href="careers.html">Careers</a></li>
      </ul></div>
      <div><h3>Helpful Links</h3><ul>
        <li><a href="insurance.html">Insurance &amp; Programs</a></li><li><a href="passport.html">Ohio PASSPORT</a></li>
        <li><a href="faq.html">FAQs</a></li><li><a href="intake.html">Request Services</a></li>
        <li><a href="contact.html">Contact Us</a></li>
      </ul></div>
      <div><h3>Contact Us</h3><ul>
        <li>${company.address.replace(", Cleveland,", "<br>Cleveland,")}</li>
        <li><a href="tel:${company.tel}">${company.phone}</a></li><li>Fax: ${company.fax}</li>
        <li><a href="mailto:${company.email}">${company.email}</a></li>
      </ul></div>
    </div><div class="bottom-footer"><div class="container">
      <span>&copy; ${new Date().getFullYear()} ${company.name}. All rights reserved.</span>
      <a href="privacy.html">Website Privacy</a>
    </div></div>
  </footer>
  <div class="mobile-call">${button("Call Us", "tel:" + company.tel, "light")}${getStarted()}</div>`;
}

function cta(title = "Let’s talk about your care needs.") {
  return `<section class="cta"><div class="container">
    <div><h2>${title}</h2><p>Contact our team to ask about services, availability, or coverage.</p></div>
    <div class="action-row">${getStarted()}${call()}</div>
  </div></section>`;
}

function pageHero(title, subtitle) {
  return `<section class="page-hero"><div class="container">
    <div class="breadcrumb"><a href="index.html">Home</a> / ${title}</div>
    <h1>${title}</h1><p>${subtitle}</p>
  </div></section>`;
}

function serviceCard(s) {
  return `<article class="service-card">
    ${photo(s.img, s.title === "Personal Care" ? "Caregiver assisting an older adult with dressing" :
      "Caregiver cleaning a kitchen counter")}
    <div class="service-card-body"><div class="service-head">${icon(s.icon)}<h3>${s.title}</h3></div>
      <p>${s.sub}</p><ul>${s.tasks.map(t => '<li>' + t + '</li>').join("")}</ul>
      <a class="text-link" href="${s.href}">Learn more &rarr;</a>
    </div></article>`;
}

function serviceGrid() {
  return '<div class="service-grid">' + Object.values(services).map(serviceCard).join("") + '</div>';
}

const insurancePlans = [
  ["CareSource", "caresource.png"], ["Anthem", "anthem.png"],
  ["Buckeye Health Plan", "buckeye.png"], ["Molina Healthcare", "molina.png"]
];

function logos() {
  return '<div class="logos">' + insurancePlans.map(([name, file]) =>
    `<div class="logo-tile"><img src="assets/${file}" alt="${name}" loading="lazy">
      <span hidden>${name}</span></div>`).join("") + '</div>';
}

function programPanel() {
  return `<div class="program-panel">
    <div><h3>Ohio PASSPORT Waiver Program</h3>
      <p>Contact us about personal care and homemaker services through the Ohio Department of Aging’s PASSPORT program.</p></div>
    ${button("Learn About PASSPORT", "passport.html")}
  </div>`;
}

const faqs = [
  ["What type of care do you provide?", "We provide non-medical personal care and homemaker services at home."],
  ["How do I get started?", "Contact us to discuss your needs, service availability, and next steps."],
  ["Do you offer medical or skilled nursing services?", "No. Our services are non-medical personal care and homemaker support."],
  ["What insurance plans do you work with?", "Visit our Insurance & Programs page and contact us to confirm your specific coverage."],
  ["Can I receive PASSPORT services?", "Eligibility and service authorization must be confirmed through the appropriate program process."],
  ["Where do you provide services?", "We are based in Cleveland, Ohio. Contact us to confirm availability at your address."]
];

function faqList() {
  return '<div class="faq-list">' + faqs.map(([q,a]) => '<details><summary>' + q + '</summary><p>' + a +
    '</p></details>').join("") + '</div>';
}

function home() {
  return `<section class="hero"><div class="container hero-grid">
    <div class="hero-copy"><div class="kicker">Non-medical home care • Cleveland, Ohio</div>
      <h1>Your home.<br>Your independence.</h1>
      <p>Whether you need care for yourself or support for someone you love, we are here to help with personal care and homemaker services in the comfort of home.</p>
      <div class="action-row">${button("Get Started &rarr;", "intake.html", "orange")}
        ${button("Contact Us", "contact.html", "outline")}</div>
    </div>
    <div class="hero-photo">${photo("hero-img", "Professional caregiver sharing a warm moment with an older woman")}</div>
  </div></section>
  <section class="services-band"><div class="container band-inner">
    <div class="band-title"><h2>Explore our services</h2></div>
    <a class="band-link" href="personal-care.html">${icon("person")} Personal Care <span class="arrow">&rarr;</span></a>
    <a class="band-link" href="homemaker.html">${icon("home")} Homemaker Services <span class="arrow">&rarr;</span></a>
  </div></section>
  <section class="section"><div class="container">
    <div class="section-head"><h2>Home care services</h2><p class="lead">Personal care and homemaker services designed around your daily needs, routines, and preferences.</p></div>
    ${serviceGrid()}
  </div></section>
  <section class="section soft"><div class="container split">
    ${photo("about-img","Caregiver and older man talking together at home")}
    <div class="split-copy"><h2>Welcome to Tiger Home Health Care</h2>
      <p class="lead">Whether you are looking for support for yourself, finding care for a family member, or coordinating a referral as a case manager, we are glad you are here. We understand how important it is to find a home care team you can trust.</p>
      <p>Our goal is to provide dependable, compassionate support while respecting each person’s dignity, independence, cultural background, and personal preferences. We look forward to getting to know you and helping you navigate your next steps.</p>
      <div class="action-row">${button("Get to Know Us", "about.html")}</div>
    </div></div></section>
  <section class="section"><div class="container"><div class="section-head">
    <h2>Insurance and programs</h2>
    <p class="lead">Contact us to verify your plan, benefits, and service authorization.</p></div>
    ${logos()}${programPanel()}<p class="notice">Specific plan participation and coverage must be confirmed.</p>
  </div></section>
  <section class="section soft"><div class="container"><div class="section-head"><h2>Frequently asked questions</h2></div>
    ${faqList()}</div></section>${cta()}`;
}

function about() {
  const values = [
    ["target", "Our Mission", "To provide respectful, dependable non-medical care that supports dignity and independence."],
    ["home", "Our Vision", "A community where older adults can remain connected, comfortable, and supported at home."],
    ["heart", "Our Values", "Compassion, respect, reliability, and attention to each person’s needs."]
  ];
  return pageHero("About Us", "Care that respects your independence.") +
    `<section class="section"><div class="container split">
      ${photo("about-img","Caregiver listening to an older man in his home")}
      <div><h2>Who we are</h2>
        <p class="lead">${company.name} is a non-medical home care agency in Cleveland, Ohio. We provide personal care and homemaker services.</p>
        <p>We take time to listen to individuals, families, and case managers, understand their needs and routines, and communicate clearly throughout the process. Our goal is to make every person feel welcomed, respected, and supported.</p>
        <div class="action-row">${button("Explore Our Services", "services.html", "orange")}</div>
      </div></div></section>
      <section class="section soft"><div class="container pillars">
        ${values.map(([ic,t,d]) => '<article class="pillar">' + icon(ic) + '<h3>' + t + '</h3><p>' + d + '</p></article>').join("")}
      </div></section>${cta()}`;
}

function ourServices() {
  return pageHero("Our Services", "Compassionate, non-medical support for everyday living at home.") +
    `<section class="section"><div class="container">
      <div class="section-head"><h2>Care centered around your needs</h2>
        <p class="lead">Everyone's needs are different. We provide personal care and homemaker services that respect your daily routines, preferences, dignity, and independence.</p></div>
      ${serviceGrid()}
    </div></section>
    <section class="section soft"><div class="container split">
      <div><h2>For families and case managers</h2>
        <p class="lead">Whether you are arranging care for a loved one or coordinating services for a client, we welcome your inquiries and referrals.</p>
        <p>We value clear communication, professional relationships, and collaboration to help clients receive appropriate support based on their individual needs and authorized services.</p>
        <div class="action-row">${button("Discuss a Referral", "contact.html", "orange")}</div>
      </div>
      <div class="commitment-card"><h3>Our commitment to you</h3><ul class="check-list">
        <li>Compassionate, respectful care</li>
        <li>Dependable service</li>
        <li>Clear communication</li>
        <li>Individualized support</li>
        <li>Respect for cultural diversity</li>
        <li>Client dignity and independence</li>
      </ul></div>
    </div></section>` + cta();
}

function detail(s) {
  return pageHero(s.title, s.sub) + `<section class="section"><div class="container split">
    ${photo(s.img, s.title + " at home")}
    <div><h2>How we can help</h2><p class="lead">${s.desc}</p>
      <ul class="check-list">${s.tasks.map(t => '<li>' + t + '</li>').join("")}</ul>
      <div class="action-row">${getStarted()}<a class="text-link" href="services.html">All Services &rarr;</a></div>
    </div></div></section>${cta()}`;
}

function insurance() {
  return pageHero("Insurance & Programs", "Contact us to learn about coverage options for your home care needs.") +
    `<section class="section"><div class="container">
      <div class="section-head"><h2>Health plans and programs</h2>
        <p class="lead">We can help you check whether your health plan and waiver services are supported.</p></div>
      ${logos()}${programPanel()}
      <p class="notice">Coverage varies by plan. Please contact us to confirm participation, benefits, eligibility, and authorization.</p>
      <div class="action-row">${button("Check Coverage", "intake.html", "orange")}</div>
    </div></section>${cta()}`;
}

function passport() {
  return pageHero("Ohio PASSPORT Waiver Program", "Home and community-based support for eligible older adults.") +
    `<section class="section"><div class="container split">
      ${photo("hero-img","Older woman and caregiver talking together at home")}
      <div><div class="kicker">Ohio Department of Aging</div><h2>Support for living at home</h2>
        <p class="lead">Ask us about personal care and homemaker services through Ohio PASSPORT.</p>
        <p>Eligibility, enrollment, and authorized services must be confirmed through the program.</p>
        <div class="action-row">${button("Request Information", "intake.html", "orange")}</div>
      </div></div></section>${cta()}`;
}

function officeMap() {
  const directions = "https://www.google.com/maps/dir/?api=1&destination=" +
    encodeURIComponent(company.address);
  const mapSrc = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2988.9153344204437!2d-81.6004426!3d41.4844352!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8830fc83267e843f%3A0x8da12493444024be!2s11811%20Shaker%20Blvd%20Ste%20120%2C%20Cleveland%2C%20OH%2044120!5e0!3m2!1sen!2sus!4v1797714573919!5m2!1sen!2sus";
  return `<section class="section office-section" aria-labelledby="office-title">
    <div class="container">
      <div class="office-map-card">
        <div class="office-map-copy">
          ${brand()}
          <h2 id="office-title">Visit our Cleveland office</h2>
          <p class="office-address">${company.address}</p>
          <p>We welcome clients, families, and case managers. Please contact our team before visiting so we can make time for you.</p>
          <div class="action-row">
            <a class="btn orange" href="${directions}" target="_blank" rel="noopener noreferrer">Get Directions &rarr;</a>
            <a class="text-link" href="tel:${company.tel}">Call our office</a>
          </div>
        </div>
        <iframe class="office-map" src="${mapSrc}"
          title="Google Maps location of Tiger Home Health Care's Cleveland office"
          loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
      </div>
    </div>
  </section>`;
}

function areas() {
  return pageHero("Service Areas", "Ask about service availability in your community.") +
    `<section class="section"><div class="container split">
      <div><div class="kicker">Cleveland, Ohio</div><h2>Serving the Cleveland area</h2>
        <p class="lead">Our office is in Cleveland. Service availability depends on your location, approved services, and staffing.</p>
        <div class="action-row">${button("Check Availability", "intake.html", "orange")}</div></div>
      <div class="area-card"><h3>Cleveland-area inquiries</h3>
        <details open><summary>Cuyahoga County</summary><p>Contact us to confirm availability at your home address.</p></details>
      </div></div></section>${officeMap()}${cta()}`;
}

function contactInfo() {
  return `<div class="info-grid">
    <div class="info-item"><b>Phone</b><a href="tel:${company.tel}">${company.phone}</a></div>
    <div class="info-item"><b>Fax</b>${company.fax}</div>
    <div class="info-item"><b>Email</b><a href="mailto:${company.email}">${company.email}</a></div>
    <div class="info-item"><b>Office</b>${company.address}</div></div>`;
}

function field(id, label, type = "text", full = false) {
  return '<div class="field' + (full ? ' full' : '') + '"><label for="' + id + '">' + label +
    ' *</label><input id="' + id + '" name="' + id + '" type="' + type + '" required></div>';
}

function inquiryForm(kind) {
  const career = kind === "Career inquiry";
  const label = career ? "Position of interest" : "Service of interest";
  const choices = career ? ["Personal care aide","Homemaker"] : ["Personal Care","Homemaker Services","Both","Not sure"];
  return `<form class="form-card" id="inquiry-form" data-kind="${kind}">
    <h2>${career ? "Employment inquiry" : kind === "Service inquiry" ? "Service inquiry" : "Contact inquiry"}</h2><div class="form-grid">
      ${field("firstName","First name")}${field("lastName","Last name")}
      ${field("phone","Phone","tel")}${field("email","Email","email")}
      <div class="field full"><label for="interest">${label} *</label>
        <select id="interest" name="interest" required><option value="">Select an option</option>
          ${choices.map(x => '<option>' + x + '</option>').join("")}</select></div>
      <div class="field full"><label for="message">Message (optional)</label>
        <textarea id="message" name="message" placeholder="Tell us what you’d like to discuss."></textarea>
      </div></div><p class="form-help">Do not include medical details, Medicaid IDs, Social Security numbers, or other sensitive information.</p>
    <button class="btn orange" type="submit">Open Email Draft &rarr;</button>
    <p class="form-help">This form opens your email app. Nothing is submitted until you send the message.</p>
    <p class="status" role="status" id="form-status"></p>
  </form>`;
}

function careers() {
  return pageHero("Careers", "Explore opportunities in non-medical home care.") +
    `<section class="section soft"><div class="container split">
      <div>${photo("about-img", "Caregiver communicating warmly with a client")}
        <div class="career-copy" style="margin-top:24px"><h2>Join our team</h2>
          <p class="lead">Interested in working as a personal care aide or homemaker? Send us an employment inquiry.</p>
          <p>Contact us to learn about current openings and requirements.</p></div></div>
      ${inquiryForm("Career inquiry")}</div></section>`;
}

function contact() {
  return pageHero("Contact Us", "We’re here to listen and answer your questions.") +
    `<section class="section soft"><div class="container split">
      <div><h2>Get in touch with our team</h2><p class="lead">We welcome questions from clients, families, and case managers. Whether you are exploring services, checking coverage, or arranging a referral, our team is here to help.</p>
        ${contactInfo()}</div>
      ${inquiryForm("General inquiry")}</div></section>` + officeMap();
}

function intake() {
  return pageHero("Request Services", "Ask us about starting non-medical home care services.") +
    `<section class="section soft"><div class="container split">
      <div><h2>Let’s talk about your care needs</h2>
        <p class="lead">Tell us how to contact you and which service you need.</p>
        <ul class="check-list"><li>Discuss your needs</li><li>Confirm coverage and availability</li><li>Review the next steps</li></ul>
        <p class="notice">For your privacy, do not provide detailed health information through this form.</p></div>
      ${inquiryForm("Service inquiry")}</div></section>`;
}

function privacy() {
  return pageHero("Website Privacy", "General website inquiry information.") +
    `<section class="section"><div class="container" style="max-width:780px">
      <h2>Contacting us online</h2><p class="lead">This website uses email-draft forms. They do not send or store form data on this website.</p>
      <p>Please do not send health records, identification numbers, or other confidential information through ordinary email.</p>
      <p>Contact us at <a class="text-link" href="tel:${company.tel}">${company.phone}</a> for information about secure communication.</p>
      <h3 class="privacy-subhead">Office location map</h3><p>The Contact Us and Service Areas pages include an embedded Google Maps location. Your browser connects to Google when the map loads; Google’s own privacy practices apply. You can also call our office for directions.</p>
      <p class="notice">This page describes the website inquiry process and map feature. It is not a HIPAA Notice of Privacy Practices.</p>
    </div></section>`;
}

const views = {
  home, about, services: ourServices, personal: () => detail(services.personal),
  homemaker: () => detail(services.homemaker), insurance, passport, areas, careers, contact, intake,
  faq: () => pageHero("Frequently Asked Questions", "Answers to common questions about Tiger Home Health Care.") +
    '<section class="section"><div class="container">' + faqList() + '</div></section>' + cta(), privacy
};

// Initialize once, after the HTML containers are available.
// This also handles direct page URLs when the data-page attribute is missing.

const pageAliases = {
  "index": "home",
  "index.html": "home",
  "about-us": "about",
  "personal-care": "personal",
  "homemaker-services": "homemaker",
  "service-areas": "areas",
  "insurance-programs": "insurance",
  "contact-us": "contact",
  "request-services": "intake",
  "website-privacy": "privacy"
};

function resolvePage() {
  const path = window.location.pathname || "";
  const name = path.split("/").filter(Boolean).pop() || "home";
  const candidates = [document.body.getAttribute("data-page"), name];
  for (const candidate of candidates) {
    if (!candidate) continue;
    const key = candidate.trim().toLowerCase().replace(/\.html$/, "");
    const page = pageAliases[key] || key;
    if (Object.prototype.hasOwnProperty.call(views, page)) return page;
  }
  return "home";
}

function ensureMount(id, tag, before) {
  let mount = document.getElementById(id);
  if (mount) return mount;
  mount = document.createElement(tag);
  mount.id = id;
  if (before && before.parentNode === document.body) {
    document.body.insertBefore(mount, before);
  } else {
    document.body.appendChild(mount);
  }
  return mount;
}

function initializeTiger() {
  if (!document.body) return;

  // Avoid a blank page if the script tag is above the page markup,
  // or a page uses <main> without the expected ID.
  const mainRoot = document.getElementById("main") ||
    document.querySelector("main") || ensureMount("main", "main");
  if (!mainRoot.id) mainRoot.id = "main";
  if (mainRoot.getAttribute("data-tiger-initialized") === "true") return;
  mainRoot.setAttribute("tabindex", "-1");

  const headerRoot = ensureMount("site-header", "div", mainRoot);
  const footerRoot = ensureMount("site-footer", "div");
  const page = resolvePage();

  // Build all templates first. No network response is required to render the site.
  const headerHtml = header(page);
  const mainHtml = views[page]();
  const footerHtml = footer();
  headerRoot.innerHTML = headerHtml;
  mainRoot.innerHTML = mainHtml;
  footerRoot.innerHTML = footerHtml;
  mainRoot.setAttribute("data-tiger-initialized", "true");

  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector("#navigation");

  if (menuButton && navigation) {
    menuButton.addEventListener("click", function () {
      const open = navigation.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(open));
      menuButton.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && navigation.classList.contains("open")) {
        navigation.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open navigation");
        menuButton.focus();
      }
    });
  }

  // A missing insurance logo should not prevent the other pages from working.
  const logoImages = document.querySelectorAll(".logo-tile img");
  Array.prototype.forEach.call(logoImages, function (img) {
    const fallback = function () {
      img.hidden = true;
      img.style.display = "none";
      if (img.nextElementSibling) img.nextElementSibling.hidden = false;
    };
    img.addEventListener("error", fallback);
    if (img.complete && !img.naturalWidth) fallback();
  });

  const form = document.querySelector("#inquiry-form");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (typeof form.reportValidity === "function" && !form.reportValidity()) return;
      const fields = new FormData(form);
      const body = [
        "Name: " + fields.get("firstName") + " " + fields.get("lastName"),
        "Phone: " + fields.get("phone"),
        "Email: " + fields.get("email"),
        "Interest: " + fields.get("interest"),
        "Message: " + fields.get("message")
      ].join("\n");
      const kind = form.getAttribute("data-kind") || "General inquiry";
      const url = "mailto:" + company.email + "?subject=" + encodeURIComponent(kind) +
        "&body=" + encodeURIComponent(body);
      const status = document.querySelector("#form-status");
      if (status) status.textContent = "Your email app should open. Please review and send the draft.";
      window.location.href = url;
    });
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initializeTiger, { once: true });
} else {
  initializeTiger();
}
})();