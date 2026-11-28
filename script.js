
// ============================================================================
// FOCUSFORGE 🎯
// Student Productivity & Academic Mission Control Dashboard
// Vanilla JavaScript | LocalStorage | Multi-Profile
// ============================================================================

"use strict";

// ============================================================================
// 1. STORAGE CONFIGURATION
// ============================================================================

const PROFILES_STORAGE_KEY = "focusforge_profiles_v5";
const ACTIVE_PROFILE_KEY = "focusforge_active_profile_id_v5";

const CODING_ACTIVITY_KEY = "codingActivity";
const CODING_GOALS_KEY = "codingGoals";

// ============================================================================
// 2. DATE UTILITIES
// ============================================================================

function formatLocalDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function getTodayDateString() {
  return formatLocalDate(new Date());
}

function getFutureDateString(daysAhead) {
  const date = new Date();
  date.setDate(date.getDate() + Number(daysAhead));
  return formatLocalDate(date);
}

function calculateDaysRemaining(dateString) {
  if (!dateString) return 0;

  const [year, month, day] = dateString.split("-").map(Number);
  if (!year || !month || !day) return 0;

  const target = new Date(year, month - 1, day);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return Math.round((target - today) / 86400000);
}

function formatDueLabel(dateString) {
  if (!dateString) return "No due date";

  const days = calculateDaysRemaining(dateString);

  if (days < 0) return "Overdue";
  if (days === 0) return "Due today";
  if (days === 1) return "Due tomorrow";

  return `Due in ${days} days`;
}

function padZero(number) {
  return String(number).padStart(2, "0");
}

// ============================================================================
// 3. DEFAULT DEMO PROFILES
// ============================================================================

const DEFAULT_PROFILES = [
  {
    id: "alex",
    name: "Alex Morgan",
    role: "Computer Science • Year 2",
    avatarBg: "linear-gradient(135deg, #3b82f6, #8b5cf6)",
    courses: [
      { name: "CS101: Data Structures", color: "dot-violet" },
      { name: "MATH204: Linear Algebra", color: "dot-blue" },
      { name: "PHYS102: Mechanics", color: "dot-emerald" }
    ],
    studyHoursToday: 2.5,
    studyGoalHours: 4,
    studySessionsCompleted: 3,
    codingStreak: 5,
    codingStreakActiveToday: true,
    codingActivity: [],
    codingGoals: [
      { id: "goal-alex-1", title: "Solve 50 DSA Problems", target: 50, progress: 18 },
      { id: "goal-alex-2", title: "Complete Java Modules", target: 10, progress: 4 }
    ],
    tasks: [
      {
        id: "task-alex-1",
        title: "Complete CS101 Graph Traversal Assignment",
        category: "Coursework",
        dueDate: getTodayDateString(),
        priority: "High",
        estimatedMinutes: 45,
        completed: false
      },
      {
        id: "task-alex-2",
        title: "Solve 2 LeetCode Binary Search Problems",
        category: "Coding",
        dueDate: getTodayDateString(),
        priority: "Medium",
        estimatedMinutes: 30,
        completed: false
      },
      {
        id: "task-alex-3",
        title: "Review Linear Algebra Chapter 4 Proofs",
        category: "Coursework",
        dueDate: getFutureDateString(1),
        priority: "Low",
        estimatedMinutes: 60,
        completed: false
      },
      {
        id: "task-alex-4",
        title: "Fix Memory Leak in C++ Pointer Lab",
        category: "Coursework",
        dueDate: getFutureDateString(-1),
        priority: "High",
        estimatedMinutes: 35,
        completed: false
      },
      {
        id: "task-alex-5",
        title: "Submit Physics Lab 2 Pendulum Report",
        category: "Coursework",
        dueDate: getTodayDateString(),
        priority: "High",
        estimatedMinutes: 30,
        completed: true
      },
      {
        id: "task-alex-6",
        title: "Build FocusForge Vanilla JavaScript Hackathon Demo",
        category: "Coding",
        dueDate: getFutureDateString(3),
        priority: "High",
        estimatedMinutes: 120,
        completed: true
      }
    ],
    deadlines: [
      {
        id: "dl-alex-1",
        title: "CS101: Midterm Exam",
        course: "Covers Trees, Heaps & Graphs",
        targetDate: getFutureDateString(3)
      },
      {
        id: "dl-alex-2",
        title: "Math 204: Problem Set 4",
        course: "Eigenvalues & Diagonalization",
        targetDate: getFutureDateString(6)
      },
      {
        id: "dl-alex-3",
        title: "FocusForge Hackathon Submission",
        course: "Final Demo & GitHub Code Freeze",
        targetDate: getFutureDateString(11)
      }
    ]
  },

  {
    id: "elena",
    name: "Elena Rostova",
    role: "Biology & Pre-Med • Year 3",
    avatarBg: "linear-gradient(135deg, #10b981, #06b6d4)",
    courses: [
      { name: "BIO301: Molecular Genetics", color: "dot-emerald" },
      { name: "CHEM220: Organic Chemistry II", color: "dot-violet" },
      { name: "ANAT105: Human Anatomy", color: "dot-blue" }
    ],
    studyHoursToday: 3.8,
    studyGoalHours: 5,
    studySessionsCompleted: 5,
    codingStreak: 2,
    codingStreakActiveToday: false,
    codingActivity: [],
    codingGoals: [
      { id: "goal-elena-1", title: "Complete MCAT Revision", target: 20, progress: 7 }
    ],
    tasks: [
      {
        id: "task-elena-1",
        title: "Organic Chemistry: Synthesis Mechanism Worksheet",
        category: "Coursework",
        dueDate: getTodayDateString(),
        priority: "High",
        estimatedMinutes: 45,
        completed: false
      },
      {
        id: "task-elena-2",
        title: "MCAT Biology Flashcard Deck Review",
        category: "Exam Prep",
        dueDate: getTodayDateString(),
        priority: "High",
        estimatedMinutes: 30,
        completed: false
      },
      {
        id: "task-elena-3",
        title: "Genetics PCR Protocol Lab Report Draft",
        category: "Coursework",
        dueDate: getFutureDateString(2),
        priority: "Medium",
        estimatedMinutes: 60,
        completed: true
      }
    ],
    deadlines: [
      {
        id: "dl-elena-1",
        title: "Organic Chemistry II Midterm",
        course: "Aldehydes, Ketones & Enolates",
        targetDate: getFutureDateString(2)
      },
      {
        id: "dl-elena-2",
        title: "Molecular Genetics Research Proposal",
        course: "CRISPR-Cas9 Gene Editing",
        targetDate: getFutureDateString(9)
      }
    ]
  },

  {
    id: "david",
    name: "David Kim",
    role: "Electrical Engineering • Year 1",
    avatarBg: "linear-gradient(135deg, #f59e0b, #ef4444)",
    courses: [
      { name: "EE101: Circuit Analysis", color: "dot-blue" },
      { name: "MATH152: Calculus II", color: "dot-violet" },
      { name: "ENG103: Digital Logic", color: "dot-emerald" }
    ],
    studyHoursToday: 1.5,
    studyGoalHours: 3.5,
    studySessionsCompleted: 2,
    codingStreak: 8,
    codingStreakActiveToday: true,
    codingActivity: [],
    codingGoals: [
      { id: "goal-david-1", title: "Finish Arduino Robotics Project", target: 10, progress: 3 }
    ],
    tasks: [
      {
        id: "task-david-1",
        title: "Breadboard RC Circuit Lab Verification",
        category: "Coursework",
        dueDate: getTodayDateString(),
        priority: "High",
        estimatedMinutes: 50,
        completed: false
      },
      {
        id: "task-david-2",
        title: "Calculus II: Taylor Series Practice Problems",
        category: "Exam Prep",
        dueDate: getFutureDateString(1),
        priority: "Medium",
        estimatedMinutes: 40,
        completed: false
      },
      {
        id: "task-david-3",
        title: "Arduino Robotics Motor Driver Code",
        category: "Coding",
        dueDate: getTodayDateString(),
        priority: "Medium",
        estimatedMinutes: 90,
        completed: true
      }
    ],
    deadlines: [
      {
        id: "dl-david-1",
        title: "Circuits I: Thevenin Equivalent Quiz",
        course: "Room 104 • Kirchhoff Laws",
        targetDate: getFutureDateString(4)
      },
      {
        id: "dl-david-2",
        title: "Calculus II Midterm Exam",
        course: "Integration by Parts & Series",
        targetDate: getFutureDateString(8)
      }
    ]
  }
];

