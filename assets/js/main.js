      /* =====================================================================
       CENTRAL CONFIGURATION — Edit owner details & projects in one place
    ===================================================================== */
      const CONFIG = {
        name: "Justin Gallano",
        monogram: "JG.",
        email: "justingallano27@gmail.com",
        availability: "Available for Q1 2027",
      };

      const PROJECTS = [
        {
          id: "01",
          span: "span-7",
          title: "Inbox Management System",
          category: "Email Operations",
          shortDesc:
            "A categorized inbox architecture using color-coded labels, automated routing filters, and calm drafted executive replies.",
          tools: "Gmail, Google Workspace, Filter Rules",
          deliverables: [
            "Label taxonomy & color system",
            "Automated routing filter rules",
            "4 reusable reply templates",
            "Daily 15-min triage SOP",
          ],
          brief:
            "Created as a demonstration for a fictional boutique consulting founder receiving 120+ daily emails. The goal was to separate urgent client inquiries from invoices, scheduling, and newsletters so the founder only opens the Priority view.",
          workflow: [
            "Audited recurring email senders and grouped them into 5 clear action buckets.",
            "Built automated filters to skip the inbox for newsletters and route receipts directly to Invoices.",
            "Drafted warm, concise executive response templates for discovery calls and follow-ups.",
          ],
          preview: `
          <div class="mockup-frame">
            <div class="mockup-bar"><span class="mockup-dots"><i></i><i></i><i></i></span><span>Inbox · Priority View (Zero Backlog)</span></div>
            <div class="inbox-row">
              <span class="tag tag-olive">Priority</span>
              <div><strong>Claire Bennett</strong> — Updated Q1 Strategy Proposal</div>
              <span style="color:var(--muted-ink);font-size:0.6rem;">9:42 AM</span>
            </div>
            <div class="inbox-row">
              <span class="tag tag-sage">Client Reply</span>
              <div><strong>Marco Silva</strong> — Confirmed Thursday Zoom slot</div>
              <span style="color:var(--muted-ink);font-size:0.6rem;">10:15 AM</span>
            </div>
            <div class="inbox-row">
              <span class="tag tag-taupe">Invoices</span>
              <div><strong>Studio North</strong> — Invoice #1042 Paid Receipt</div>
              <span style="color:var(--muted-ink);font-size:0.6rem;">11:02 AM</span>
            </div>
            <div style="padding:0.75rem;background:var(--mockup-soft-row);font-size:0.64rem;line-height:1.5;color:var(--muted-ink);">
              <strong style="color:var(--olive);text-transform:uppercase;letter-spacing:0.06em;font-size:0.56rem;">Drafted Executive Reply:</strong><br/>
              “Hi Claire — Thank you for sending the updated deck. I’ve placed it in our Thursday review folder and blocked 30 minutes at 2:00 PM EST to walk through next steps.”
            </div>
          </div>`,
        },
        {
          id: "02",
          span: "span-5",
          title: "Executive Calendar Management",
          category: "Scheduling & Time Design",
          shortDesc:
            "A weekly executive schedule designed with protected deep-work blocks, travel buffers, and dual-timezone alignment.",
          tools: "Google Calendar, Zoom, Timezone Planner",
          deliverables: [
            "Color-coded calendar taxonomy",
            "Recurring focus-time blocks",
            "15-min post-meeting buffers",
            "Weekly briefing summary",
          ],
          brief:
            "A practice calendar built for a fictional agency CEO working across Manila (PHT) and New York (EST). Designed to reduce meeting fatigue and reserve mornings for strategic work.",
          workflow: [
            "Clustered external client calls into Tuesday–Thursday afternoon windows.",
            "Protected 9:00–11:30 AM daily as uninterrupted Deep Work blocks.",
            "Added concise agendas and Zoom links to every calendar invite 24 hours ahead.",
          ],
          preview: `
          <div class="mockup-frame">
            <div class="mockup-bar"><span class="mockup-dots"><i></i><i></i><i></i></span><span>Week View · EST / PHT</span></div>
            <div class="cal-grid">
              <div class="cal-col">
                <div class="cal-head">Mon</div>
                <div class="cal-block cal-sage">Deep Work<br/>9–11 AM</div>
                <div class="cal-block cal-taupe">Admin Sync<br/>1:00 PM</div>
              </div>
              <div class="cal-col">
                <div class="cal-head">Tue</div>
                <div class="cal-block cal-olive">Client Call<br/>10:00 AM</div>
                <div class="cal-block cal-taupe">Buffer 15m</div>
                <div class="cal-block cal-sage">Strategy<br/>2–4 PM</div>
              </div>
              <div class="cal-col">
                <div class="cal-head">Wed</div>
                <div class="cal-block cal-sage">Deep Work<br/>9–12 PM</div>
                <div class="cal-block cal-olive">Team Review<br/>3:00 PM</div>
              </div>
              <div class="cal-col">
                <div class="cal-head">Thu</div>
                <div class="cal-block cal-olive">Partner Call<br/>11:00 AM</div>
                <div class="cal-block cal-taupe">Travel Prep</div>
              </div>
              <div class="cal-col">
                <div class="cal-head">Fri</div>
                <div class="cal-block cal-sage">Planning<br/>9–11 AM</div>
                <div class="cal-block cal-taupe">Inbox Zero</div>
              </div>
            </div>
          </div>`,
        },
        {
          id: "03",
          span: "span-6",
          title: "Data Entry & Spreadsheet Management",
          category: "Operations Tracking",
          shortDesc:
            "A structured Google Sheets client onboarding and expense tracker with dropdown statuses and summary formulas.",
          tools: "Google Sheets, Excel",
          deliverables: [
            "Cleaned contact database",
            "Status dropdown validation",
            "Automated COUNTIF summary",
            "Consistent date/currency formatting",
          ],
          brief:
            "A demonstration workbook created for a fictional interior design studio to track vendor orders, client deliverables, and project status in one calm, error-free view.",
          workflow: [
            "Standardized column headers, date formats, and currency formatting.",
            "Added data-validation dropdowns to prevent inconsistent status entries.",
            "Applied subtle conditional formatting and top-level summary formulas.",
          ],
          preview: `
          <div class="mockup-frame">
            <div class="mockup-bar"><span class="mockup-dots"><i></i><i></i><i></i></span><span>Client Tracker · Summary Active</span></div>
            <table class="sheet-table">
              <thead><tr><th>Client</th><th>Deliverable</th><th>Status</th><th>Due</th></tr></thead>
              <tbody>
                <tr><td>Aurelia Studio</td><td>Onboarding Packet</td><td><span class="tag tag-olive">Complete</span></td><td>Jan 12</td></tr>
                <tr><td>Harbor &amp; Co.</td><td>Vendor Sheet Audit</td><td><span class="tag tag-sage">In Review</span></td><td>Jan 16</td></tr>
                <tr><td>Sora Interiors</td><td>Sample Logistics</td><td><span class="tag tag-taupe">Scheduled</span></td><td>Jan 19</td></tr>
                <tr style="background:var(--mockup-highlight-row);font-weight:600;"><td>Total Active</td><td>3 Records</td><td>1 Done / 2 Open</td><td>=COUNTA()</td></tr>
              </tbody>
            </table>
          </div>`,
        },
        {
          id: "04",
          span: "span-6",
          title: "Business Research & Documentation",
          category: "Research & Briefs",
          shortDesc:
            "An executive-ready market research report featuring a concise summary, organized findings, references, and next steps.",
          tools: "Google Docs, Notion, Online Research",
          deliverables: [
            "1-page executive summary",
            "Structured vendor comparison",
            "Hyperlinked source references",
            "Actionable recommendations",
          ],
          brief:
            "A sample research brief comparing three project-management platforms for a fictional 8-person remote agency, formatted for quick decision-making.",
          workflow: [
            "Gathered pricing, core features, and collaboration limits from official documentation.",
            "Distilled raw notes into a scannable comparison matrix and pros/cons summary.",
            "Formatted the final brief in Google Docs with clear headings and source links.",
          ],
          preview: `
          <div class="mockup-frame report-mock">
            <div style="font-size:0.56rem;letter-spacing:0.14em;text-transform:uppercase;color:var(--olive);font-weight:600;">Research Brief · Internal Use</div>
            <div style="font-family:var(--font-serif);font-size:1.15rem;margin-top:0.2rem;color:var(--charcoal);">Remote Operations Tool Comparison</div>
            <div class="report-cols">
              <div style="font-size:0.62rem;color:var(--muted-ink);line-height:1.5;">
                <strong style="color:var(--charcoal);">Executive Summary</strong><br/>
                Comparing Notion, Trello, and Asana for async task visibility, SOP storage, and ease of client onboarding.
              </div>
              <div style="font-size:0.6rem;border-left:1px solid var(--taupe-light);padding-left:0.65rem;line-height:1.55;">
                <strong style="color:var(--olive);">Key Findings</strong><br/>
                • Lowest friction: Trello<br/>
                • Best docs hub: Notion<br/>
                • Rec: Notion + Slack
              </div>
            </div>
          </div>`,
        },
        {
          id: "05",
          span: "span-5",
          title: "Canva Social Media Design",
          category: "Brand Graphics",
          shortDesc:
            "A cohesive trio of branded social media graphics unified by Organic Modern typography, warm ivory tones, and calm spacing.",
          tools: "Canva, Brand Style Guide",
          deliverables: [
            "3 editable Canva templates",
            "Typography & color palette sheet",
            "Quote, tip & carousel cover layouts",
            "Export-ready PNG & PDF files",
          ],
          brief:
            "A demonstration social media kit built for a fictional wellness coach, focusing on elevated editorial typography and easy template reuse.",
          workflow: [
            "Established a restrained color system using ivory, deep olive, and warm taupe.",
            "Paired editorial serif headlines with clean sans-serif microcopy.",
            "Organized master frames in Canva for fast weekly caption swaps.",
          ],
          preview: `
          <div class="canva-trio">
            <div class="canva-tile" style="background:#414B3D;color:#F7F5EF;">
              <span style="font-size:0.5rem;letter-spacing:0.12em;text-transform:uppercase;color:#A8B5A0;">Journal</span>
              <span style="font-family:var(--font-serif);font-size:0.9rem;line-height:1.15;">Slow down to scale clearly.</span>
              <span style="font-size:0.5rem;">01 / 05</span>
            </div>
            <div class="canva-tile" style="background:#EEE9DF;color:#292B27;">
              <span style="font-size:0.5rem;letter-spacing:0.12em;text-transform:uppercase;color:#414B3D;">Tip</span>
              <span style="font-family:var(--font-serif);font-size:0.86rem;line-height:1.15;">Three habits for a calm Monday.</span>
              <span style="font-size:0.5rem;color:#5B5D56;">Swipe &rarr;</span>
            </div>
            <div class="canva-tile" style="background:#F7F5EF;color:#292B27;border:1px solid #B7A99A;">
              <span style="font-size:0.5rem;letter-spacing:0.12em;text-transform:uppercase;color:#414B3D;">Reminder</span>
              <span style="font-family:var(--font-serif);font-style:italic;font-size:0.88rem;line-height:1.15;">Progress loves structure.</span>
              <span style="font-size:0.5rem;color:#414B3D;">Save post</span>
            </div>
          </div>`,
        },
        {
          id: "06",
          span: "span-7",
          title: "Social Media Content Planning",
          category: "Content Calendar",
          shortDesc:
            "A structured monthly publishing calendar organizing posting dates, content pillars, drafted captions, and approval statuses.",
          tools: "Notion, Google Sheets, Canva",
          deliverables: [
            "2-week sample content calendar",
            "4 rotating content themes",
            "Sample captions & hashtags",
            "Approval & scheduling tracker",
          ],
          brief:
            "A practice content calendar designed for a fictional boutique e-commerce studio to replace last-minute posting with a calm, predictable publishing rhythm.",
          workflow: [
            "Mapped weekly content pillars (Education, Behind the Scenes, Product Story, Reminder).",
            "Drafted concise captions matched to each visual format.",
            "Built a status column (Draft → Review → Scheduled) for smooth founder approval.",
          ],
          preview: `
          <div class="mockup-frame">
            <div class="mockup-bar"><span class="mockup-dots"><i></i><i></i><i></i></span><span>Content Calendar · January Batch</span></div>
            <table class="sheet-table">
              <thead><tr><th>Date</th><th>Theme</th><th>Sample Caption Opening</th><th>Status</th></tr></thead>
              <tbody>
                <tr><td>Tue, Jan 13</td><td>Behind the Scenes</td><td>“A quiet look at how we prep orders each morning…”</td><td><span class="tag tag-olive">Scheduled</span></td></tr>
                <tr><td>Thu, Jan 15</td><td>Education</td><td>“Three simple ways to organize your desk for focus.”</td><td><span class="tag tag-sage">Approved</span></td></tr>
                <tr><td>Sat, Jan 17</td><td>Product Story</td><td>“Crafted in small batches with natural finishes.”</td><td><span class="tag tag-taupe">In Draft</span></td></tr>
              </tbody>
            </table>
          </div>`,
        },
      ];

      /* =====================================================================
       HYDRATE CONFIG
    ===================================================================== */
      document.getElementById("header-monogram").textContent = CONFIG.monogram;
      document.getElementById("header-name").textContent = CONFIG.name;
      document.getElementById("hero-caption-name").textContent = CONFIG.name;
      document.getElementById("footer-name").textContent = CONFIG.name;
      document.getElementById("contact-email-display").textContent =
        CONFIG.email;
      document.getElementById("year").textContent = new Date().getFullYear();

      const portfolioGrid = document.getElementById("portfolio-grid");
      const caseModal = document.getElementById("case-modal");
      const drawerBody = document.getElementById("drawer-body");
      let activeProjectIndex = 0;

      function renderProjects() {
        portfolioGrid.innerHTML = PROJECTS.map(
          (project, index) => `
            <article class="project-card ${project.span} reveal">
              <button
                type="button"
                class="project-preview"
                data-project-index="${index}"
                aria-label="Open case study: ${project.title}"
              >
                <div class="project-meta-top">
                  <span class="project-number">${project.id}</span>
                  <span class="project-cat">${project.category}</span>
                </div>
                <div style="margin-top: 1rem">${project.preview}</div>
              </button>
              <h3 class="project-title">${project.title}</h3>
              <p class="project-desc">${project.shortDesc}</p>
              <div class="project-details-bar">
                <span class="project-tools"><strong>Tools:</strong> ${project.tools}</span>
                <span class="editorial-link" aria-hidden="true">Explore Case Study &rarr;</span>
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
      }

      function openCaseStudy(index) {
        const project = PROJECTS[index];
        if (!project) {
          throw new RangeError(`Unknown project index: ${index}`);
        }

        activeProjectIndex = index;
        const deliverables = project.deliverables
          .map((item) => `<li>${item}</li>`)
          .join("");
        const workflow = project.workflow
          .map(
            (step, stepIndex) => `
              <li style="display:grid;grid-template-columns:2.5rem 1fr;gap:0.75rem;padding:0.75rem 0;border-bottom:1px solid var(--taupe-light);">
                <span class="project-number">0${stepIndex + 1}</span>
                <span>${step}</span>
              </li>
            `,
          )
          .join("");

        drawerBody.innerHTML = `
          <div>
            <span class="eyebrow">${project.category}</span>
            <h2 class="section-title" id="drawer-title" style="margin-top:0.75rem">${project.title}</h2>
            <p class="project-desc" style="margin-top:1rem">${project.brief}</p>
            <div style="margin-top:2rem">
              <h3 class="quality-title">Key Deliverables</h3>
              <ul class="service-items" style="margin-top:1rem">${deliverables}</ul>
            </div>
            <div style="margin-top:2rem">
              <h3 class="quality-title">Workflow</h3>
              <ol style="list-style:none;margin-top:0.75rem">${workflow}</ol>
            </div>
            <div style="margin-top:2rem">
              <h3 class="quality-title">Project Preview</h3>
              <div style="margin-top:1rem">${project.preview}</div>
            </div>
            <p class="project-tools" style="margin-top:1.5rem"><strong>Tools:</strong> ${project.tools}</p>
          </div>
        `;

        caseModal.classList.add("is-open");
        caseModal.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
      }

      renderProjects();

      function closeCaseStudy() {
        caseModal.classList.remove("is-open");
        caseModal.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
      }

      document
        .getElementById("drawer-close")
        .addEventListener("click", closeCaseStudy);
      caseModal.addEventListener("click", (e) => {
        if (e.target === caseModal) closeCaseStudy();
      });
      document.getElementById("drawer-prev").addEventListener("click", () => {
        openCaseStudy(
          (activeProjectIndex - 1 + PROJECTS.length) % PROJECTS.length,
        );
      });
      document.getElementById("drawer-next").addEventListener("click", () => {
        openCaseStudy((activeProjectIndex + 1) % PROJECTS.length);
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && caseModal.classList.contains("is-open"))
          closeCaseStudy();
      });

      /* =====================================================================
       SERVICES ACCORDION
    ===================================================================== */
      document.querySelectorAll(".service-trigger").forEach((btn) => {
        btn.addEventListener("click", () => {
          const row = btn.closest(".service-row");
          const isOpen = row.classList.contains("is-open");
          document.querySelectorAll(".service-row").forEach((r) => {
            r.classList.remove("is-open");
            r.querySelector(".service-trigger").setAttribute(
              "aria-expanded",
              "false",
            );
          });
          if (!isOpen) {
            row.classList.add("is-open");
            btn.setAttribute("aria-expanded", "true");
          }
        });
      });

      /* =====================================================================
       MOBILE DRAWER
    ===================================================================== */
      const mobileDrawer = document.getElementById("mobile-drawer");
      const menuOpen = document.getElementById("menu-open");
      const menuClose = document.getElementById("menu-close");

      function setMobileMenu(open) {
        mobileDrawer.classList.toggle("is-open", open);
        mobileDrawer.setAttribute("aria-hidden", String(!open));
        menuOpen.setAttribute("aria-expanded", String(open));
        document.body.style.overflow = open ? "hidden" : "";
      }
      menuOpen.addEventListener("click", () => setMobileMenu(true));
      menuClose.addEventListener("click", () => setMobileMenu(false));
      document.querySelectorAll(".mobile-link").forEach((link) => {
        link.addEventListener("click", () => setMobileMenu(false));
      });

      /* =====================================================================
       COPY EMAIL & TOAST
    ===================================================================== */
      const toast = document.getElementById("toast");
      let toastTimer;
      function showToast(msg) {
        toast.textContent = msg;
        toast.classList.add("is-visible");
        clearTimeout(toastTimer);
        toastTimer = setTimeout(
          () => toast.classList.remove("is-visible"),
          2400,
        );
      }

      document
        .getElementById("copy-email-btn")
        .addEventListener("click", () => {
          const ta = document.createElement("textarea");
          ta.value = CONFIG.email;
          document.body.appendChild(ta);
          ta.select();
          document.execCommand("copy");
          document.body.removeChild(ta);
          showToast("Email copied to clipboard");
        });

      /* =====================================================================
       CONTACT FORM VALIDATION & SUBMISSION
    ===================================================================== */
      const inquiryForm = document.getElementById("inquiry-form");
      const formNetworkError = document.getElementById("form-network-error");
      const submitInquiryBtn = document.getElementById("submit-inquiry-btn");

      inquiryForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        let valid = true;

        const name = document.getElementById("f-name").value.trim();
        const email = document.getElementById("f-email").value.trim();
        const role = document.getElementById("f-role").value.trim();
        const service = document.getElementById("f-service").value;
        const message = document.getElementById("f-message").value.trim();

        const errName = document.getElementById("err-name");
        const errEmail = document.getElementById("err-email");
        const errMessage = document.getElementById("err-message");

        formNetworkError.style.display = "none";
        formNetworkError.replaceChildren();

        errName.style.display = name ? "none" : "block";
        if (!name) valid = false;

        const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
        errEmail.style.display = emailOk ? "none" : "block";
        if (!emailOk) valid = false;

        errMessage.style.display = message ? "none" : "block";
        if (!message) valid = false;

        if (!valid) return;

        if (window.location.protocol === "file:") {
          formNetworkError.textContent =
            "The contact form needs the Vercel API. Open the deployed site or run it locally with `vercel dev`.";
          formNetworkError.style.display = "block";
          showToast("Open the site through Vercel to send");
          return;
        }

        const originalButtonText = submitInquiryBtn.textContent;
        submitInquiryBtn.disabled = true;
        submitInquiryBtn.textContent = "Sending Inquiry...";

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
                ? "The contact API is unavailable. Open the deployed site or run it locally with `vercel dev`."
                : "The contact service returned an unexpected response. Please try again later.",
            );
          }
          const result = await response.json();

          if (!response.ok || !result.success) {
            throw new Error(
              result.error || "Unable to send your inquiry right now.",
            );
          }

          inquiryForm.reset();
          showToast("Inquiry sent successfully");
        } catch (error) {
          formNetworkError.textContent =
            error.message || "Unable to send your inquiry right now.";
          formNetworkError.style.display = "block";
          showToast("Send failed — see the form message");
        } finally {
          submitInquiryBtn.disabled = false;
          submitInquiryBtn.textContent = originalButtonText;
        }
      });

      /* =====================================================================
       INTERSECTION OBSERVER REVEALS
    ===================================================================== */
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1 },
      );

      document
        .querySelectorAll(".reveal")
        .forEach((el) => observer.observe(el));
