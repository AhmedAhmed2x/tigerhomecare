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
    sub: "Respectful help with everyday personal routines.",
    desc: "Get help with daily personal routines while maintaining dignity, privacy, and independence at home.",
    tasks: ["Bathing and grooming", "Dressing assistance", "Mobility assistance", "Assistance with daily routines"],
    img: "personal-img",
    href: "personal-care.html",
    icon: "person"
  },
  homemaker: {
    title: "Homemaker Services",
    sub: "Practical help with everyday household tasks.",
    desc: "Get help with daily household tasks to keep your home comfortable and organized.",
    tasks: ["Light housekeeping", "Laundry", "Meal preparation", "Household assistance"],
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
      <p>Personal care and homemaker services to help you feel comfortable and independent in your own home.</p>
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
    <div class="section-head"><h2>Home care services</h2><p class="lead">Help with daily personal routines and household tasks.</p></div>
    ${serviceGrid()}
  </div></section>
  <section class="section soft"><div class="container split">
    ${photo("about-img","Caregiver and older man talking together at home")}
    <div class="split-copy"><div class="kicker">About Tiger Home Health Care</div>
      <h2>Care that respects your independence</h2>
      <p class="lead">We believe every person deserves dignity, respect, and meaningful support in their own home.</p>
      <p>Our team helps with daily routines and works with you to understand your preferences and needs.</p>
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
        <p>We work with individuals and families to understand their needs, preferences, and routines.</p>
        <div class="action-row">${button("Explore Our Services", "services.html", "orange")}</div>
      </div></div></section>
      <section class="section soft"><div class="container pillars">
        ${values.map(([ic,t,d]) => '<article class="pillar">' + icon(ic) + '<h3>' + t + '</h3><p>' + d + '</p></article>').join("")}
      </div></section>${cta()}`;
}
function ourServices() {
  return pageHero("Our Services", "Non-medical support with daily living at home.") +
    '<section class="section"><div class="container">' + serviceGrid() + '</div></section>' + cta();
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
function areas() {
  return pageHero("Service Areas", "Ask about service availability in your community.") +
    `<section class="section"><div class="container split">
      <div><div class="kicker">Cleveland, Ohio</div><h2>Serving the Cleveland area</h2>
        <p class="lead">Our office is in Cleveland. Service availability depends on your location, approved services, and staffing.</p>
        <div class="action-row">${button("Check Availability", "intake.html", "orange")}</div></div>
      <div class="area-card"><h3>Cleveland-area inquiries</h3>
        <details open><summary>Cuyahoga County</summary><p>Contact us to confirm availability at your home address.</p></details>
        <p class="notice">Office: ${company.address}</p>
        <div class="action-row"><a class="text-link" target="_blank" rel="noopener"
          href="https://www.google.com/maps/search/?api=1&query=11811+Shaker+Blvd+Suite+120+Cleveland+OH+44120">
          View office location &rarr;</a></div>
      </div></div></section>${cta()}`;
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
      <div><h2>Get in touch with our team</h2><p class="lead">Speak with us about services, coverage, or general questions.</p>
        ${contactInfo()}${button("View Office Map", "https://www.google.com/maps/search/?api=1&query=11811+Shaker+Blvd+Cleveland+OH+44120")}</div>
      ${inquiryForm("General inquiry")}</div></section>`;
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
      <p class="notice">This page describes the website inquiry process. It is not a HIPAA Notice of Privacy Practices.</p>
    </div></section>`;
}
const views = {
  home, about, services: ourServices, personal: () => detail(services.personal),
  homemaker: () => detail(services.homemaker), insurance, passport, areas, careers, contact, intake,
  faq: () => pageHero("Frequently Asked Questions", "Answers to common questions about Tiger Home Health Care.") +
    '<section class="section"><div class="container">' + faqList() + '</div></section>' + cta(), privacy
};
const page = document.body.dataset.page || "home";
document.querySelector("#site-header").innerHTML = header(page);
document.querySelector("#main").innerHTML = (views[page] || home)();
document.querySelector("#site-footer").innerHTML = footer();
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#navigation");
menuButton.addEventListener("click", () => {
  const open = navigation.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && navigation.classList.contains("open")) {
    navigation.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
    menuButton.focus();
  }
});
document.querySelectorAll(".logo-tile img").forEach(img => {
  const fallback = () => { img.hidden = true; img.style.display = "none"; img.nextElementSibling.hidden = false; };
  img.addEventListener("error", fallback);
  if (img.complete && !img.naturalWidth) fallback();
});
const form = document.querySelector("#inquiry-form");
if (form) form.addEventListener("submit", event => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const fields = new FormData(form);
  const body = ["Name: " + fields.get("firstName") + " " + fields.get("lastName"),
    "Phone: " + fields.get("phone"), "Email: " + fields.get("email"),
    "Interest: " + fields.get("interest"), "Message: " + fields.get("message")].join("\n");
  const url = "mailto:" + company.email + "?subject=" + encodeURIComponent(form.dataset.kind) +
    "&body=" + encodeURIComponent(body);
  document.querySelector("#form-status").textContent = "Your email app should open. Please review and send the draft.";
  window.location.href = url;
});
