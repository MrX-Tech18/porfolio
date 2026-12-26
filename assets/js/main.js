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
      title: "Business administration & digital files",
      category: "Administrative support",
      description:
        "An illustrative folder and records system for keeping shared business information findable and consistent.",
      tools: "Google Drive · Google Sheets",
      brief:
        "A fictional small business has shared documents spread across loosely named folders and needs a clearer way to store and retrieve everyday records.",
      problem:
        "Inconsistent file names and unclear folder ownership make it harder to locate current documents and maintain reliable records.",
      objectives: [
        "Create a simple, consistent folder structure.",
        "Make file names and document status easier to scan.",
        "Outline a repeatable routine for keeping records current.",
      ],
      deliverables: [
        "Illustrative shared-drive folder map",
        "File naming and versioning guide",
        "Sample records index and upkeep checklist",
      ],
      workflow: [
        "Group sample materials by business function and record type.",
        "Define naming conventions that surface dates and document status.",
        "Create an index and a short review checklist for ongoing maintenance.",
      ],
      outcome:
        "A practical demonstration of how a team could make common records easier to find and maintain; no real business data or measured results are represented.",
      preview: `
        <div class="mock-window">
          <div class="mock-window-top"><span>Shared drive · Sample structure</span><span>Illustrative</span></div>
          <div class="mock-inbox-row"><div><strong>▾ Operations</strong><small>Policies · Vendors · Records</small></div><span>Folder</span></div>
          <div class="mock-inbox-row"><div><strong>▾ Finance</strong><small>Invoices · Expenses · Reports</small></div><span>Folder</span></div>
          <div class="mock-inbox-row"><div><strong>2026-06_vendor-invoice_review.pdf</strong><small>Finance / Invoices · Sample naming</small></div><span>File</span></div>
        </div>`,
    },
    {
      id: "02",
      span: "span-5",
      type: "commerce",
      title: "Google Sheets business tracker",
      category: "Spreadsheet management",
      description:
        "A sample tracker layout that brings task owners, due dates, and next actions into one reviewable view.",
      tools: "Google Sheets · Microsoft Excel",
      brief:
        "A fictional small team wants one place to review recurring operational tasks and the items that need attention.",
      problem:
        "Status updates live in separate notes, making ownership and upcoming deadlines difficult to review together.",
      objectives: [
        "Choose clear fields that support a quick weekly review.",
        "Make status, owner, and due date easy to scan.",
        "Highlight follow-ups without inventing performance metrics.",
      ],
      deliverables: [
        "Sample task and owner tracker",
        "Consistent status categories and filters",
        "Weekly review prompts and follow-up notes",
      ],
      workflow: [
        "Set up columns for task, owner, due date, status, and next action.",
        "Use plain-language status options and filterable headers.",
        "Add a short review checklist for overdue or blocked items.",
      ],
      outcome:
        "A structured sample that demonstrates how shared work can be made easier to review; all entries are fictional examples.",
      preview: `
        <div class="mock-window">
          <div class="mock-window-top"><span>Weekly task tracker</span><span>Sample data</span></div>
          <div class="mock-table">
            <span class="mock-table-head">Task</span><span class="mock-table-head">Owner</span><span class="mock-table-head">Status</span><span class="mock-table-head">Next</span>
            <span>Supplier records</span><span>Team</span><span class="mock-status">Review</span><span>Check</span>
            <span>Meeting notes</span><span>Ops</span><span class="mock-status">Ready</span><span>File</span>
            <span>Content draft</span><span>Marketing</span><span class="mock-status">In progress</span><span>Review</span>
          </div>
        </div>`,
    },
    {
      id: "03",
      span: "span-6",
      type: "social",
      title: "Social media content calendar",
      category: "Content coordination",
      description:
        "A sample publishing plan connecting content themes, caption drafts, assets, and review status.",
      tools: "Notion · Google Sheets · Canva",
      brief:
        "A fictional independent brand is preparing a small batch of social posts. This practice calendar shows how ideas can move from draft to review and scheduling.",
      problem:
        "Ideas, drafts, graphics, and scheduled posts are tracked separately, making it difficult to see what needs attention next.",
      objectives: [
        "Put planned posts and publishing dates in one view.",
        "Track the status of captions and creative assets.",
        "Make review and scheduling responsibilities clear.",
      ],
      deliverables: [
        "Illustrative two-week publishing calendar",
        "Content themes and caption prompts",
        "Asset, review, and scheduling status fields",
      ],
      workflow: [
        "Group posts into a few repeatable content themes.",
        "Track each caption, asset, owner, and approval status.",
        "Prepare a clear handoff for the next publishing step.",
      ],
      outcome:
        "A small, illustrative planning system for coordinating a content batch; sample post concepts are not published client work.",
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
      title: "Customer support response system",
      category: "Customer support",
      description:
        "A sample support queue with clear ownership, response status, and a respectful escalation path.",
      tools: "Shared inbox · Help center",
      brief:
        "A fictional online business wants customer questions to be handled consistently. This demonstration outlines a simple queue and response workflow without claiming real service outcomes.",
      problem:
        "Without shared guidance, similar questions may receive inconsistent answers and unresolved issues can be missed.",
      objectives: [
        "Group incoming questions into practical categories.",
        "Support clear, brand-appropriate first replies.",
        "Make unresolved issues and escalations visible.",
      ],
      deliverables: [
        "Example inquiry categories and queue fields",
        "Editable response template examples",
        "Follow-up and escalation checklist",
      ],
      workflow: [
        "Sort requests by topic and the next action required.",
        "Use approved response guidance while keeping replies personal.",
        "Record unresolved items and pass them to the right contact.",
      ],
      outcome:
        "An illustrative framework for organized customer communication; no live support work or customer outcomes are claimed.",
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
      type: "trello",
      title: "Trello project management workflow",
      category: "Project coordination",
      description:
        "A simple project board that makes task ownership, progress, and the next handoff visible.",
      tools: "Trello",
      brief:
        "A fictional small team is preparing a product update with tasks shared across a few contributors.",
      problem:
        "Work is discussed across messages, but owners, current status, and pending approvals are not visible in one place.",
      objectives: [
        "Give each task a clear owner and next step.",
        "Show review and approval tasks separately from active work.",
        "Keep the board lightweight and easy to maintain.",
      ],
      deliverables: [
        "Sample board columns and task cards",
        "Owner, due date, and checklist conventions",
        "Weekly board review and handoff routine",
      ],
      workflow: [
        "Group cards into To do, In progress, In review, and Done.",
        "Add an owner, due date, and checklist to each sample card.",
        "Use comments to record blockers and the next handoff.",
      ],
      outcome:
        "A fictional project workflow that demonstrates clear task visibility and handoffs, without implying a real project or delivery result.",
      preview: `
        <div class="mock-kanban">
          <div class="mock-kanban-column"><strong>To do</strong><span>Confirm brief</span><span>Gather assets</span></div>
          <div class="mock-kanban-column"><strong>In progress</strong><span>Draft update</span></div>
          <div class="mock-kanban-column"><strong>In review</strong><span>Review copy</span></div>
        </div>`,
    },
    {
      id: "06",
      span: "span-5",
      type: "email",
      title: "Email management & inbox organization",
      category: "Email operations",
      description:
        "A sample inbox triage and weekly calendar routine for making priorities and follow-ups visible.",
      tools: "Gmail · Google Calendar",
      brief:
        "A fictional founder receives a mix of requests, scheduling notes, and decisions in one busy inbox.",
      problem:
        "Action items, time-sensitive messages, and meeting follow-ups compete for attention without a consistent review routine.",
      objectives: [
        "Separate messages by action, timing, and owner.",
        "Make upcoming meetings and preparation needs easy to scan.",
        "Create a repeatable follow-up rhythm.",
      ],
      deliverables: [
        "Sample inbox labels and triage guide",
        "Weekly calendar view with preparation notes",
        "Draft reply and follow-up checklist",
      ],
      workflow: [
        "Sort example messages into action, waiting, reference, and scheduling groups.",
        "Add clear next actions and due dates to a follow-up list.",
        "Review calendar context before preparing draft replies or meeting notes.",
      ],
      outcome:
        "An illustrative organization system intended to make the next action clearer; no inbox access or real message handling is claimed.",
      preview: `
        <div class="mock-window">
          <div class="mock-window-top"><span>Priority inbox · Sample view</span><span>Illustrative</span></div>
          <div class="mock-inbox-row"><div><strong>Review partnership brief</strong><small>Draft reply · Follow up Friday</small></div><span class="mock-priority">Today</span></div>
          <div class="mock-inbox-row"><div><strong>Project check-in</strong><small>Agenda to prepare · 30 min</small></div><span>10:30</span></div>
          <div class="mock-inbox-row"><div><strong>Invoice approval</strong><small>Filed for review</small></div><span>Next</span></div>
        </div>`,
    },
    {
      id: "07",
      span: "span-7",
      type: "sop",
      title: "Standard operating procedure documentation",
      category: "Research & documentation",
      description:
        "A concise sample SOP that turns a recurring task into clear, repeatable steps and ownership.",
      tools: "Google Docs · Notion",
      brief:
        "A fictional team wants to document its weekly process for preparing and sharing meeting notes.",
      problem:
        "The task depends on informal knowledge, so preparation and follow-through can vary when someone else takes it on.",
      objectives: [
        "Explain the purpose, owner, and timing of the process.",
        "Break the routine into clear, actionable steps.",
        "Include a final review and escalation point.",
      ],
      deliverables: [
        "Sample SOP with scope and owner fields",
        "Step-by-step meeting preparation checklist",
        "Completion and handoff checklist",
      ],
      workflow: [
        "Map the task from preparation through final distribution.",
        "Write each step in plain language with a visible completion cue.",
        "Add a review note for exceptions and process updates.",
      ],
      outcome:
        "A practice document showing how routine knowledge can be captured for review; it is not an adopted client procedure.",
      preview: `
        <div class="mock-window">
          <div class="mock-window-top"><span>Procedure · Sample document</span><span>v1.0</span></div>
          <div class="mock-sop-body"><strong>Weekly meeting notes</strong><small>Owner: Operations · Review: Weekly</small>
            <ol><li>Confirm attendees and agenda.</li><li>Capture decisions and assigned actions.</li><li>Share notes and record follow-ups.</li></ol>
          </div>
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
            <span>Self-initiated demo · ${project.id}</span>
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
      <p class="case-study-brief">${project.description}</p>
      <section class="case-study-block">
        <h3>Business scenario</h3>
        <p class="project-desc">${project.brief}</p>
      </section>
      <section class="case-study-block">
        <h3>Problem statement</h3>
        <p class="project-desc">${project.problem}</p>
      </section>
      <section class="case-study-block">
        <h3>Project objectives</h3>
        <ul>${project.objectives.map((item) => `<li>${item}</li>`).join("")}</ul>
      </section>
      <section class="case-study-block">
        <h3>My approach</h3>
        <ol>${project.workflow.map((step) => `<li>${step}</li>`).join("")}</ol>
      </section>
      <section class="case-study-block">
        <h3>Sample deliverables</h3>
        <ul>${project.deliverables.map((item) => `<li>${item}</li>`).join("")}</ul>
      </section>
      <section class="case-study-block">
        <h3>Tools utilized</h3>
        <p class="project-desc">${project.tools}</p>
      </section>
      <section class="case-study-block">
        <h3>Expected outcome</h3>
        <p class="project-desc">${project.outcome}</p>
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