// ============================================================================
// 4. APPLICATION STATE
// ============================================================================

let allProfiles = [];
let activeProfile = null;

let currentFilter = "all";
let currentSort = "default";
let userAvailableMinutes = 45;

let timerState = {
  intervalId: null,
  mode: "pomodoro",
  totalSeconds: 25 * 60,
  remainingSeconds: 25 * 60,
  isRunning: false,
  sessionLogged: false
};

let editingTaskId = null;
let toastTimeout = null;

// ============================================================================
// 5. INITIALIZATION
// ============================================================================

document.addEventListener("DOMContentLoaded", () => {
  console.log("⚡ FocusForge initializing...");

  loadProfilesFromStorage();
  resetDailyStudyStatsIfNeeded();
  initGreetingAndDate();

  renderAll();
  setupEventListeners();
  triggerRecommendation();

  console.log("🚀 FocusForge ready!");
});

// ============================================================================
// 6. PROFILE DATA & LOCALSTORAGE
// ============================================================================

function normalizeProfile(profile) {
  if (!profile || typeof profile !== "object") return null;

  if (!Array.isArray(profile.tasks)) profile.tasks = [];
  if (!Array.isArray(profile.deadlines)) profile.deadlines = [];
  if (!Array.isArray(profile.courses)) profile.courses = [];
  if (!Array.isArray(profile.codingGoals)) profile.codingGoals = [];
  if (!Array.isArray(profile.codingActivity)) profile.codingActivity = [];

  if (typeof profile.studyHoursToday !== "number") profile.studyHoursToday = 0;
  if (typeof profile.studyGoalHours !== "number" || profile.studyGoalHours <= 0) {
    profile.studyGoalHours = 4;
  }
  if (typeof profile.studySessionsCompleted !== "number") profile.studySessionsCompleted = 0;

  profile.codingActivity = [...new Set(profile.codingActivity)].filter(
    date => /^\d{4}-\d{2}-\d{2}$/.test(date)
  );

  profile.codingStreak = calculateCodingStreak(profile.codingActivity);
  profile.codingStreakActiveToday = profile.codingActivity.includes(getTodayDateString());

  if (!profile.lastStudyDate) profile.lastStudyDate = getTodayDateString();

  return profile;
}

function loadProfilesFromStorage() {
  let storedProfiles = localStorage.getItem(PROFILES_STORAGE_KEY);
  let activeId = localStorage.getItem(ACTIVE_PROFILE_KEY);

  if (!storedProfiles) {
    storedProfiles = localStorage.getItem("focusforge_profiles_v4");
    if (storedProfiles) {
      activeId = localStorage.getItem("focusforge_active_profile_id_v4");
    }
  }

  if (storedProfiles) {
    try {
      const parsed = JSON.parse(storedProfiles);
      allProfiles = Array.isArray(parsed) && parsed.length
        ? parsed.map(normalizeProfile).filter(Boolean)
        : JSON.parse(JSON.stringify(DEFAULT_PROFILES)).map(normalizeProfile);
    } catch (error) {
      console.error("Storage parsing failed. Loading demo profiles.", error);
      allProfiles = JSON.parse(JSON.stringify(DEFAULT_PROFILES)).map(normalizeProfile);
    }
  } else {
    allProfiles = JSON.parse(JSON.stringify(DEFAULT_PROFILES)).map(normalizeProfile);
  }

  if (!allProfiles.length) {
    allProfiles = JSON.parse(JSON.stringify(DEFAULT_PROFILES)).map(normalizeProfile);
  }

  activeProfile = allProfiles.find(profile => profile.id === activeId) || allProfiles[0];

  saveProfilesToStorage();
}

function saveProfilesToStorage() {
  try {
    if (activeProfile && Array.isArray(allProfiles)) {
      const index = allProfiles.findIndex(profile => profile.id === activeProfile.id);
      if (index !== -1) allProfiles[index] = activeProfile;
    }

    localStorage.setItem(PROFILES_STORAGE_KEY, JSON.stringify(allProfiles));

    if (activeProfile) {
      localStorage.setItem(ACTIVE_PROFILE_KEY, activeProfile.id);
    }
  } catch (error) {
    console.error("LocalStorage save failed:", error);
    showToast("Unable to save data. Browser storage may be full.");
  }
}

function resetDailyStudyStatsIfNeeded() {
  if (!activeProfile) return;

  const today = getTodayDateString();

  allProfiles.forEach(profile => {
    if (profile.lastStudyDate !== today) {
      profile.studyHoursToday = 0;
      profile.studySessionsCompleted = 0;
      profile.lastStudyDate = today;
    }
  });

  saveProfilesToStorage();
}

function switchProfile(profileId) {
  saveProfilesToStorage();

  const profile = allProfiles.find(p => p.id === profileId);
  if (!profile) return;

  activeProfile = profile;
  currentFilter = "all";
  currentSort = "default";

  saveProfilesToStorage();
  renderAll();
  triggerRecommendation();
  closeProfileModal();

  showToast(`Switched profile to ${profile.name} 🎓`);
}

function createCustomProfile(name, role) {
  if (!name || !name.trim()) return;

  const id = `profile-${Date.now()}`;
  const colors = [
    "linear-gradient(135deg, #ec4899, #8b5cf6)",
    "linear-gradient(135deg, #14b8a6, #3b82f6)",
    "linear-gradient(135deg, #f97316, #e11d48)",
    "linear-gradient(135deg, #8b5cf6, #3b82f6)"
  ];

  const profile = {
    id,
    name: name.trim(),
    role: role?.trim() || "Student",
    avatarBg: colors[Math.floor(Math.random() * colors.length)],
    courses: [
      { name: "Core Academics", color: "dot-violet" },
      { name: "Independent Project", color: "dot-blue" },
      { name: "Elective Course", color: "dot-emerald" }
    ],
    studyHoursToday: 0,
    studyGoalHours: 4,
    studySessionsCompleted: 0,
    codingActivity: [],
    codingStreak: 0,
    codingStreakActiveToday: false,
    codingGoals: [],
    lastStudyDate: getTodayDateString(),
    tasks: [{
      id: `task-${Date.now()}`,
      title: `Welcome to FocusForge, ${name.trim()}! Customize your first task.`,
      category: "Personal",
      dueDate: getTodayDateString(),
      priority: "High",
      estimatedMinutes: 30,
      completed: false
    }],
    deadlines: [{
      id: `dl-${Date.now()}`,
      title: "Semester Final Deliverable",
      course: role?.trim() || "Student",
      targetDate: getFutureDateString(14)
    }]
  };

  allProfiles.push(profile);
  switchProfile(id);
}

// ============================================================================
// 7. TASK RECOMMENDATION ENGINE
// ============================================================================

