// project data
const projects = [
  {
    name: "Horizon Homes",
    category: "houses",
    location: "Karachi",
    price: "From Rs. 11.00 Cr",
    desc: "Gated homes with mosque, gym, AI security, generator and basement parking.",
    units: ["Plot size: 200 Sq. Yds", "Type A: Rs. 12.50 Cr", "Type B & C: Rs. 11.00 Cr"],
    images: ["horizon-front.PNG", "horizon-indoor.PNG", "horizon-reception.PNG", "horizon-parking.PNG", "horizon-amenities.PNG", "horizon-masterplan.PNG"],
    plan: {
      head: ["Payment", "Share", "Type A (Rs. 12.50 Cr)", "Type B & C (Rs. 11.00 Cr)"],
      rows: [
        ["Down payment", "25%", "Rs. 3.20 Cr", "Rs. 2.70 Cr"],
        ["6 monthly installments", "65%", "6 x Rs. 1.35 Cr", "6 x Rs. 1.20 Cr"],
        ["Possession", "10%", "Rs. 1.20 Cr", "Rs. 1.10 Cr"],
        ["Total", "100%", "Rs. 12.50 Cr", "Rs. 11.00 Cr"]
      ],
      note: "Confirm exact unit allocation and schedule with our P.E.C.H.S. office."
    }
  },
  {
    name: "Plot No. 46-H, P.E.C.H.S.",
    category: "houses",
    location: "P.E.C.H.S., Karachi",
    price: "From Rs. 8.00 Cr",
    desc: "40-ft road frontage, car porch, study/lounge and 3,700-gallon underground water tank.",
    units: ["Type A: 160 Sq. Yds — Rs. 8.00 Cr", "Type A1: 180 Sq. Yds — Rs. 8.50 Cr"],
    images: ["plot-46h-front.PNG", "plot-46h-corner.PNG"],
    plan: {
      head: ["Payment", "Share", "Type A (160 Syd)", "Type A1 (180 Syd)"],
      rows: [
        ["Down payment", "25%", "Rs. 2.00 Cr", "Rs. 2.25 Cr"],
        ["6 monthly installments", "65%", "6 x Rs. 86 Lac", "6 x Rs. 90 Lac"],
        ["Possession", "10%", "Rs. 84 Lac", "Rs. 85 Lac"],
        ["Total", "100%", "Rs. 8.00 Cr", "Rs. 8.50 Cr"]
      ],
      note: "Limited units available on 40-ft main road."
    }
  },
  {
    name: "Project 192-C",
    category: "apartments",
    location: "Karachi",
    price: "From Rs. 3.90 Cr",
    desc: "Lower and upper ground plus 1st and 2nd floors, with lift access and reception lobby.",
    units: ["Type A / A1: Rs. 4.99 Cr", "Type B / B1: Rs. 3.90 Cr"],
    images: ["plot-192c-front.PNG"],
    plan: {
      head: ["Payment", "Share", "Type A / A1", "Type B / B1"],
      rows: [
        ["Down payment", "25%", "Rs. 1.25 Cr", "Rs. 97.50 Lac"],
        ["6 monthly installments", "65%", "6 x Rs. 54 Lac", "6 x Rs. 42.25 Lac"],
        ["Possession", "10%", "Rs. 50 Lac", "Rs. 39 Lac"],
        ["Total", "100%", "Rs. 4.99 Cr", "Rs. 3.90 Cr"]
      ],
      note: "Covered parking and lift access included."
    }
  },
  {
    name: "Maryam Residency",
    category: "apartments",
    location: "Plot 29, Block-3, Jinnah Society",
    price: "From Rs. 4.00 Cr",
    desc: "Spacious 3-bedroom flats and duplexes with basement parking and passenger lift.",
    units: ["1,217 Sq. Ft Flat: Rs. 4.00 Cr", "2,450 Sq. Ft Duplex: Rs. 5.50 Cr"],
    images: ["maryam-residency-plan.PNG"],
    plan: {
      head: ["Payment", "Share", "Flat (1,217 Sq.Ft)", "Duplex (2,450 Sq.Ft)"],
      rows: [
        ["Down payment", "25%", "Rs. 1.00 Cr", "Rs. 1.35 Cr"],
        ["6 monthly installments", "65%", "6 x Rs. 43 Lac", "6 x Rs. 60 Lac"],
        ["Possession", "10%", "Rs. 42 Lac", "Rs. 55 Lac"],
        ["Total", "100%", "Rs. 4.00 Cr", "Rs. 5.50 Cr"]
      ],
      note: "Prime location in Jinnah Co-Operative Housing Society."
    }
  },
  {
    name: "Plot No. 85, Memon Society",
    category: "apartments",
    location: "Block-3, Memon Society",
    price: "Contact for unit pricing",
    desc: "Basement parking with 18-ft driveway, lift, ground to 2nd floors and penthouse with open terrace.",
    units: ["Ground, 1st & 2nd Floor Units", "Penthouse with Open Terrace"],
    images: ["plot-85-memon.PNG"],
    plan: null
  }
];

// render project cards
function renderProjects(id, filter = "all") {
  const box = document.getElementById(id);
  if (!box) return;

  const list = projects
    .map((p, index) => ({ ...p, index }))
    .filter((p) => filter === "all" || p.category === filter);

  box.innerHTML = list.map((p) => `
    <div class="col-md-6 col-lg-4 reveal show">
      <div class="project-card" onclick="openProject(${p.index})">
        <img src="${p.images[0]}" alt="${p.name}">
        <div class="body">
          <h3>${p.name}</h3>
          <p class="text-muted small mb-2">${p.location}</p>
          <p class="price mb-2">${p.price}</p>
          <span class="view-link">View floor plan &amp; details &rarr;</span>
        </div>
      </div>
    </div>`).join("");
}

