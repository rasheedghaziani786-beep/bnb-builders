// navbar scroll effect
const navbar = document.getElementById("navbar");
if (navbar) {
  window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 40);
  });
}

// scroll reveal animation
const reveals = document.querySelectorAll(".reveal");
function handleReveal() {
  reveals.forEach((el) => {
    const top = el.getBoundingClientRect().top;
    if (top < window.innerHeight - 60) {
      el.classList.add("show");
    }
  });
}
window.addEventListener("scroll", handleReveal);
window.addEventListener("load", handleReveal);

// pakistan live clock in footer
const pkTimeEl = document.getElementById("pkTime");
function updatePkTime() {
  if (!pkTimeEl) return;
  const now = new Date();
  pkTimeEl.textContent = now.toLocaleString("en-PK", {
    timeZone: "Asia/Karachi",
    dateStyle: "medium",
    timeStyle: "medium"
  });
}
updatePkTime();
setInterval(updatePkTime, 1000);

// projects data & modal (used on home and projects page)
const projects = [
  {
    name: "BNB Horizon",
    area: "PECHS Block-2, Near Kashmir Road",
    size: "4 & 5 Bed Apartments",
    price: "PKR 2.8 Crore",
    status: "Booking Open",
    img: "horizon-front.PNG",
    gallery: [
      "horizon-front.PNG",
      "horizon-reception.PNG",
      "horizon-indoor.PNG",
      "horizon-amenities.PNG",
      "horizon-parking.PNG",
      "horizon-masterplan.PNG"
    ],
    plan: [
      ["Booking (25%)", "PKR 70,00,000"],
      ["Installment 1 (Month 2)", "PKR 35,00,000"],
      ["Installment 2 (Month 4)", "PKR 35,00,000"],
      ["Installment 3 (Month 6)", "PKR 35,00,000"],
      ["On Possession (25%)", "PKR 70,00,000"]
    ]
  },
  {
    name: "Plot # 46-H Residence",
    area: "PECHS Block-6",
    size: "240 Sq. Yards Corner",
    price: "PKR 6.2 Crore",
    status: "Under Construction",
    img: "plot-46h-front.PNG",
    gallery: ["plot-46h-front.PNG", "plot-46h-inside.PNG"],
    plan: [
      ["Booking (25%)", "PKR 1,55,00,000"],
      ["Installment 1 (Month 2)", "PKR 77,50,000"],
      ["Installment 2 (Month 4)", "PKR 77,50,000"],
      ["Installment 3 (Month 6)", "PKR 77,50,000"],
      ["On Possession (25%)", "PKR 1,55,00,000"]
    ]
  },
  {
    name: "Plot # 192-C Corner",
    area: "Jinnah Society",
    size: "300 Sq. Yards Luxury House",
    price: "PKR 7.5 Crore",
    status: "Ready Soon",
    img: "plot-192c-front.PNG",
    gallery: ["plot-192c-front.PNG"],
    plan: [
      ["Booking (25%)", "PKR 1,87,50,000"],
      ["Installment 1 (Month 2)", "PKR 93,75,000"],
      ["Installment 2 (Month 4)", "PKR 93,75,000"],
      ["Installment 3 (Month 6)", "PKR 93,75,000"],
      ["On Possession (25%)", "PKR 1,87,50,000"]
    ]
  },
  {
    name: "BNB Royal Duplex",
    area: "Memon Society",
    size: "200 Sq. Yards Duplex",
    price: "PKR 4.4 Crore",
    status: "Booking Open",
    img: "royal-duplex-front.PNG",
    gallery: ["royal-duplex-front.PNG"],
    plan: [
      ["Booking (25%)", "PKR 1,10,00,000"],
      ["Installment 1 (Month 2)", "PKR 55,00,000"],
      ["Installment 2 (Month 4)", "PKR 55,00,000"],
      ["Installment 3 (Month 6)", "PKR 55,00,000"],
      ["On Possession (25%)", "PKR 1,10,00,000"]
    ]
  },
  {
    name: "Maryam Residency",
    area: "PECHS Block-2",
    size: "3 Bed Modern Apartment",
    price: "PKR 2.1 Crore",
    status: "Limited Units",
    img: "maryam-residency-plan.PNG",
    gallery: ["maryam-residency-plan.PNG"],
    plan: [
      ["Booking (25%)", "PKR 52,50,000"],
      ["Installment 1 (Month 2)", "PKR 26,25,000"],
      ["Installment 2 (Month 4)", "PKR 26,25,000"],
      ["Installment 3 (Month 6)", "PKR 26,25,000"],
      ["On Possession (25%)", "PKR 52,50,000"]
    ]
  }
];