function getTaskRecommendation(availableMinutes) {
  if (!activeProfile) return { status: "no_tasks" };

  const pending = (activeProfile.tasks || []).filter(task => !task.completed);

  if (!pending.length) return { status: "all_completed" };

  const fitting = pending.filter(task => {
    return (Number(task.estimatedMinutes) || 30) <= availableMinutes;
  });

  if (!fitting.length) {
    const shortest = pending.reduce((a, b) =>
      (Number(a.estimatedMinutes) || 30) < (Number(b.estimatedMinutes) || 30) ? a : b
    );

    return {
      status: "time_too_short",
      shortestDuration: shortest.estimatedMinutes,
      shortestTaskTitle: shortest.title
    };
  }

  const scored = fitting.map(task => {
    let score = 0;
    const reasons = [];

    const minutes = Number(task.estimatedMinutes) || 30;
    const days = calculateDaysRemaining(task.dueDate);
    const priority = (task.priority || "medium").toLowerCase();

    if (days < 0) {
      score += 65;
      reasons.push({
        icon: "🚨",
        title: "Overdue Priority",
        desc: "This task has passed its deadline."
      });
    } else if (days === 0) {
      score += 45;
      reasons.push({
        icon: "📅",
        title: "Due Today",
        desc: "This task needs to be completed today."
      });
    } else if (days === 1) {
      score += 30;
      reasons.push({
        icon: "⏰",
        title: "Due Tomorrow",
        desc: "Completing this now prevents last-minute stress."
      });
    } else if (days <= 3) {
      score += 20;
      reasons.push({
        icon: "🎯",
        title: "Upcoming Deadline",
        desc: "This deadline is approaching within three days."
      });
    } else if (days <= 7) {
      score += 10;
      reasons.push({
        icon: "🗓️",
        title: "Due This Week",
        desc: "Make steady progress before the deadline."
      });
    } else {
      score += 5;
    }

    if (priority === "high") {
      score += 40;
      reasons.push({
        icon: "🔥",
        title: "High Priority",
        desc: "Marked as important in your task list."
      });
    } else if (priority === "medium") {
      score += 20;
    } else {
      score += 10;
    }

    const ratio = minutes / availableMinutes;

    if (ratio >= 0.75) {
      score += 25;
      reasons.push({
        icon: "⏱️",
        title: "Optimal Time Fit",
        desc: `Uses ${Math.round(ratio * 100)}% of your available time.`
      });
    } else if (ratio >= 0.45) {
      score += 15;
      reasons.push({
        icon: "⏱️",
        title: "Comfortable Time Fit",
        desc: `Leaves ${availableMinutes - minutes} minutes free.`
      });
    } else {
      score += 5;
      reasons.push({
        icon: "⚡",
        title: "Quick Win",
        desc: "A short task that fits your available time."
      });
    }

    return { task, score, reasons, ratio };
  });

  scored.sort((a, b) => b.score - a.score);

  return {
    status: "recommended",
    task: scored[0].task,
    score: scored[0].score,
    reasons: scored[0].reasons
  };
}

function triggerRecommendation() {
  const resultBox = document.getElementById("recommendationResultBox");
  const input = document.getElementById("availableMinutesInput");

  if (!resultBox) return;

  const minutes = input ? Math.max(1, parseInt(input.value, 10) || 45) : 45;
  userAvailableMinutes = minutes;

  const result = getTaskRecommendation(minutes);

  if (result.status === "all_completed") {
    resultBox.innerHTML = `
      <div class="rec-empty-state">
        <span class="rec-empty-icon">🎉</span>
        <p class="rec-empty-title">All tasks are completed!</p>
        <p class="rec-empty-desc">You're caught up. Add another task or take a break.</p>
      </div>`;
    return;
  }

  if (result.status === "time_too_short") {
    resultBox.innerHTML = `
      <div class="rec-empty-state">
        <span class="rec-empty-icon">⏳</span>
        <p class="rec-empty-title">No tasks fit in ${minutes} minutes</p>
        <p class="rec-empty-desc">
          Your shortest task is "${escapeHTML(result.shortestTaskTitle)}"
          (${result.shortestDuration} minutes).
        </p>
        <p class="rec-empty-desc">Try increasing your time or splitting a task into smaller steps.</p>
      </div>`;
    return;
  }

  if (result.status === "no_tasks") {
    resultBox.innerHTML = `
      <div class="rec-empty-state">
        <span class="rec-empty-icon">📝</span>
        <p class="rec-empty-title">No tasks found</p>
        <p class="rec-empty-desc">Click "+ Add Task" to create your first assignment.</p>
      </div>`;
    return;
  }

  const task = result.task;
  const categoryClass = `tag-${task.category.toLowerCase().replace(/\s+/g, "")}`;
  const priorityClass = `tag-priority-${task.priority.toLowerCase()}`;
  const dueLabel = formatDueLabel(task.dueDate);
  const fit = Math.min(99, Math.max(70, Math.round(result.score / 130 * 100)));

  resultBox.innerHTML = `
    <div class="rec-header-row">
      <span class="rec-kicker">Recommended Next</span>
      <span class="rec-score-pill">⚡ ${fit}% Match</span>
    </div>
    <h3 class="rec-task-title">${escapeHTML(task.title)}</h3>
    <div class="rec-meta-tags">
      <span class="tag ${categoryClass}">${escapeHTML(task.category)}</span>
      <span class="tag ${priorityClass}">${escapeHTML(task.priority)}</span>
      <span class="task-time-pill">⏱️ ~${task.estimatedMinutes}m</span>
      <span class="task-due-info">📅 ${dueLabel}</span>
    </div>
    <div class="rec-explanation-box">
      <p class="rec-why-heading">Why this task right now?</p>
      <ul class="rec-reason-list">
        ${result.reasons.map(reason => `
          <li class="rec-reason-item">
            <span class="rec-reason-bullet">${reason.icon}</span>
            <span><strong>${reason.title}:</strong> ${reason.desc}</span>
          </li>`).join("")}
      </ul>
    </div>
    <button type="button" class="btn-start-rec-task" id="btnFocusRecommendedTask">
      ▶ Start Focus Session (${task.estimatedMinutes}m)
    </button>
  `;

  const button = document.getElementById("btnFocusRecommendedTask");
  if (button) button.addEventListener("click", () => loadTaskIntoTimer(task));
}

function loadTaskIntoTimer(task) {
  const section = document.getElementById("timer");
  const sublabel = document.getElementById("timerSublabel");

  stopTimerInterval();

  const minutes = Number(task.estimatedMinutes) || 25;

  timerState.mode = "custom";
  timerState.totalSeconds = minutes * 60;
  timerState.remainingSeconds = minutes * 60;
  timerState.sessionLogged = false;

  updateTimerDisplay();

  if (sublabel) {
    sublabel.textContent = `Focusing on: ${task.title}`;
    sublabel.style.color = "var(--color-success)";
  }

  updateTimerModeButtons();
  updateTimerStatus("Ready", "positive");

  if (section) section.scrollIntoView({ behavior: "smooth", block: "center" });

  showToast(`Loaded "${task.title}" into your focus timer.`);
}

// ============================================================================
// 8. MASTER RENDER
// ============================================================================

function renderAll() {
  renderProfileHeaderAndSidebar();
  renderTasks();
  renderDeadlines();
  renderStats();
  renderStudyProgress();
  updateSidebarCounts();
  renderCodingGoals();
  renderWeeklyCodingActivity();
}

function renderProfileHeaderAndSidebar() {
  if (!activeProfile) return;

  const initials = getInitials(activeProfile.name);

  setText("sidebarUserAvatar", initials);

  const avatar = document.getElementById("sidebarUserAvatar");
  if (avatar) avatar.style.background = activeProfile.avatarBg || "";

  setText("sidebarUserName", activeProfile.name);
  setText("sidebarUserRole", activeProfile.role);

  const card = document.getElementById("profileCardBtn");
  if (card) card.setAttribute("aria-label", `Current profile: ${activeProfile.name}. Click to switch.`);

  const parts = activeProfile.name.split(" ");
  setText("topProfileShortName", parts.length > 1 ? `${parts[0]} ${parts[1][0]}.` : activeProfile.name);

  const greeting = document.getElementById("dashboardGreeting");
  if (greeting) {
    const hour = new Date().getHours();
    const greetingText = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
    greeting.textContent = `${greetingText}, ${activeProfile.name.split(" ")[0]} 👋`;
  }

  const courses = document.getElementById("sidebarCoursesList");
  if (courses) {
    courses.innerHTML = (activeProfile.courses || []).map(course => `
      <li class="nav-item">
        <a href="#tasks" class="nav-link">
          <span class="nav-dot ${course.color || "dot-violet"}"></span>
          <span class="nav-label">${escapeHTML(course.name)}</span>
        </a>
      </li>`).join("");
  }
}