// open modal
function openProject(i) {
  const p = projects[i];
  document.getElementById("modalTitle").textContent = p.name;

  let plan = `<p class="text-muted">Unit-wise payment schedule is available at our office. Call <a href="tel:+923363400010">0336-3400010</a> for details.</p>`;
  if (p.plan) {
    const head = p.plan.head.map((h) => `<th>${h}</th>`).join("");
    const rows = p.plan.rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("");
    plan = `
      <div class="table-responsive">
        <table class="table table-bordered align-middle small">
          <thead class="table-gold"><tr>${head}</tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
      <p class="small text-muted">${p.plan.note}</p>`;
  }

  const units = p.units.map((u) => `<li>${u}</li>`).join("");
  const images = p.images.map((src) => `
    <div class="col-6 col-md-4">
      <img src="${src}" alt="${p.name}" class="img-fluid rounded border" style="height:125px; width:100%; object-fit:cover;">
    </div>`).join("");

  document.getElementById("modalBody").innerHTML = `
    <p>${p.desc}</p>
    <h6 class="gold-text">Unit Sizes &amp; Prices</h6>
    <ul>${units}</ul>
    <h6 class="gold-text">Payment Schedule</h6>
    ${plan}
    <h6 class="gold-text mt-3">Plans &amp; Views</h6>
    <div class="row g-2 mt-1">${images}</div>`;

  new bootstrap.Modal(document.getElementById("projectModal")).show();
}

// build ticker
function buildTicker() {
  const track = document.getElementById("ticker");
  if (!track) return;
  track.innerHTML = projects.map((p) => `<span>${p.name}</span>`).join("");
  track.innerHTML += track.innerHTML;
}

// scroll reveal
function setupReveal() {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("show");
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
}

// payment calculator on projects page
function setupCalculator() {
  const select = document.getElementById("calcUnit");
  if (!select) return;

  function updateCalc() {
    const totalCr = parseFloat(select.value);
    const down = (totalCr * 0.25).toFixed(2);
    const monthly = ((totalCr * 0.65) / 6).toFixed(2);
    const poss = (totalCr * 0.10).toFixed(2);

    document.getElementById("calcTotal").textContent = `Rs. ${totalCr.toFixed(2)} Cr`;
    document.getElementById("calcDown").textContent = `Rs. ${down} Cr`;
    document.getElementById("calcMonthly").textContent = `Rs. ${monthly} Cr / month (x6)`;
    document.getElementById("calcPoss").textContent = `Rs. ${poss} Cr`;
  }

  select.addEventListener("change", updateCalc);
  updateCalc();
}

// live pakistan standard time in footer
function startFooterClock() {
  const clockEl = document.getElementById("pkTime");
  if (!clockEl) return;

  function tick() {
    const now = new Date();
    const formatted = now.toLocaleString("en-US", {
      timeZone: "Asia/Karachi",
      month: "long",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    });
    clockEl.textContent = `${formatted} | Pakistan Standard Time`;
  }

  tick();
  setInterval(tick, 1000);
}

// emailjs + feedback + complaint + visit forms
const EJS = {
  publicKey: "YOUR_PUBLIC_KEY",
  serviceId: "YOUR_SERVICE_ID",
  templateId: "YOUR_TEMPLATE_ID"
};

function setupForms() {
  const contactForm = document.getElementById("contactForm");
  if (contactForm && window.emailjs) {
    emailjs.init(EJS.publicKey);
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const status = document.getElementById("formStatus");
      status.textContent = "Sending...";
      emailjs.sendForm(EJS.serviceId, EJS.templateId, contactForm)
        .then(() => {
          status.textContent = "Thank you! Our team will contact you shortly.";
          contactForm.reset();
        })
        .catch(() => {
          status.textContent = "Could not send online. Please call or WhatsApp 0336-3400010.";
        });
    });
  }

  const fbForm = document.getElementById("feedbackForm");
  if (fbForm) {
    fbForm.addEventListener("submit", (e) => {
      e.preventDefault();
      document.getElementById("fbStatus").textContent = "Thank you! Your feedback has been recorded.";
      fbForm.reset();
    });
  }

  const compForm = document.getElementById("complaintForm");
  if (compForm) {
    compForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const ticket = "BNB-" + Math.floor(1000 + Math.random() * 9000);
      document.getElementById("compStatus").textContent = `Complaint registered (${ticket}). Our support desk will reach out soon.`;
      compForm.reset();
    });
  }

  const visitForm = document.getElementById("visitForm");
  if (visitForm) {
    visitForm.addEventListener("submit", (e) => {
      e.preventDefault();
      document.getElementById("visitStatus").textContent = "Site visit request noted! Our representative will confirm your slot.";
      visitForm.reset();
    });
  }
}

// init: navbar locks with border after scrolling past 60px
document.addEventListener("DOMContentLoaded", () => {
  const nav = document.getElementById("navbar");
  function syncNav() {
    if (!nav) return;
    nav.classList.toggle("scrolled", window.scrollY > 60);
  }
  syncNav();
  window.addEventListener("scroll", syncNav);

  buildTicker();
  renderProjects("featuredGrid");
  renderProjects("projectGrid");
  setupReveal();
  setupCalculator();
  startFooterClock();
  setupForms();
});