function openProjectModal(index) {
  const p = projects[index];
  if (!p) return;

  const titleEl = document.getElementById("mTitle");
  const areaEl = document.getElementById("mArea");
  const sizeEl = document.getElementById("mSize");
  const priceEl = document.getElementById("mPrice");
  const statusEl = document.getElementById("mStatus");
  const mainImgEl = document.getElementById("mMainImg");
  const thumbsEl = document.getElementById("mThumbs");
  const planBodyEl = document.getElementById("mPlanBody");
  const waBtnEl = document.getElementById("mWaBtn");
  const modalEl = document.getElementById("projectModal");

  if (titleEl) titleEl.textContent = p.name;
  if (areaEl) areaEl.textContent = p.area;
  if (sizeEl) sizeEl.textContent = p.size;
  if (priceEl) priceEl.textContent = p.price;
  if (statusEl) statusEl.textContent = p.status;
  if (mainImgEl) mainImgEl.src = p.img;

  if (thumbsEl) {
    thumbsEl.innerHTML = "";
    p.gallery.forEach((src) => {
      const thumb = document.createElement("img");
      thumb.src = src;
      thumb.alt = p.name;
      thumb.style.cssText =
        "width:64px;height:48px;object-fit:cover;border-radius:6px;cursor:pointer;border:2px solid #c87d28;";
      thumb.onclick = () => {
        if (mainImgEl) mainImgEl.src = src;
      };
      thumbsEl.appendChild(thumb);
    });
  }

  if (planBodyEl) {
    planBodyEl.innerHTML = p.plan
      .map((row) => `<tr><td>${row[0]}</td><td><strong>${row[1]}</strong></td></tr>`)
      .join("");
  }

  if (waBtnEl) {
    const msg = encodeURIComponent(
      `Assalam-o-Alaikum BNB Builders, mujhe ${p.name} (${p.price}) ki booking aur payment plan ki details chahiye.`
    );
    waBtnEl.href = `https://wa.me/923363400010?text=${msg}`;
  }

  if (modalEl && typeof bootstrap !== "undefined") {
    bootstrap.Modal.getOrCreateInstance(modalEl).show();
  }
}

// project filter on projects page
const filterButtons = document.querySelectorAll(".filter-btn");
const projectItems = document.querySelectorAll(".project-item");
filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const filter = btn.dataset.filter;
    projectItems.forEach((item) => {
      const match = filter === "all" || item.dataset.category === filter;
      item.style.display = match ? "" : "none";
    });
  });
});

// installment calculator on projects page
const calcBtn = document.getElementById("calcBtn");
if (calcBtn) {
  calcBtn.addEventListener("click", () => {
    const price = Number(document.getElementById("calcProject")?.value || 28000000);
    const downPct = Number(document.getElementById("calcDownPct")?.value || 25);
    const months = Number(document.getElementById("calcMonths")?.value || 6);

    const downPayment = Math.round((price * downPct) / 100);
    const remaining = price - downPayment;
    const monthly = Math.round(remaining / months);

    const fmt = (num) => "PKR " + num.toLocaleString("en-PK");
    const downEl = document.getElementById("calcDownOut");
    const monthlyEl = document.getElementById("calcMonthlyOut");
    const totalEl = document.getElementById("calcTotalOut");

    if (downEl) downEl.textContent = fmt(downPayment);
    if (monthlyEl) monthlyEl.textContent = fmt(monthly);
    if (totalEl) totalEl.textContent = fmt(price);
  });
  calcBtn.click();
}

// contact form submit
const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const msgBox = document.getElementById("formSuccess");
    if (msgBox) {
      msgBox.classList.remove("d-none");
      msgBox.textContent =
        "Shukriya! Aapka paigham mil gaya hai—BNB Builders ki team jald rabta karegi.";
    }
    contactForm.reset();
  });
}