// ============================================================================
// 9. TASK RENDERING, FILTERING & SORTING
// ============================================================================

function getFilteredAndSortedTasks() {
  if (!activeProfile) return [];

  const filtered = (activeProfile.tasks || []).filter(task => {
    if (currentFilter === "pending") return !task.completed;
    if (currentFilter === "completed") return task.completed;
    if (currentFilter === "high") return task.priority.toLowerCase() === "high";
    return true;
  });

  const priorityWeights = { high: 3, medium: 2, low: 1 };

  return filtered.sort((a, b) => {
    if (currentSort === "deadline") {
      return new Date(a.dueDate) - new Date(b.dueDate);
    }

    if (currentSort === "priority") {
      return (priorityWeights[b.priority.toLowerCase()] || 0) -
             (priorityWeights[a.priority.toLowerCase()] || 0);
    }

    if (currentSort === "duration") {
      return Number(a.estimatedMinutes) - Number(b.estimatedMinutes);
    }

    if (a.completed !== b.completed) return a.completed ? 1 : -1;
    return 0;
  });
}

function renderTasks() {
  const list = document.getElementById("taskItemsList");
  if (!list) return;

  updateFilterPillCounts();

  const tasks = getFilteredAndSortedTasks();
  list.innerHTML = "";

  if (!tasks.length) {
    let title = "No tasks found!";
    let message = "Click '+ Add Task' or change your filters.";

    if (currentFilter === "pending") {
      title = "All caught up! 🎉";
      message = "You have no pending tasks right now.";
    } else if (currentFilter === "completed") {
      title = "No completed tasks yet";
      message = "Complete tasks to track your progress.";
    } else if (currentFilter === "high") {
      title = "No high priority tasks";
      message = "Nothing urgent right now.";
    }

    list.innerHTML = `
      <li class="empty-state">
        <span class="empty-state-icon">📋</span>
        <p class="empty-state-title">${title}</p>
        <p class="empty-state-subtext">${message}</p>
      </li>`;
    return;
  }

  tasks.forEach(task => {
    const item = document.createElement("li");
    item.className = `task-row ${task.completed ? "completed" : ""}`;

    const categoryClass = `tag-${task.category.toLowerCase().replace(/\s+/g, "")}`;
    const priorityClass = `tag-priority-${task.priority.toLowerCase()}`;

    item.innerHTML = `
      <div class="task-row-left">
        <input type="checkbox" class="task-check" id="${escapeHTML(task.id)}"
          ${task.completed ? "checked" : ""}
          aria-label="Mark task as ${task.completed ? "incomplete" : "complete"}">
        <div class="task-text-content">
          <label for="${escapeHTML(task.id)}" class="task-name">${escapeHTML(task.title)}</label>
          <div class="task-meta-line">
            <span class="task-due-info">📅 ${formatDueLabel(task.dueDate)}</span>
            <span class="task-time-pill">⏱️ ${task.estimatedMinutes}m</span>
          </div>
        </div>
      </div>
      <div class="task-row-right">
        <span class="tag ${categoryClass}">${escapeHTML(task.category)}</span>
        <span class="tag ${priorityClass}">${escapeHTML(task.priority)}</span>
        <button type="button" class="btn-task-action btn-task-edit"
          data-edit-id="${escapeHTML(task.id)}" title="Edit task">✎</button>
        <button type="button" class="btn-task-action"
          data-delete-id="${escapeHTML(task.id)}" title="Delete task">✕</button>
      </div>`;

    list.appendChild(item);
  });
}

function updateFilterPillCounts() {
  if (!activeProfile) return;

  const tasks = activeProfile.tasks || [];

  setText("countAll", tasks.length);
  setText("countPending", tasks.filter(task => !task.completed).length);
  setText("countCompleted", tasks.filter(task => task.completed).length);
  setText("countHigh", tasks.filter(task => task.priority.toLowerCase() === "high").length);
}

// ============================================================================
// 10. DASHBOARD STATISTICS
// ============================================================================

function renderStats() {
  if (!activeProfile) return;

  const today = getTodayDateString();
  const tasks = activeProfile.tasks || [];

  const dueToday = tasks.filter(task => task.dueDate === today && !task.completed).length;
  const completed = tasks.filter(task => task.completed).length;

  setText("statTasksDueToday", dueToday);
  setText("statTasksCompleted", `${completed} completed`);
  setText("statTasksTotal", `out of ${tasks.length} total`);

  const hoursEl = document.getElementById("statHoursStudied");
  if (hoursEl) {
    hoursEl.innerHTML = `${Number(activeProfile.studyHoursToday || 0).toFixed(1)} <span class="stat-unit">hrs</span>`;
  }

  const percent = activeProfile.studyGoalHours > 0
    ? Math.min(100, Math.round(activeProfile.studyHoursToday / activeProfile.studyGoalHours * 100))
    : 0;

  setText("statStudyPercent", `${percent}% reached`);
  setText("statStudyGoal", `Goal: ${activeProfile.studyGoalHours.toFixed(1)} hrs ✎`);

  renderNextDeadlineStat();

  const streak = calculateCodingStreak(activeProfile.codingActivity || []);
  activeProfile.codingStreak = streak;
  activeProfile.codingStreakActiveToday = (activeProfile.codingActivity || []).includes(today);

  const streakEl = document.getElementById("statCodingStreak");
  if (streakEl) streakEl.innerHTML = `${streak} <span class="stat-unit">days</span>`;

  const badge = document.getElementById("streakStatusBadge");
  if (badge) {
    if (activeProfile.codingStreakActiveToday) {
      badge.textContent = "Active Today ✓";
      badge.className = "badge-subtle positive";
    } else {
      badge.textContent = "Tap to Log Coding";
      badge.className = "badge-subtle alert";
    }
  }
}

function renderNextDeadlineStat() {
  const daysEl = document.getElementById("statNextDeadlineDays");
  const titleEl = document.getElementById("statNextDeadlineTitle");
  const deadlines = (activeProfile.deadlines || []).filter(d => !d.completed);

  if (!deadlines.length) {
    setText("statNextDeadlineDays", "-");
    setText("statNextDeadlineTitle", "No upcoming exams");
    return;
  }

  const sorted = [...deadlines].sort((a, b) => new Date(a.targetDate) - new Date(b.targetDate));
  const closest = sorted[0];
  const days = calculateDaysRemaining(closest.targetDate);

  if (daysEl) {
    if (days < 0) {
      daysEl.innerHTML = `<span style="color:var(--color-danger)">Overdue</span>`;
    } else if (days === 0) {
      daysEl.innerHTML = `<span style="color:var(--color-danger)">Today!</span>`;
    } else {
      daysEl.innerHTML = `${days} <span class="stat-unit">day${days === 1 ? "" : "s"}</span>`;
    }
  }

  setText("statNextDeadlineTitle", closest.title);
}

function renderStudyProgress() {
  if (!activeProfile) return;

  setText("studyProgressSubheading", `Target: ${activeProfile.studyGoalHours.toFixed(1)} hours of deep work`);

  const percent = activeProfile.studyGoalHours
    ? Math.min(100, Math.round(activeProfile.studyHoursToday / activeProfile.studyGoalHours * 100))
    : 0;

  setText("progressPercentageText", `${percent}%`);

  const bar = document.getElementById("customProgressBar");
  if (bar) bar.style.width = `${percent}%`;

  setText("progressLoggedHours", `${activeProfile.studyHoursToday.toFixed(1)} hrs`);
  setText("progressRemainingHours", `${Math.max(0, activeProfile.studyGoalHours - activeProfile.studyHoursToday).toFixed(1)} hrs`);
  setText("progressSessionsCount", `${activeProfile.studySessionsCompleted} Done`);
}

