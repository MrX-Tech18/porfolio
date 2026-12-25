(() => {
  const CONFIG = {
    name: "Justin Gallano",
    monogram: "JG",
    email: "justingallano27@gmail.com",
    availability: "Available for Q1 2027",
  };

  const PROJECTS = [
    {
      id: "01",
      span: "span-7",
      type: "inbox",
      title: "Executive inbox & calendar",
      category: "Email operations",
      description:
        "A practice workflow for sorting a busy inbox and making an executive week easier to scan.",
      tools: "Google Workspace · Calendar",
      brief:
        "A fictional founder needs a clear view of messages, meeting priorities, and follow-ups. This practice project explores a simple inbox taxonomy paired with a considered weekly calendar.",
      deliverables: [
        "Example inbox labels and triage categories",
        "Weekly calendar layout with focus blocks",
        "Draft reply and follow-up checklist",
      ],
      workflow: [
        "Group incoming messages by action, urgency, and owner.",
        "Map meetings and follow-ups into a clear weekly view.",
        "Document a repeatable review routine for the next workday.",
      ],
      preview: `
        <div class="mock-window">
          <div class="mock-window-top"><span class="mock-window-dots"><i></i><i></i><i></i></span><span>Priority inbox · This week</span></div>
          <div class="mock-inbox-row"><div><strong>Review partnership brief</strong><small>Draft reply · Follow up Thursday</small></div><span class="mock-priority">Today</span></div>
          <div class="mock-inbox-row"><div><strong>Project check-in</strong><small>Agenda prepared · 30 min</small></div><span>10:30</span></div>
          <div class="mock-inbox-row"><div><strong>Invoice approval</strong><small>Filed for review</small></div><span>14:00</span></div>
        </div>`,
    },
    {
      id: "02",
      span: "span-5",
      type: "commerce",
      title: "E-commerce order tracker",
      category: "Operations tracking",
      description:
        "A sample spreadsheet view for keeping order, fulfillment, and follow-up details together.",
      tools: "Google Sheets · Excel",
      brief:
        "A fictional small shop wants one place to review recent orders and fulfillment status. This practice tracker demonstrates a tidy structure; it contains sample entries only.",
      deliverables: [
        "Order status and fulfillment columns",
        "Sample status categories and filters",
        "Follow-up and exception notes",
      ],
      workflow: [
        "Choose consistent fields for order, delivery, and customer follow-up.",
        "Use simple status values to make exceptions easy to spot.",
        "Add filters and review notes to support a daily check.",
      ],
      preview: `
        <div class="mock-window">
          <div class="mock-window-top"><span>Order overview</span><span>Sample data</span></div>
          <div class="mock-table">
            <span class="mock-table-head">Order</span><span class="mock-table-head">Item</span><span class="mock-table-head">Status</span><span class="mock-table-head">Due</span>
            <span>#1048</span><span>Desk set</span><span class="mock-status">Packed</span><span>Jun 18</span>
            <span>#1049</span><span>Journal</span><span class="mock-status">In transit</span><span>Jun 19</span>
            <span>#1050</span><span>Gift box</span><span class="mock-status">Review</span><span>Jun 20</span>
          </div>
        </div>`,
    },
    {
      id: "03",
      span: "span-6",
      type: "social",
      title: "Social content calendar",
      category: "Content coordination",
      description:
        "A lightweight calendar connecting content themes, draft status, and the next publishing step.",
      tools: "Notion · Google Sheets · Canva",
      brief:
        "A fictional independent brand is preparing a small batch of social posts. This practice calendar shows how ideas can move from draft to review and scheduling.",
      deliverables: [
        "Two-week sample publishing plan",
        "Content themes and draft prompts",
        "Review and scheduling status fields",
      ],
      workflow: [
        "Group posts into a few repeatable content themes.",
        "Record each draft, owner, and approval status.",
        "Prepare the next batch of assets and captions for review.",
      ],
      preview: `
        <div class="mock-social">
          <div class="mock-social-card"><small>01 · In draft</small><strong>A quieter start to the week</strong><small>Behind the scenes</small></div>
          <div class="mock-social-card"><small>02 · In review</small><strong>Three ways to make space</strong><small>Helpful tip</small></div>
          <div class="mock-social-card"><small>03 · Scheduled</small><strong>Made with care, every day</strong><small>Product story</small></div>
        </div>`,
    },
    {
      id: "04",
      span: "span-6",
      type: "support",
      title: "Customer support workflow",
      category: "Customer experience",
      description:
        "A sample support queue with clear ownership, response status, and a respectful escalation path.",
      tools: "Shared inbox · Help center",
      brief:
        "A fictional online business wants customer questions to be handled consistently. This demonstration outlines a simple queue and response workflow without claiming real service outcomes.",
      deliverables: [
        "Example inquiry categories",
        "Response and follow-up checklist",
        "Escalation notes for complex questions",
      ],
      workflow: [
        "Sort requests by topic and the next action required.",
        "Use approved response guidance while keeping replies personal.",
        "Record unresolved items and pass them to the right contact.",
      ],
      preview: `
        <div class="mock-window mock-tickets">
          <div class="mock-window-top"><span>Support queue</span><span>Example workflow</span></div>
          <div class="mock-ticket"><strong>Delivery question</strong><small>Order status checked · Reply drafted</small><em>In progress</em></div>
          <div class="mock-ticket"><strong>Product details</strong><small>Help article shared</small><em>Replied</em></div>
          <div class="mock-ticket"><strong>Change request</strong><small>Needs team confirmation</small><em>Escalate</em></div>
        </div>`,
    },
    {
      id: "05",
      span: "span-7",
      type: "operations",
      title: "Business operations dashboard",
      category: "Business support",
      description:
        "A conceptual overview that brings task status, due dates, and weekly priorities into one view.",
      tools: "Google Sheets · Notion",
      brief:
        "This fictional operations dashboard demonstrates how a small team might make recurring tasks and handoffs easier to review. All figures and labels are illustrative, not client data.",
      deliverables: [
        "Illustrative task and priority overview",
        "Weekly review prompts",
        "Owner and next-step tracking",
      ],
      workflow: [
        "Collect recurring tasks and agree on a useful status vocabulary.",
        "Surface ownership, due dates, and items needing attention.",
        "Use a short weekly review to keep the view current.",
      ],
      preview: `
        <div class="mock-window mock-dashboard">
          <div class="mock-window-top"><span>Operations · Weekly view</span><span>Illustrative</span></div>
          <div class="mock-kpis">
            <div class="mock-kpi"><small>Open tasks</small><strong>12 items</strong></div>
            <div class="mock-kpi"><small>Needs review</small><strong>03 items</strong></div>
            <div class="mock-kpi"><small>Next check-in</small><strong>Friday</strong></div>
          </div>
          <div class="mock-chart" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></div>
        </div>`,
    },
  ];

  const setText = (selector, value) => {
    const element = document.querySelector(selector);
    if (element) element.textContent = value;
  };

  setText("#header-monogram", CONFIG.monogram);
  setText("#header-name", CONFIG.name);
  setText("#hero-caption-name", CONFIG.name);
  setText("#footer-name", CONFIG.name);
  setText("#year", new Date().getFullYear());
  const emailLink = document.getElementById("contact-email-display");
  emailLink.textContent = CONFIG.email;
  emailLink.href = `mailto:${CONFIG.email}`;
  document
    .querySelectorAll("#header-availability [data-availability]")
    .forEach((element) => {
      element.textContent = CONFIG.availability;
    });
  document
    .querySelectorAll(".hero-proofline [data-availability]")
    .forEach((element) => {
      element.textContent = CONFIG.availability;
    });
  document
    .querySelectorAll(".contact-status [data-availability]")
    .forEach((element) => {
      element.textContent = `${CONFIG.availability} · Remote worldwide`;
    });

  const portfolioGrid = document.getElementById("portfolio-grid");
  const caseModal = document.getElementById("case-modal");
  const drawerBody = document.getElementById("drawer-body");
  const modalClose = document.getElementById("drawer-close");
  let activeProjectIndex = 0;
  let previousFocus = null;
  let toastTimer;

  const revealObserver =
    "IntersectionObserver" in window
      ? new IntersectionObserver(
          (entries, observer) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                observer.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.12 },
        )
      : null;

  function observeReveals(root = document) {
    root.querySelectorAll(".reveal:not(.is-visible)").forEach((element) => {
      if (revealObserver) revealObserver.observe(element);
      else element.classList.add("is-visible");
    });
  }

  function renderProjects() {
    portfolioGrid.innerHTML = PROJECTS.map(
      (project, index) => `
        <article class="project-card ${project.span} reveal">
          <button
            class="project-preview"
            type="button"
            data-project-index="${index}"
            aria-label="View practice case study: ${project.title}"
          >
            <span class="project-art project-art--${project.type}" aria-hidden="true">
              ${project.preview}
            </span>
          </button>
          <div class="project-card-meta">
            <span>${project.category}</span>
            <span>Practice project · ${project.id}</span>
          </div>
          <h3 class="project-title">${project.title}</h3>
          <p class="project-desc">${project.description}</p>
          <div class="project-card-footer">
            <span><strong>Tools:</strong> ${project.tools}</span>
            <button class="project-open-link" type="button" data-project-index="${index}">
              View case study <span aria-hidden="true">↗</span>
            </button>
          </div>
        </article>
      `,
    ).join("");

    portfolioGrid
      .querySelectorAll("[data-project-index]")
      .forEach((button) => {
        button.addEventListener("click", () => {
          openCaseStudy(Number(button.dataset.projectIndex));
        });
      });
    observeReveals(portfolioGrid);
  }

  function openCaseStudy(index) {
    const project = PROJECTS[index];
    if (!project) {
      throw new RangeError(`Unknown project index: ${index}`);
    }

    const isOpen = caseModal.classList.contains("is-open");
    if (!isOpen) {
      previousFocus = document.activeElement;
    }
    activeProjectIndex = index;
    drawerBody.innerHTML = `
      <p class="eyebrow"><span>${project.category}</span></p>
      <h2 class="case-study-title" id="case-title" tabindex="-1">${project.title}</h2>
      <p class="case-study-brief">${project.brief}</p>
      <section class="case-study-block">
        <h3>Practice scope</h3>
        <p class="project-desc">A fictional scenario built to demonstrate process and organization. No client results are implied.</p>
      </section>
      <section class="case-study-block">
        <h3>What the example includes</h3>
        <ul>${project.deliverables.map((item) => `<li>${item}</li>`).join("")}</ul>
      </section>
      <section class="case-study-block">
        <h3>Workflow</h3>
        <ol>${project.workflow.map((step) => `<li>${step}</li>`).join("")}</ol>
      </section>
      <section class="case-study-block">
        <h3>Tools</h3>
        <p class="project-desc">${project.tools}</p>
      </section>
      <div class="case-study-preview" aria-hidden="true">
        <div class="project-art project-art--${project.type}">${project.preview}</div>
      </div>
    `;

    caseModal.classList.add("is-open");
    caseModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    if (isOpen) {
      drawerBody.querySelector(".case-study-title").focus();
    } else {
      modalClose.focus();
    }
  }

  function closeCaseStudy() {
    if (!caseModal.classList.contains("is-open")) return;
    caseModal.classList.remove("is-open");
    caseModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (previousFocus instanceof HTMLElement) previousFocus.focus();
  }

  renderProjects();
  observeReveals();

  modalClose.addEventListener("click", closeCaseStudy);
  caseModal.addEventListener("click", (event) => {
    if (event.target === caseModal) closeCaseStudy();
  });
  document.getElementById("drawer-prev").addEventListener("click", () => {
    openCaseStudy((activeProjectIndex - 1 + PROJECTS.length) % PROJECTS.length);
  });
  document.getElementById("drawer-next").addEventListener("click", () => {
    openCaseStudy((activeProjectIndex + 1) % PROJECTS.length);
  });

  document.querySelectorAll(".service-trigger").forEach((button) => {
    button.addEventListener("click", () => {
      const row = button.closest(".service-row");
      const shouldOpen = !row.classList.contains("is-open");
      document.querySelectorAll(".service-row").forEach((serviceRow) => {
        serviceRow.classList.remove("is-open");
        serviceRow
          .querySelector(".service-trigger")
          .setAttribute("aria-expanded", "false");
        serviceRow
          .querySelector(".service-panel")
          .setAttribute("aria-hidden", "true");
      });
      if (shouldOpen) {
        row.classList.add("is-open");
        button.setAttribute("aria-expanded", "true");
        row.querySelector(".service-panel").setAttribute("aria-hidden", "false");
      }
    });
  });

  const mobileDrawer = document.getElementById("mobile-drawer");
  const menuOpen = document.getElementById("menu-open");
  const menuClose = document.getElementById("menu-close");

  function setMobileMenu(open, restoreFocus = false) {
    mobileDrawer.classList.toggle("is-open", open);
    mobileDrawer.setAttribute("aria-hidden", String(!open));
    menuOpen.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
    if (open) menuClose.focus();
    else if (restoreFocus) menuOpen.focus();
  }

  menuOpen.addEventListener("click", () => setMobileMenu(true));
  menuClose.addEventListener("click", () => setMobileMenu(false, true));
  document.querySelectorAll(".mobile-link, .mobile-drawer-contact").forEach((link) => {
    link.addEventListener("click", () => setMobileMenu(false));
  });
  document.querySelector(".mobile-drawer .brand").addEventListener("click", () => {
    setMobileMenu(false);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (caseModal.classList.contains("is-open")) {
        closeCaseStudy();
      } else if (mobileDrawer.classList.contains("is-open")) {
        setMobileMenu(false, true);
      }
      return;
    }

    if (event.key !== "Tab") return;
    const focusContainer = caseModal.classList.contains("is-open")
      ? caseModal
      : mobileDrawer.classList.contains("is-open")
        ? mobileDrawer
        : null;
    if (!focusContainer) return;
    const focusable = [...focusContainer.querySelectorAll(
      'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
    )];
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  const toast = document.getElementById("toast");
  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2800);
  }

  document.getElementById("copy-email-btn").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(CONFIG.email);
      showToast("Email address copied");
    } catch {
      const temporaryInput = document.createElement("textarea");
      temporaryInput.value = CONFIG.email;
      temporaryInput.setAttribute("readonly", "");
      temporaryInput.style.position = "fixed";
      temporaryInput.style.opacity = "0";
      document.body.appendChild(temporaryInput);
      temporaryInput.select();
      const copied =
        typeof document.execCommand === "function" &&
        document.execCommand("copy");
      temporaryInput.remove();
      showToast(
        copied
          ? "Email address copied"
          : `Copy unavailable — email ${CONFIG.email}`,
      );
    }
  });

  const inquiryForm = document.getElementById("inquiry-form");
  const submitButton = document.getElementById("submit-inquiry-btn");
  const networkError = document.getElementById("form-network-error");
  const originalButtonMarkup = submitButton.innerHTML;
  let isSubmitting = false;
  const fieldErrors = {
    name: document.getElementById("err-name"),
    email: document.getElementById("err-email"),
    message: document.getElementById("err-message"),
  };

  Object.entries(fieldErrors).forEach(([field, error]) => {
    document.getElementById(`f-${field}`).addEventListener("input", () => {
      error.hidden = true;
    });
  });

  inquiryForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    const name = document.getElementById("f-name").value.trim();
    const email = document.getElementById("f-email").value.trim();
    const role = document.getElementById("f-role").value.trim();
    const service = document.getElementById("f-service").value;
    const message = document.getElementById("f-message").value.trim();
    const emailIsValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    fieldErrors.name.hidden = Boolean(name);
    fieldErrors.email.hidden = emailIsValid;
    fieldErrors.message.hidden = Boolean(message);
    networkError.hidden = true;
    networkError.textContent = "";

    if (!name || !emailIsValid || !message) {
      const firstInvalid = !name
        ? document.getElementById("f-name")
        : !emailIsValid
          ? document.getElementById("f-email")
          : document.getElementById("f-message");
      firstInvalid.focus();
      return;
    }

    isSubmitting = true;
    submitButton.disabled = true;
    submitButton.setAttribute("aria-busy", "true");
    submitButton.textContent = "Sending inquiry…";

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, role, service, message }),
      });
      const contentType = response.headers.get("content-type") || "";
      if (!contentType.toLowerCase().includes("application/json")) {
        throw new Error(
          response.status === 403 || response.status === 404
            ? "The contact service is unavailable. Please try again later."
            : "The contact service returned an unexpected response.",
        );
      }
      const result = await response.json();
      if (!response.ok || !result.success) {
        throw new Error(result.error || "Unable to send your inquiry right now.");
      }

      inquiryForm.reset();
      showToast("Thank you — your inquiry has been sent.");
    } catch (error) {
      networkError.textContent =
        error.message || "Unable to send your inquiry right now.";
      networkError.hidden = false;
      networkError.focus?.();
    } finally {
      isSubmitting = false;
      submitButton.disabled = false;
      submitButton.removeAttribute("aria-busy");
      submitButton.innerHTML = originalButtonMarkup;
    }
  });
})();
