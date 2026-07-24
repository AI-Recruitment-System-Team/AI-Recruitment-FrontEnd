/**
 * TALENTAI RECRUITMENT SYSTEM - MAIN APP CONTROLLER
 * Manages modern navigation, left fixed sidebar layouts, quick role switcher, toasts, and lightweight confetti.
 */

window.App = {
  async init() {
    await this.renderNavbar();
    this.renderSidebar();
    this.renderFooter();
  },

  async renderNavbar() {
    const navContainer = document.getElementById("main-navbar");
    if (!navContainer) return;

    const userRes = await mockApi.getCurrentUser();
    const user = userRes.data;
    const isRecruiter = user && user.role === "recruiter";
    const currentPath = window.location.pathname.split("/").pop() || "index.html";

    navContainer.innerHTML = `
      <nav class="navbar navbar-expand-lg border-bottom sticky-top bg-white py-2 shadow-sm">
        <div class="container-fluid px-lg-4">
          <a class="navbar-brand d-flex align-items-center gap-2 fw-bold text-dark fs-5 me-4" href="index.html">
            <span class="brand-logo-badge">T</span>
            <span>Talent<span class="text-primary-brand">AI</span></span>
          </a>

          <button class="navbar-toggler border-0 shadow-none p-1" type="button" data-bs-toggle="collapse" data-bs-target="#navContent">
            <span class="navbar-toggler-icon"></span>
          </button>

          <div class="collapse navbar-collapse" id="navContent">
            <ul class="navbar-nav me-auto mb-2 mb-lg-0 gap-1">
              <li class="nav-item">
                <a class="nav-link px-3 ${currentPath === 'index.html' ? 'active fw-semibold text-primary-brand' : 'text-slate-600'}" href="index.html">
                  Home
                </a>
              </li>
              ${!isRecruiter ? `
                <li class="nav-item">
                  <a class="nav-link px-3 ${currentPath === 'job-search.html' ? 'active fw-semibold text-primary-brand' : 'text-slate-600'}" href="job-search.html">
                    <i class="bi bi-search me-1"></i> Explore Jobs
                  </a>
                </li>
                <li class="nav-item">
                  <a class="nav-link px-3 ${currentPath === 'candidate-dashboard.html' ? 'active fw-semibold text-primary-brand' : 'text-slate-600'}" href="candidate-dashboard.html">
                    <i class="bi bi-grid me-1"></i> Candidate Portal
                  </a>
                </li>
              ` : `
                <li class="nav-item">
                  <a class="nav-link px-3 ${currentPath === 'recruiter-dashboard.html' ? 'active fw-semibold text-primary-brand' : 'text-slate-600'}" href="recruiter-dashboard.html">
                    <i class="bi bi-speedometer2 me-1"></i> Recruiter Portal
                  </a>
                </li>
                <li class="nav-item">
                  <a class="nav-link px-3 ${currentPath === 'recruiter-jobs.html' ? 'active fw-semibold text-primary-brand' : 'text-slate-600'}" href="recruiter-jobs.html">
                    <i class="bi bi-briefcase me-1"></i> Jobs Management
                  </a>
                </li>
              `}
            </ul>

            <div class="d-flex align-items-center gap-3">
              <!-- Context Switcher -->
              <div class="dropdown">
                <button class="btn btn-sm btn-subtle-pill dropdown-toggle px-3 py-1 fw-medium" type="button" data-bs-toggle="dropdown">
                  <span class="badge ${isRecruiter ? 'bg-primary-badge' : 'bg-secondary-badge'} me-1">${user ? (user.role === 'recruiter' ? 'Recruiter' : 'Candidate') : 'Guest'}</span>
                  <span class="d-none d-sm-inline small">Switch Context</span>
                </button>
                <ul class="dropdown-menu dropdown-menu-end shadow-card border-0 mt-2 p-2">
                  <li><h6 class="dropdown-header text-muted small uppercase tracking-wider">Account Role Context</h6></li>
                  <li><button class="dropdown-item small rounded-2 py-2" onclick="App.switchRole('candidate')"><i class="bi bi-person me-2 text-primary-brand"></i> Candidate Portal</button></li>
                  <li><button class="dropdown-item small rounded-2 py-2" onclick="App.switchRole('recruiter')"><i class="bi bi-building me-2 text-primary-brand"></i> Recruiter Portal</button></li>
                </ul>
              </div>

              ${user ? `
                <div class="dropdown">
                  <a href="#" class="d-flex align-items-center text-dark text-decoration-none dropdown-toggle" data-bs-toggle="dropdown">
                    <div class="avatar-circle me-2">
                      ${user.name ? user.name.charAt(0) : 'U'}
                    </div>
                    <span class="d-none d-md-inline small fw-semibold text-slate-800">${user.name}</span>
                  </a>
                  <ul class="dropdown-menu dropdown-menu-end shadow-card border-0 mt-2 p-2">
                    ${!isRecruiter ? `
                      <li><a class="dropdown-item small rounded-2" href="candidate-profile.html"><i class="bi bi-person-gear me-2"></i> My Profile</a></li>
                      <li><a class="dropdown-item small rounded-2" href="candidate-resumes.html"><i class="bi bi-file-earmark-pdf me-2"></i> AI Resumes</a></li>
                      <li><a class="dropdown-item small rounded-2" href="candidate-applications.html"><i class="bi bi-send me-2"></i> My Applications</a></li>
                    ` : `
                      <li><a class="dropdown-item small rounded-2" href="create-job.html"><i class="bi bi-plus-circle me-2"></i> Post New Job</a></li>
                      <li><a class="dropdown-item small rounded-2" href="recruiter-applications.html"><i class="bi bi-people me-2"></i> Applicant Rankings</a></li>
                    `}
                    <li><hr class="dropdown-divider my-1"></li>
                    <li><button class="dropdown-item small rounded-2 text-danger" onclick="App.logout()"><i class="bi bi-box-arrow-right me-2"></i> Logout</button></li>
                  </ul>
                </div>
              ` : `
                <a href="login.html" class="btn btn-outline-brand btn-sm me-1">Sign In</a>
                <a href="register.html" class="btn btn-brand btn-sm">Get Started</a>
              `}
            </div>
          </div>
        </div>
      </nav>
    `;
  },

  renderSidebar() {
    const sidebarContainer = document.getElementById("app-sidebar");
    if (!sidebarContainer) return;

    const user = JSON.parse(localStorage.getItem("ai_recruit_user"));
    const isRecruiter = user && user.role === "recruiter";
    const currentPath = window.location.pathname.split("/").pop() || "index.html";

    sidebarContainer.innerHTML = `
      <aside class="sidebar-wrapper bg-white border-end">
        <div class="px-4 py-3 border-bottom d-flex align-items-center justify-content-between">
          <div class="d-flex align-items-center gap-2">
            <span class="badge ${isRecruiter ? 'bg-primary-badge' : 'bg-secondary-badge'} uppercase tracking-wider px-2 py-1 fs-xs">
              ${isRecruiter ? 'Recruiter Portal' : 'Candidate Workspace'}
            </span>
          </div>
        </div>

        <div class="p-3">
          <ul class="nav flex-column gap-1">
            ${isRecruiter ? `
              <li class="nav-item">
                <a class="nav-link sidebar-link ${currentPath === 'recruiter-dashboard.html' ? 'active' : ''}" href="recruiter-dashboard.html">
                  <i class="bi bi-grid-1x2 me-2"></i> Dashboard
                </a>
              </li>
              <li class="nav-item">
                <a class="nav-link sidebar-link ${currentPath === 'recruiter-jobs.html' ? 'active' : ''}" href="recruiter-jobs.html">
                  <i class="bi bi-briefcase me-2"></i> Job Management
                </a>
              </li>
              <li class="nav-item">
                <a class="nav-link sidebar-link ${currentPath === 'create-job.html' ? 'active' : ''}" href="create-job.html">
                  <i class="bi bi-plus-square me-2"></i> Post New Job
                </a>
              </li>
              <li class="nav-item">
                <a class="nav-link sidebar-link ${currentPath === 'recruiter-applications.html' ? 'active' : ''}" href="recruiter-applications.html">
                  <i class="bi bi-award me-2"></i> Applicants & Rankings
                </a>
              </li>
            ` : `
              <li class="nav-item">
                <a class="nav-link sidebar-link ${currentPath === 'candidate-dashboard.html' ? 'active' : ''}" href="candidate-dashboard.html">
                  <i class="bi bi-grid-1x2 me-2"></i> Candidate Hub
                </a>
              </li>
              <li class="nav-item">
                <a class="nav-link sidebar-link ${currentPath === 'job-search.html' ? 'active' : ''}" href="job-search.html">
                  <i class="bi bi-search me-2"></i> Explore Jobs
                </a>
              </li>
              <li class="nav-item">
                <a class="nav-link sidebar-link ${currentPath === 'candidate-resumes.html' ? 'active' : ''}" href="candidate-resumes.html">
                  <i class="bi bi-file-earmark-text me-2"></i> AI Resumes
                </a>
              </li>
              <li class="nav-item">
                <a class="nav-link sidebar-link ${currentPath === 'candidate-applications.html' ? 'active' : ''}" href="candidate-applications.html">
                  <i class="bi bi-card-checklist me-2"></i> Applications Tracker
                </a>
              </li>
              <li class="nav-item">
                <a class="nav-link sidebar-link ${currentPath === 'candidate-profile.html' ? 'active' : ''}" href="candidate-profile.html">
                  <i class="bi bi-person me-2"></i> Candidate Profile
                </a>
              </li>
            `}
          </ul>
        </div>

        <div class="mt-auto p-3 m-3 rounded-3 bg-secondary-light border border-secondary text-slate-700 small">
          <div class="d-flex align-items-center gap-2 fw-semibold mb-1">
            <i class="bi bi-cpu text-primary-brand"></i> TalentAI Engine
          </div>
          <p class="mb-0 text-slate-600 fs-xs">Automated NLP parsing & zero-bias candidate evaluation active.</p>
        </div>
      </aside>
    `;
  },

  async switchRole(role) {
    if (role === "recruiter") {
      await mockApi.login("recruiter@nexusai.com", "password", "recruiter");
      this.showToast("Switched to Recruiter Context", "info");
      window.location.href = "recruiter-dashboard.html";
    } else {
      await mockApi.login("alex.rivera@example.com", "password", "candidate");
      this.showToast("Switched to Candidate Context", "info");
      window.location.href = "candidate-dashboard.html";
    }
  },

  async logout() {
    await mockApi.logout();
    this.showToast("Logged out successfully", "success");
    setTimeout(() => {
      window.location.href = "login.html";
    }, 300);
  },

  renderFooter() {
    const footerContainer = document.getElementById("main-footer");
    if (!footerContainer) return;

    footerContainer.innerHTML = `
      <footer class="bg-white border-top py-5 mt-5 text-slate-600">
        <div class="container-fluid px-lg-5">
          <div class="row g-4 mb-4">
            <div class="col-lg-6">
              <a class="d-flex align-items-center gap-2 fw-bold text-dark fs-5 text-decoration-none mb-3" href="index.html">
                <span class="brand-logo-badge">T</span>
                <span>Talent<span class="text-primary-brand">AI</span></span>
              </a>
              <p class="text-slate-600 small leading-relaxed pe-lg-5 mb-0">
                Precision AI recruitment platform. Objective candidate skill matching, NLP resume parsing, and automated ranking.
              </p>
            </div>
            <div class="col-6 col-md-3 col-lg-3">
              <h6 class="text-dark fw-bold small uppercase tracking-wider mb-3">Product</h6>
              <ul class="list-unstyled small d-flex flex-column gap-2 mb-0">
                <li><a href="job-search.html" class="text-slate-600 text-decoration-none hover-primary">Explore Jobs</a></li>
                <li><a href="index.html#features" class="text-slate-600 text-decoration-none hover-primary">AI Capabilities</a></li>
                <li><a href="index.html#pricing" class="text-slate-600 text-decoration-none hover-primary">Pricing Plans</a></li>
              </ul>
            </div>
            <div class="col-6 col-md-3 col-lg-3">
              <h6 class="text-dark fw-bold small uppercase tracking-wider mb-3">Portals</h6>
              <ul class="list-unstyled small d-flex flex-column gap-2 mb-0">
                <li><a href="candidate-dashboard.html" class="text-slate-600 text-decoration-none hover-primary">Candidate Portal</a></li>
                <li><a href="recruiter-dashboard.html" class="text-slate-600 text-decoration-none hover-primary">Recruiter Portal</a></li>
                <li><a href="create-job.html" class="text-slate-600 text-decoration-none hover-primary">Post a Job</a></li>
              </ul>
            </div>
          </div>
          <div class="border-top pt-4 d-flex flex-column flex-md-row justify-content-between align-items-center small text-slate-500">
            <div>© 2026 TalentAI Platform Inc. All rights reserved.</div>
            <div class="d-flex gap-3 mt-2 mt-md-0">
              <a href="#" class="text-slate-500 text-decoration-none">Privacy Policy</a>
              <a href="#" class="text-slate-500 text-decoration-none">Terms of Service</a>
              <a href="#" class="text-slate-500 text-decoration-none">Security</a>
            </div>
          </div>
        </div>
      </footer>
    `;
  },

  showToast(message, type = "success") {
    let container = document.getElementById("toast-container");
    if (!container) {
      container = document.createElement("div");
      container.id = "toast-container";
      container.className = "toast-container position-fixed bottom-0 end-0 p-3";
      document.body.appendChild(container);
    }

    const toastId = `toast-${Date.now()}`;
    const toastHtml = `
      <div id="${toastId}" class="toast custom-saas-toast show shadow-card border-0 mb-2" role="alert">
        <div class="d-flex align-items-center p-3">
          <i class="bi ${type === 'success' ? 'bi-check-circle-fill text-success' : 'bi-info-circle-fill text-primary-brand'} fs-5 me-2"></i>
          <div class="toast-body p-0 small font-medium text-slate-800 me-3">
            ${message}
          </div>
          <button type="button" class="btn-close ms-auto" data-bs-dismiss="toast"></button>
        </div>
      </div>
    `;

    container.insertAdjacentHTML("beforeend", toastHtml);
    setTimeout(() => {
      const el = document.getElementById(toastId);
      if (el) el.remove();
    }, 3500);
  },

  /**
   * Lightweight, non-blocking success confetti effect for key user actions:
   * Job Application, Job Creation, Interview Scheduling, Resume Uploading.
   */
  showConfetti() {
    let container = document.getElementById("confetti-canvas-container");
    if (!container) {
      container = document.createElement("div");
      container.id = "confetti-canvas-container";
      document.body.appendChild(container);
    }

    const colors = ["#2D336B", "#5C6BC0", "#7FE9DE", "#C4B5FD", "#22C55E"];
    const particleCount = 28;

    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement("div");
      particle.className = "confetti-particle";
      
      const color = colors[Math.floor(Math.random() * colors.length)];
      const startX = Math.random() * 80 + 10; // 10% to 90% horizontal range
      const delay = Math.random() * 0.3;
      
      particle.style.backgroundColor = color;
      particle.style.left = `${startX}vw`;
      particle.style.top = `-20px`;
      particle.style.animationDelay = `${delay}s`;

      container.appendChild(particle);
    }

    setTimeout(() => {
      container.innerHTML = "";
    }, 1800);
  }
};

document.addEventListener("DOMContentLoaded", () => {
  App.init();
});