function updateSidebarCounts() {
  if (!activeProfile) return;

  setText("sidebarTaskCount", (activeProfile.tasks || []).filter(t => !t.completed).length);

  setText("sidebarDeadlineAlert", (activeProfile.deadlines || []).filter(
    deadline => calculateDaysRemaining(deadline.targetDate) <= 3
  ).length);
}

// ============================================================================
// 11. DEADLINE RADAR
// ============================================================================

function renderDeadlines() {
  const container = document.getElementById("deadlineItemsList");
  if (!container || !activeProfile) return;

  container.innerHTML = "";

  const deadlines = activeProfile.deadlines || [];

  if (!deadlines.length) {
    container.innerHTML = `
      <div class="empty-state">
        <p class="empty-state-title">No upcoming deadlines</p>
        <p class="empty-state-subtext">Click "+ Add" to track exams and project dates.</p>
      </div>`;
    return;
  }

  [...deadlines].sort((a, b) => new Date(a.targetDate) - new Date(b.targetDate)).forEach(deadline => {
    const days = calculateDaysRemaining(deadline.targetDate);
    let badge = "neutral";
    let text = `${days} Days Left`;

    if (days < 0) {
      badge = "urgent";
      text = "Overdue";
    } else if (days === 0) {
      badge = "urgent";
      text = "Due Today!";
    } else if (days <= 3) {
      badge = "urgent";
      text = `${days} Day${days === 1 ? "" : "s"} Left`;
    } else if (days <= 7) {
      badge = "warning";
      text = `${days} Days Left`;
    }

    const tile = document.createElement("div");
    tile.className = `deadline-tile ${badge}`;
    tile.innerHTML = `
      <div class="deadline-left">
        <span class="deadline-title">${escapeHTML(deadline.title)}</span>
        <span class="deadline-meta">${escapeHTML(deadline.course || "")}</span>
      </div>
      <div class="deadline-right">
        <span class="countdown-badge ${badge}">${text}</span>
        <button type="button" class="btn-task-action"
          data-delete-deadline="${escapeHTML(deadline.id)}" title="Remove deadline">✕</button>
      </div>`;
    container.appendChild(tile);
  });
}

// ============================================================================
// 12. CODING STREAK & WEEKLY ACTIVITY
// ============================================================================

function logCodingActivity(date = getTodayDateString()) {
  if (!activeProfile) return;

  if (!Array.isArray(activeProfile.codingActivity)) {
    activeProfile.codingActivity = [];
  }

  if (!activeProfile.codingActivity.includes(date)) {
    activeProfile.codingActivity.push(date);
  }

  activeProfile.codingActivity.sort();
  activeProfile.codingStreak = calculateCodingStreak(activeProfile.codingActivity);
  activeProfile.codingStreakActiveToday = activeProfile.codingActivity.includes(getTodayDateString());

  saveProfilesToStorage();
  renderStats();
  renderWeeklyCodingActivity();

  showToast(`Coding activity logged! 🔥 ${activeProfile.codingStreak}-day streak`);
}

function calculateCodingStreak(activityDates) {
  if (!Array.isArray(activityDates) || !activityDates.length) return 0;

  const dates = new Set(activityDates);
  const today = getTodayDateString();
  const yesterday = getFutureDateString(-1);

  let cursor = new Date();

  if (!dates.has(today)) {
    if (!dates.has(yesterday)) return 0;
    cursor.setDate(cursor.getDate() - 1);
  }

  let streak = 0;

  while (dates.has(formatLocalDate(cursor))) {
    streak++;
    cursor.setDate(cursor.getDate() - 1);
  }

  return streak;
}

function renderWeeklyCodingActivity() {
  const container =
    document.getElementById("codingWeekGrid") ||
    document.getElementById("weeklyCodingActivity") ||
    document.getElementById("codingActivityGrid");

  if (!container || !activeProfile) return;

  const dates = new Set(activeProfile.codingActivity || []);
  const today = new Date();
  const week = [];

  // Last seven days, oldest to newest
  for (let i = 6; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(today.getDate() - i);

    const dateString = formatLocalDate(date);
    const active = dates.has(dateString);

    week.push({
      date,
      dateString,
      active
    });
  }

  container.innerHTML = week.map(day => `
    <div class="coding-day ${day.active ? "active" : ""}" 
      title="${day.dateString}${day.active ? " • Coding activity" : ""}">
      <span class="coding-day-label">${day.date.toLocaleDateString("en-US", { weekday: "short" })}</span>
      <span class="coding-day-indicator">${day.active ? "●" : "○"}</span>
    </div>
  `).join("");
}

function toggleCodingStreakToday() {
  if (!activeProfile) return;

  const today = getTodayDateString();
  const activity = activeProfile.codingActivity || [];

  if (activity.includes(today)) {
    showToast("Coding activity is already logged for today!");
    return;
  }

  logCodingActivity(today);
}

// ============================================================================
// 13. CODING GOALS
// ============================================================================

function renderCodingGoals() {
  const container =
    document.getElementById("codingGoalsList") ||
    document.getElementById("codingGoalsContainer") ||
    document.getElementById("goalsList");

  if (!container || !activeProfile) return;

  const goals = activeProfile.codingGoals || [];

  if (!goals.length) {
    container.innerHTML = `
      <div class="empty-state">
        <p class="empty-state-title">No coding goals yet</p>
        <p class="empty-state-subtext">Create a goal to track your learning progress.</p>
      </div>`;
    return;
  }

  container.innerHTML = goals.map(goal => {
    const percent = Math.min(100, Math.round(goal.progress / goal.target * 100));
    const complete = goal.progress >= goal.target;

    return `
      <div class="coding-goal-card ${complete ? "completed" : ""}" data-goal-id="${escapeHTML(goal.id)}">
        <div class="coding-goal-header">
          <span class="coding-goal-title">${escapeHTML(goal.title)}</span>
          <span class="coding-goal-progress-text">${goal.progress}/${goal.target}</span>
        </div>
        <div class="coding-goal-progress-track">
          <div class="coding-goal-progress-bar" style="width:${percent}%"></div>
        </div>
        <div class="coding-goal-actions">
          <button type="button" data-goal-decrement="${escapeHTML(goal.id)}" ${goal.progress <= 0 ? "disabled" : ""}>−</button>
          <button type="button" data-goal-increment="${escapeHTML(goal.id)}" ${complete ? "disabled" : ""}>+ Progress</button>
          <button type="button" data-goal-delete="${escapeHTML(goal.id)}" title="Delete goal">✕</button>
        </div>
      </div>`;
  }).join("");
}

function addCodingGoal() {
  if (!activeProfile) return;

  const title = prompt("Enter your coding or learning goal:");
  if (!title || !title.trim()) return;

  const targetInput = prompt("Enter your target number (problems, modules, milestones, etc.):", "10");
  const target = parseInt(targetInput, 10);

  if (!target || target <= 0) {
    alert("Please enter a valid target greater than zero.");
    return;
  }

  activeProfile.codingGoals = activeProfile.codingGoals || [];
  activeProfile.codingGoals.push({
    id: `goal-${Date.now()}`,
    title: title.trim(),
    target,
    progress: 0
  });

  saveProfilesToStorage();
  renderCodingGoals();
  showToast("New coding goal created! 🎯");
}

function updateCodingGoal(goalId, amount) {
  if (!activeProfile) return;

  const goal = (activeProfile.codingGoals || []).find(g => g.id === goalId);
  if (!goal) return;

  goal.progress = Math.max(0, Math.min(goal.target, goal.progress + amount));

  saveProfilesToStorage();
  renderCodingGoals();

  if (goal.progress >= goal.target) {
    showToast(`🎉 Goal completed: ${goal.title}`);
  } else {
    showToast(`Goal progress updated: ${goal.progress}/${goal.target}`);
  }
}

function deleteCodingGoal(goalId) {
  if (!activeProfile) return;

  activeProfile.codingGoals = (activeProfile.codingGoals || []).filter(g => g.id !== goalId);
  saveProfilesToStorage();
  renderCodingGoals();

  showToast("Coding goal deleted.");
}

// ============================================================================
// 14. PROFILE MODAL
// ============================================================================

function openProfileModal() {
  const backdrop = document.getElementById("profileModalBackdrop");
  const list = document.getElementById("profilesList");

  if (!backdrop || !list) return;

  list.innerHTML = allProfiles.map(profile => {
    const active = profile.id === activeProfile.id;

    return `
      <div class="profile-item ${active ? "active-profile" : ""}"
        data-profile-id="${escapeHTML(profile.id)}" role="button" tabindex="0">
        <div class="profile-item-left">
          <div class="profile-item-avatar" style="background:${profile.avatarBg || ""}">
            ${getInitials(profile.name)}
          </div>
          <div class="profile-item-info">
            <span class="profile-item-name">${escapeHTML(profile.name)}</span>
            <span class="profile-item-role">${escapeHTML(profile.role)}</span>
          </div>
        </div>
        <div>
          ${active
            ? `<span class="profile-active-tag">Active ✓</span>`
            : `<span class="profile-switch-btn-subtle">Switch →</span>`}
        </div>
      </div>`;
  }).join("");

  backdrop.classList.add("open");
  backdrop.setAttribute("aria-hidden", "false");
}

function closeProfileModal() {
  const backdrop = document.getElementById("profileModalBackdrop");
  if (!backdrop) return;

  backdrop.classList.remove("open");
  backdrop.setAttribute("aria-hidden", "true");
}

// ============================================================================
// 15. TASK MODAL & VALIDATION
// ============================================================================

function openTaskModal(taskId = null) {
  const backdrop = document.getElementById("taskModalBackdrop");
  const title = document.getElementById("modalTitle");
  const subtitle = document.getElementById("modalSubtitle");
  const saveButton = document.getElementById("saveTaskBtn");

  const titleInput = document.getElementById("modalTaskTitle");
  const categoryInput = document.getElementById("modalTaskCategory");
  const priorityInput = document.getElementById("modalTaskPriority");
  const dateInput = document.getElementById("modalTaskDueDate");
  const timeInput = document.getElementById("modalTaskTime");

  clearModalErrors();

  if (taskId) {
    const task = activeProfile.tasks.find(t => t.id === taskId);
    if (!task) return;

    editingTaskId = taskId;

    if (title) title.textContent = "Edit Assignment or Task";
    if (subtitle) subtitle.textContent = "Update task details below and save your changes";
    if (saveButton) saveButton.textContent = "Save Changes";

    if (titleInput) titleInput.value = task.title;
    if (categoryInput) categoryInput.value = task.category;
    if (priorityInput) priorityInput.value = task.priority;
    if (dateInput) dateInput.value = task.dueDate;
    if (timeInput) timeInput.value = task.estimatedMinutes;
  } else {
    editingTaskId = null;

    if (title) title.textContent = "Add New Assignment or Task";
    if (subtitle) subtitle.textContent = "Enter details below to schedule your study task";
    if (saveButton) saveButton.textContent = "+ Create Task";

    if (titleInput) titleInput.value = "";
    if (categoryInput) categoryInput.value = "Coursework";
    if (priorityInput) priorityInput.value = "Medium";
    if (dateInput) dateInput.value = getTodayDateString();
    if (timeInput) timeInput.value = "45";
  }

  if (backdrop) {
    backdrop.classList.add("open");
    backdrop.setAttribute("aria-hidden", "false");
  }

  setTimeout(() => titleInput?.focus(), 100);
}

function closeTaskModal() {
  const backdrop = document.getElementById("taskModalBackdrop");
  const form = document.getElementById("taskModalForm");

  backdrop?.classList.remove("open");
  backdrop?.setAttribute("aria-hidden", "true");
  form?.reset();

  editingTaskId = null;
  clearModalErrors();
}

function clearModalErrors() {
  const banner = document.getElementById("formErrorBanner");
  if (banner) banner.style.display = "none";

  document.querySelectorAll(".field-error").forEach(el => el.textContent = "");
  document.querySelectorAll(".input-error").forEach(el => el.classList.remove("input-error"));
}

function validateTaskInput(title, date, minutes) {
  const errors = {};

  if (!title || title.trim().length < 2) {
    errors.title = "Please enter a task title (at least 2 characters).";
  }

  if (!date || isNaN(new Date(date).getTime())) {
    errors.dueDate = "Please select a valid deadline date.";
  }

  const duration = Number(minutes);
  if (!minutes || !Number.isFinite(duration) || duration < 5 || duration > 600) {
    errors.time = "Enter a duration between 5 and 600 minutes.";
  }

  return { isValid: Object.keys(errors).length === 0, errors };
}

function handleTaskModalSubmit(event) {
  event.preventDefault();

  const titleInput = document.getElementById("modalTaskTitle");
  const categoryInput = document.getElementById("modalTaskCategory");
  const priorityInput = document.getElementById("modalTaskPriority");
  const dateInput = document.getElementById("modalTaskDueDate");
  const timeInput = document.getElementById("modalTaskTime");

  const title = titleInput?.value.trim() || "";
  const category = categoryInput?.value || "Coursework";
  const priority = priorityInput?.value || "Medium";
  const dueDate = dateInput?.value || "";
  const estimatedMinutes = timeInput?.value || "";

  clearModalErrors();

  const validation = validateTaskInput(title, dueDate, estimatedMinutes);

  if (!validation.isValid) {
    const banner = document.getElementById("formErrorBanner");
    if (banner) banner.style.display = "block";

    if (validation.errors.title) {
      setText("titleError", validation.errors.title);
      titleInput?.classList.add("input-error");
    }

    if (validation.errors.dueDate) {
      setText("dueDateError", validation.errors.dueDate);
      dateInput?.classList.add("input-error");
    }

    if (validation.errors.time) {
      setText("timeError", validation.errors.time);
      timeInput?.classList.add("input-error");
    }

    return;
  }

  if (editingTaskId) {
    const task = activeProfile.tasks.find(t => t.id === editingTaskId);

    if (task) {
      Object.assign(task, {
        title,
        category,
        priority,
        dueDate,
        estimatedMinutes: parseInt(estimatedMinutes, 10)
      });

      saveProfilesToStorage();
      renderAll();
      triggerRecommendation();
      closeTaskModal();
      showToast("Task updated successfully ✎");
      return;
    }
  }

  const task = {
    id: `task-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    title,
    category,
    priority,
    dueDate,
    estimatedMinutes: parseInt(estimatedMinutes, 10),
    completed: false
  };

  activeProfile.tasks.unshift(task);
  currentFilter = "all";
  updateFilterButtonsActiveUI("all");

  saveProfilesToStorage();
  renderAll();
  triggerRecommendation();
  closeTaskModal();

  showToast(`Task created: "${task.title}"`);
}

function toggleTaskCompletion(taskId) {
  if (!activeProfile) return;

  const task = activeProfile.tasks.find(t => t.id === taskId);
  if (!task) return;

  task.completed = !task.completed;

  saveProfilesToStorage();
  renderAll();
  triggerRecommendation();

  showToast(task.completed ? "Task completed! 🎉" : "Task marked pending.");
}

function deleteTask(taskId) {
  if (!activeProfile) return;

  const task = activeProfile.tasks.find(t => t.id === taskId);
  const title = task?.title || "Task";

  activeProfile.tasks = activeProfile.tasks.filter(t => t.id !== taskId);

  saveProfilesToStorage();
  renderAll();
  triggerRecommendation();

  showToast(`Deleted: "${title}"`);
}

// ============================================================================
// 16. STUDY HOURS & GOAL
// ============================================================================

function logManualStudyHours() {
  if (!activeProfile) return;

  const input = prompt("Enter offline study hours (e.g. 1 or 0.5):", "1");
  if (input === null || input.trim() === "") return;

  const hours = Number(input);

  if (!Number.isFinite(hours) || hours <= 0 || hours > 24) {
    alert("Enter a valid amount of study time between 0 and 24 hours.");
    return;
  }

  activeProfile.studyHoursToday = Math.round((activeProfile.studyHoursToday + hours) * 100) / 100;
  activeProfile.studySessionsCompleted += 1;
  activeProfile.lastStudyDate = getTodayDateString();

  saveProfilesToStorage();
  renderAll();

  showToast(`${hours} study hour${hours === 1 ? "" : "s"} logged 📚`);
}

function editStudyGoal() {
  if (!activeProfile) return;

  const input = prompt("Set daily study goal in hours:", activeProfile.studyGoalHours);
  if (input === null || input.trim() === "") return;

  const goal = Number(input);

  if (!Number.isFinite(goal) || goal <= 0 || goal > 24) {
    alert("Please enter a study goal between 0 and 24 hours.");
    return;
  }

  activeProfile.studyGoalHours = Math.round(goal * 10) / 10;

  saveProfilesToStorage();
  renderAll();

  showToast(`Daily goal set to ${goal} hours 🎯`);
}

// ============================================================================
// 17. TIMER ENGINE
// ============================================================================

function setupTimerControls() {
  const startButton = document.getElementById("startTimerBtn");
  const pauseButton = document.getElementById("pauseTimerBtn");
  const resetButton = document.getElementById("resetTimerBtn");

  const pomodoroButton = document.getElementById("modePomodoro");
  const shortButton = document.getElementById("modeShortBreak");
  const longButton = document.getElementById("modeLongBreak");

  pomodoroButton?.addEventListener("click", () => setTimerMode("pomodoro"));
  shortButton?.addEventListener("click", () => setTimerMode("shortBreak"));
  longButton?.addEventListener("click", () => setTimerMode("longBreak"));

  startButton?.addEventListener("click", startTimer);
  pauseButton?.addEventListener("click", pauseTimer);

  resetButton?.addEventListener("click", () => {
    pauseTimer();
    timerState.remainingSeconds = timerState.totalSeconds;
    timerState.sessionLogged = false;
    updateTimerDisplay();
    updateTimerStatus("Ready", "active-timer");
  });
}

function setTimerMode(mode) {
  pauseTimer();

  const modes = {
    pomodoro: { seconds: 25 * 60, label: "Deep Work Session" },
    shortBreak: { seconds: 5 * 60, label: "Relax & Recharge" },
    longBreak: { seconds: 15 * 60, label: "Long Break • Recharge" }
  };

  if (!modes[mode]) return;

  timerState.mode = mode;
  timerState.totalSeconds = modes[mode].seconds;
  timerState.remainingSeconds = modes[mode].seconds;
  timerState.sessionLogged = false;

  const sublabel = document.getElementById("timerSublabel");
  if (sublabel) {
    sublabel.textContent = modes[mode].label;
    sublabel.style.color = "var(--text-muted)";
  }

  updateTimerModeButtons();
  updateTimerDisplay();
  updateTimerStatus("Ready", "active-timer");
}

function updateTimerModeButtons() {
  const ids = {
    pomodoro: "modePomodoro",
    shortBreak: "modeShortBreak",
    longBreak: "modeLongBreak"
  };

  Object.entries(ids).forEach(([mode, id]) => {
    const button = document.getElementById(id);
    button?.classList.toggle("active", timerState.mode === mode);
  });
}

function startTimer() {
  if (timerState.isRunning || timerState.remainingSeconds <= 0) return;

  timerState.isRunning = true;
  updateTimerStatus(timerState.mode === "pomodoro" || timerState.mode === "custom" ? "Focusing..." : "Break Time", "positive");

  timerState.intervalId = setInterval(() => {
    if (timerState.remainingSeconds <= 0) {
      finishTimerSession();
      return;
    }

    timerState.remainingSeconds -= 1;
    updateTimerDisplay();

    if (timerState.remainingSeconds <= 0) finishTimerSession();
  }, 1000);
}

function pauseTimer() {
  stopTimerInterval();
  timerState.isRunning = false;
  updateTimerStatus("Paused", "alert");
}

function stopTimerInterval() {
  if (timerState.intervalId !== null) {
    clearInterval(timerState.intervalId);
    timerState.intervalId = null;
  }
}

function finishTimerSession() {
  if (timerState.sessionLogged) return;

  pauseTimer();
  timerState.sessionLogged = true;
  playNotificationChime();

  // Only focus/custom sessions count as study time.
  if (timerState.mode === "pomodoro" || timerState.mode === "custom") {
    const hours = Math.round((timerState.totalSeconds / 3600) * 100) / 100;

    if (activeProfile) {
      activeProfile.studyHoursToday = Math.round((activeProfile.studyHoursToday + hours) * 100) / 100;
      activeProfile.studySessionsCompleted += 1;
      activeProfile.lastStudyDate = getTodayDateString();

      saveProfilesToStorage();
      renderAll();

      showToast(`Focus session completed! ${Math.round(timerState.totalSeconds / 60)} minutes logged 🎉`);
    }
  } else {
    showToast("Break completed! Time to get back to focus 🌿");
  }

  timerState.remainingSeconds = timerState.totalSeconds;
  updateTimerDisplay();
  updateTimerStatus("Completed!", "positive");
}

function updateTimerDisplay() {
  const clock = document.getElementById("timerClock");
  if (!clock) return;

  const mins = Math.floor(timerState.remainingSeconds / 60);
  const secs = timerState.remainingSeconds % 60;

  clock.textContent = `${padZero(mins)}:${padZero(secs)}`;
}

function updateTimerStatus(text, className = "") {
  const badge = document.getElementById("timerStatusBadge");
  if (!badge) return;

  badge.textContent = text;
  badge.className = `badge-subtle ${className}`;
}

function playNotificationChime() {
  try {
    const AudioClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioClass) return;

    const context = new AudioClass();
    if (context.state === "suspended") context.resume();

    const oscillator = context.createOscillator();
    const gain = context.createGain();

    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(587.33, context.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(880, context.currentTime + 0.3);

    gain.gain.setValueAtTime(0.18, context.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 0.6);

    oscillator.connect(gain);
    gain.connect(context.destination);

    oscillator.start();
    oscillator.stop(context.currentTime + 0.6);

    setTimeout(() => context.close().catch(() => {}), 1000);
  } catch (error) {
    console.warn("Notification sound unavailable:", error);
  }
}

// ============================================================================
// 18. EVENT LISTENERS
// ============================================================================

function setupEventListeners() {
  // PROFILE MODAL
  document.getElementById("profileCardBtn")?.addEventListener("click", openProfileModal);
  document.getElementById("topSwitchProfileBtn")?.addEventListener("click", openProfileModal);
  document.getElementById("closeProfileModalBtn")?.addEventListener("click", closeProfileModal);

  document.getElementById("profileModalBackdrop")?.addEventListener("click", event => {
    if (event.target.id === "profileModalBackdrop") closeProfileModal();
  });

  document.getElementById("profilesList")?.addEventListener("click", event => {
    const profileItem = event.target.closest("[data-profile-id]");
    if (profileItem) switchProfile(profileItem.dataset.profileId);
  });

  document.getElementById("createProfileForm")?.addEventListener("submit", event => {
    event.preventDefault();

    const name = document.getElementById("newProfileName");
    const role = document.getElementById("newProfileRole");

    if (name?.value.trim()) {
      createCustomProfile(name.value, role?.value || "");
      name.value = "";
      if (role) role.value = "";
    }
  });

  // TASK MODAL
  document.getElementById("openTaskModalBtn")?.addEventListener("click", () => openTaskModal());
  document.getElementById("openTaskModalSecondaryBtn")?.addEventListener("click", () => openTaskModal());
  document.getElementById("closeTaskModalBtn")?.addEventListener("click", closeTaskModal);
  document.getElementById("cancelTaskModalBtn")?.addEventListener("click", closeTaskModal);

  document.getElementById("taskModalBackdrop")?.addEventListener("click", event => {
    if (event.target.id === "taskModalBackdrop") closeTaskModal();
  });

  document.getElementById("taskModalForm")?.addEventListener("submit", handleTaskModalSubmit);

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      closeTaskModal();
      closeProfileModal();
    }
  });

  // TASK ACTIONS
  document.getElementById("taskItemsList")?.addEventListener("click", event => {
    if (event.target.classList.contains("task-check")) {
      toggleTaskCompletion(event.target.id);
      return;
    }

    const edit = event.target.closest("[data-edit-id]");
    if (edit) {
      openTaskModal(edit.dataset.editId);
      return;
    }

    const del = event.target.closest("[data-delete-id]");
    if (del) deleteTask(del.dataset.deleteId);
  });

  // TASK FILTERS
  document.getElementById("taskFilters")?.addEventListener("click", event => {
    const button = event.target.closest(".pill-btn");
    if (!button) return;

    currentFilter = button.dataset.filter || "all";
    updateFilterButtonsActiveUI(currentFilter);
    renderTasks();
  });

  // TASK SORTING
  document.getElementById("taskSortSelect")?.addEventListener("change", event => {
    currentSort = event.target.value;
    renderTasks();
    showToast(`Sorted by ${event.target.options[event.target.selectedIndex].text}`);
  });

  // RECOMMENDATION TIME
  const chips = document.querySelectorAll(".time-chip");
  const minutesInput = document.getElementById("availableMinutesInput");

  chips.forEach(chip => {
    chip.addEventListener("click", () => {
      chips.forEach(c => c.classList.remove("active"));
      chip.classList.add("active");

      if (minutesInput) minutesInput.value = parseInt(chip.dataset.time, 10);
      triggerRecommendation();
    });
  });

  minutesInput?.addEventListener("input", () => {
    chips.forEach(chip => {
      chip.classList.toggle("active", parseInt(chip.dataset.time, 10) === parseInt(minutesInput.value, 10));
    });
  });

  document.getElementById("btnGetRecommendation")?.addEventListener("click", triggerRecommendation);

  // DEADLINES
  document.getElementById("deadlineItemsList")?.addEventListener("click", event => {
    const button = event.target.closest("[data-delete-deadline]");
    if (!button || !activeProfile) return;

    activeProfile.deadlines = activeProfile.deadlines.filter(d => d.id !== button.dataset.deleteDeadline);
    saveProfilesToStorage();
    renderAll();
    showToast("Deadline removed");
  });

  document.getElementById("btnAddDeadlinePrompt")?.addEventListener("click", addDeadlinePrompt);

  // CODING STREAK
  document.getElementById("streakCard")?.addEventListener("click", toggleCodingStreakToday);

  // CODING GOALS
  const addGoalButton =
    document.getElementById("btnAddCodingGoal") ||
    document.getElementById("addCodingGoalBtn") ||
    document.getElementById("btnAddGoal");

  addGoalButton?.addEventListener("click", addCodingGoal);

  document.addEventListener("click", event => {
    const increment = event.target.closest("[data-goal-increment]");
    const decrement = event.target.closest("[data-goal-decrement]");
    const deleteGoal = event.target.closest("[data-goal-delete]");

    if (increment) updateCodingGoal(increment.dataset.goalIncrement, 1);
    if (decrement) updateCodingGoal(decrement.dataset.goalDecrement, -1);
    if (deleteGoal) deleteCodingGoal(deleteGoal.dataset.goalDelete);
  });

  // STUDY HOURS
  document.getElementById("btnLogStudyPrompt")?.addEventListener("click", logManualStudyHours);
  document.getElementById("statStudyGoal")?.addEventListener("click", editStudyGoal);

  // MOBILE SIDEBAR
  const menu = document.getElementById("mobileMenuBtn");
  const sidebar = document.getElementById("appSidebar");
  const backdrop = document.getElementById("sidebarBackdrop");

  if (menu && sidebar && backdrop) {
    menu.addEventListener("click", () => {
      sidebar.classList.toggle("open");
      backdrop.classList.toggle("active");
    });

    backdrop.addEventListener("click", () => {
      sidebar.classList.remove("open");
      backdrop.classList.remove("active");
    });
  }

  // TIMER
  setupTimerControls();

  // DEMO RESET
  document.getElementById("footerDemoBtn")?.addEventListener("click", event => {
    event.preventDefault();

    allProfiles = JSON.parse(JSON.stringify(DEFAULT_PROFILES)).map(normalizeProfile);
    activeProfile = allProfiles[0];

    saveProfilesToStorage();
    renderAll();
    triggerRecommendation();

    showToast("Hackathon demo data reloaded ⚡");
  });

  // DATA RESET
  document.getElementById("footerClearBtn")?.addEventListener("click", event => {
    event.preventDefault();

    if (!activeProfile) return;

    if (!confirm(`Reset all tasks and data for ${activeProfile.name}?`)) return;

    activeProfile.tasks = [];
    activeProfile.deadlines = [];
    activeProfile.studyHoursToday = 0;
    activeProfile.studySessionsCompleted = 0;
    activeProfile.codingActivity = [];
    activeProfile.codingStreak = 0;
    activeProfile.codingStreakActiveToday = false;
    activeProfile.codingGoals = [];
    activeProfile.lastStudyDate = getTodayDateString();

    saveProfilesToStorage();
    renderAll();
    triggerRecommendation();

    showToast(`Data cleared for ${activeProfile.name}.`);
  });
}

function addDeadlinePrompt() {
  if (!activeProfile) return;

  const title = prompt("Enter exam or project title:");
  if (!title || !title.trim()) return;

  const course = prompt("Enter course or details:", activeProfile.role);
  const days = prompt("How many days from now is it due?", "7");

  if (days === null) return;

  const daysNumber = parseInt(days, 10);
  if (isNaN(daysNumber)) {
    alert("Enter a valid number of days.");
    return;
  }

  activeProfile.deadlines.push({
    id: `dl-${Date.now()}`,
    title: title.trim(),
    course: course?.trim() || "Coursework",
    targetDate: getFutureDateString(daysNumber)
  });

  saveProfilesToStorage();
  renderAll();

  showToast(`Deadline added: ${title.trim()}`);
}

function updateFilterButtonsActiveUI(activeKey) {
  const container = document.getElementById("taskFilters");
  if (!container) return;

  container.querySelectorAll(".pill-btn").forEach(button => {
    button.classList.toggle("active", button.dataset.filter === activeKey);
  });
}

// ============================================================================
// 19. GENERAL UTILITIES
// ============================================================================

function getInitials(name) {
  if (!name) return "FF";

  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].substring(0, 2).toUpperCase();

  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function escapeHTML(value) {
  if (value === undefined || value === null) return "";

  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function setText(id, value) {
  const element = document.getElementById(id);
  if (element) element.textContent = value;
}

function initGreetingAndDate() {
  const dateElement = document.getElementById("currentDateDisplay");
  if (!dateElement) return;

  dateElement.textContent = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "short",
    day: "numeric",
    year: "numeric"
  });
}

function showToast(message) {
  const toast = document.getElementById("toastNotification");
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");

  if (toastTimeout) clearTimeout(toastTimeout);

  toastTimeout = setTimeout(() => {
    toast.classList.remove("show");
  }, 2600);
}
