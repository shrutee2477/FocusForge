
# FocusForge 🎯
### Student Productivity & Academic Mission Control Dashboard

FocusForge is a browser-based productivity dashboard designed to help college students manage academic responsibilities, track deadlines, build coding consistency, and improve their study habits — all from one unified workspace.

Instead of switching between multiple applications to track assignments, exams, coding practice, and study sessions, FocusForge brings everything together into a single personalized **Student Mission Control**.

Built using HTML5, CSS3, and Vanilla JavaScript, FocusForge operates entirely in the browser with no backend server, database, framework, or paid API dependency.

---

## 📌 Table of Contents

- [Overview](#-overview)
- [Problem Statement](#-problem-statement)
- [Our Solution](#-our-solution)
- [Key Features](#-key-features)
- [How FocusForge Works](#-how-focusforge-works)
- [Tech Stack](#-tech-stack)
- [Architecture](#-architecture)
- [Project Structure](#-project-structure)
- [Data Persistence](#-data-persistence)
- [UI and Design System](#-ui-and-design-system)
- [Getting Started](#-getting-started)
- [Deployment](#-deployment)
- [Hackathon Demo](#-hackathon-demo)
- [Limitations](#-limitations)
- [Future Enhancements](#-future-enhancements)
- [Contributing](#-contributing)
- [License](#-license)

---

## 🌟 Overview

FocusForge is a lightweight, local-first productivity platform that helps students move from planning their academic workload to actually completing it.

It combines task management, deadline monitoring, focus sessions, study analytics, coding streaks, and personalized learning goals into one dashboard.

### Project Goals

- Reduce academic overwhelm by organizing tasks and deadlines.
- Help students prioritize work based on urgency and available time.
- Encourage focused study through structured Pomodoro sessions.
- Build consistent coding and learning habits.
- Provide measurable insights into daily productivity.
- Keep the experience simple, fast, accessible, and free to use.

---

## ❗ Problem Statement

College students frequently use multiple platforms to manage their academic life:

- Learning Management Systems for assignments and coursework.
- Calendar applications for exams and important dates.
- Notes or to-do applications for daily planning.
- Coding platforms for DSA and technical practice.
- Timers and productivity applications for study sessions.

This fragmented workflow makes it difficult to maintain a clear picture of priorities, often resulting in missed deadlines, inconsistent study habits, procrastination, and unnecessary stress.

Students don't necessarily need another complicated productivity application. They need a single workspace that clearly answers three questions:

1. What needs to be completed?
2. What should I work on next?
3. How consistent am I becoming?

---

## 💡 Our Solution

FocusForge transforms student productivity into a unified workflow:

**PLAN → PRIORITIZE → FOCUS → TRACK → IMPROVE**

| Stage | FocusForge Feature |
|---|---|
| Plan | Task and Assignment Hub |
| Prioritize | Smart Task Recommendation Engine |
| Focus | Pomodoro Focus Timer |
| Track | Study Statistics and Coding Streaks |
| Improve | Learning Goals and Progress Tracking |

The dashboard acts as a personal academic mission control, helping students make informed decisions about their time and maintain consistency in their learning journey.

---

## ✨ Key Features

### 1. 📊 Personalized Student Dashboard

A centralized overview of the student's daily productivity.

- Personalized greeting and date.
- Tasks due today.
- Completed and pending task statistics.
- Daily study hours.
- Daily study goal progress.
- Upcoming major deadline.
- Coding streak overview.
- Quick navigation to productivity tools.

---

### 2. 📝 Task & Assignment Hub

Manage academic tasks, coding activities, and personal responsibilities.

**Task management capabilities:**

- Create tasks with a title.
- Assign a category.
- Set priority.
- Add deadlines.
- Estimate completion time.
- Mark tasks as completed or pending.
- Delete tasks.
- Filter tasks by completion status and priority.
- Sort tasks based on deadlines, priority, and duration.

**Supported categories:**

- Coursework
- Coding
- Exam Prep
- Personal

**Priority levels:**

- 🔴 High
- 🟡 Medium
- 🟢 Low

Task statistics update as tasks are added, completed, or removed.

---

### 3. ⚡ Smart Task Recommendation Engine

Choosing what to study next can be just as difficult as studying itself.

FocusForge includes a rule-based recommendation system that helps students select their next task according to the time available and task urgency.

**Inputs:**

- Available time.
- Task deadline.
- Priority.
- Estimated completion time.
- Completion status.
- Overdue status.

The system evaluates eligible tasks and recommends a suitable next activity.

Students can select their available time from predefined options or enter a custom duration.

**Goal:** Reduce decision fatigue and help students start working instead of spending time deciding what to do.

> FocusForge's recommendation engine is rule-based and runs locally. It does not depend on an external AI API.

---

### 4. 🎯 Exam Radar & Deadline Tracker

Keep track of upcoming academic milestones before they become last-minute emergencies.

- Add exams, assignments, projects, and important deadlines.
- View upcoming deadlines.
- Track time remaining.
- Identify overdue items.
- Visual urgency indicators.
- Monitor completed deadlines.

The deadline overview helps students understand which academic commitments require immediate attention.

---

### 5. ⏱️ Pomodoro Focus Timer

A built-in focus timer turns planned work into structured study sessions.

#### Timer Modes

| Mode | Duration | Purpose |
|---|---:|---|
| Focus Session | 25 minutes | Deep work and studying |
| Short Break | 5 minutes | Brief recovery |
| Long Break | 15 minutes | Extended recovery |

#### Timer Controls

- Start.
- Pause.
- Resume.
- Reset.
- Switch between timer modes.
- Live countdown in `MM:SS` format.

Completed focus sessions contribute to study statistics.

Break time is kept separate from productive study time, ensuring that study metrics represent focus sessions rather than total timer usage.

---

### 6. 📈 Study Hours & Daily Progress

Track how much time is invested in studying each day.

- Automatically track completed focus sessions.
- Manually log study hours for offline or untracked work.
- Set a daily study target.
- View hours studied.
- Track remaining study time.
- Monitor completed study sessions.
- Visual daily progress bar.

This helps students understand their study patterns and work toward achievable daily goals.

---

### 7. 🔥 Coding Streak & Weekly Activity

Build a consistent coding habit rather than relying on occasional intense sessions.

- Log coding activity for the current day.
- Track consecutive active days.
- Calculate coding streaks using calendar dates.
- View weekly activity.
- Identify coding consistency across the week.
- Display streak-based motivational feedback.

A coding streak is based on recorded activity dates rather than simply toggling a counter.

---

### 8. 🚀 Coding & Learning Goal Tracker

Set personal goals for technical growth and track progress over time.

Examples:

- Solve 30 DSA problems.
- Complete 5 Java modules.
- Learn SQL joins.
- Build 3 frontend components.
- Complete one Python project.
- Practice coding for 7 days.

**Goal management:**

- Create learning goals.
- Define a target.
- Track current progress.
- Update progress.
- Edit goal details.
- Delete goals.
- Monitor completion.

Learning goals help convert broad ambitions into smaller, trackable milestones.

---

### 9. 👤 Multi-Profile Support

FocusForge supports multiple student profiles, allowing users to switch between different student contexts.

Each profile can maintain its own:

- Name.
- Course or branch.
- Academic year.
- Tasks.
- Deadlines.
- Study statistics.
- Coding activity.
- Learning goals.

Profile switching allows personalized dashboards without mixing the productivity data of different profiles.

---

### 10. 💾 Local-First Data Persistence

FocusForge uses browser LocalStorage to save application data.

Data is saved locally, allowing the application to retain information across page refreshes and browser restarts.

Persisted information includes relevant:

- Student profiles.
- Tasks.
- Deadlines.
- Study statistics.
- Coding activity dates.
- Learning goals.

The application does not require an account, database, or backend server.

---

### 11. 🧪 Hackathon Demo & Reset

FocusForge includes demo and reset controls to make testing and demonstrations easier.

- Load demo data to showcase a populated dashboard.
- Demonstrate task management.
- Display deadline countdowns.
- Show study statistics.
- Test the focus timer.
- Demonstrate coding streaks and learning goals.
- Reset data for a fresh demonstration.

This makes the application easier for judges and new users to explore without manually entering data first.

---

## ⚙️ How FocusForge Works

### Task Management Workflow

Tasks are stored as JavaScript objects in application state.

Each task contains relevant information such as:

- Unique identifier.
- Title.
- Category.
- Priority.
- Due date.
- Estimated duration.
- Completion status.

JavaScript renders the task data into the dashboard.

When a task is created, edited, completed, or deleted:

1. The application state is updated.
2. The interface is rendered again.
3. Updated data is saved to LocalStorage.
4. Dashboard statistics are recalculated.

---

### Deadline Calculation

Deadline information is calculated using the stored deadline date and the current date.

The application determines whether an item is:

- Upcoming.
- Approaching.
- Due today.
- Overdue.
- Completed.

Visual indicators help students distinguish between routine tasks and urgent deadlines.

---

### Recommendation Logic

The recommendation engine evaluates pending tasks against the user's available time.

Tasks that are already completed are excluded.

The remaining tasks are evaluated using factors such as:

- Priority.
- Deadline proximity.
- Estimated duration.
- Overdue status.
- Available study time.

The system then selects a suitable task to recommend.

This is a lightweight decision-making system rather than a generative AI model, making it fast, free, and entirely client-side.

---

### Pomodoro & Study Tracking

The focus timer uses JavaScript timing mechanisms to manage countdowns.

During a focus session:

1. The timer starts.
2. The remaining time is updated.
3. The session can be paused or resumed.
4. The timer can be reset.
5. When the focus session finishes, study statistics are updated.

Break sessions are not counted as productive study hours.

---

### Coding Activity Tracking

Coding activity is recorded using calendar-date entries.

The streak calculation evaluates recorded dates to determine consecutive activity.

This allows the application to distinguish between:

- Activity today.
- Activity on previous days.
- Consecutive coding days.
- Broken streaks.
- Weekly activity.

---

## 🛠️ Tech Stack

FocusForge intentionally uses a minimal technology stack to keep the application lightweight, understandable, and easy to deploy.

| Technology | Usage |
|---|---|
| HTML5 | Semantic structure and application components |
| CSS3 | Styling, layout, responsiveness, animations, and design system |
| Vanilla JavaScript (ES6+) | Application logic, state management, event handling, and DOM rendering |
| LocalStorage | Persistent client-side data storage |
| Git & GitHub | Version control and project hosting |
| GitHub Pages | Static website deployment |

### Architectural Constraints

FocusForge is designed to operate without external application dependencies.

- No React, Vue, Angular, or frontend frameworks.
- No TypeScript.
- No Bootstrap, Tailwind, or CSS libraries.
- No Node.js or backend server.
- No SQL or NoSQL database.
- No paid API dependency.

---

## 🏗️ Architecture

FocusForge follows a client-side architecture.

```text
┌────────────────────────────────────────────┐
│               FocusForge                │
│          Student Dashboard UI           │
└────────────────────┬─────────────────────┘
                     │
                     ▼
┌────────────────────────────────────────────┐
│             HTML5 + CSS3                │
│     Structure, layout, styling, UI       │
└────────────────────┬─────────────────────┘
                     │
                     ▼
┌────────────────────────────────────────────┐
│           Vanilla JavaScript             │
│                                          │
│  • Task Management                       │
│  • Deadline Calculations                 │
│  • Recommendations                       │
│  • Pomodoro Timer                       │
│  • Study Analytics                       │
│  • Coding Streaks                       │
│  • Learning Goals                        │
│  • Profile Management                     │
└────────────────────┬─────────────────────┘
                     │
                     ▼
┌────────────────────────────────────────────┐
│              LocalStorage               │
│       Persistent Browser Data            │
└────────────────────────────────────────────┘
```

The application processes user interactions locally and updates the dashboard without requiring network requests to a backend.

---

## 📂 Project Structure

```text
FocusForge/
│
├── index.html          # Dashboard structure and UI elements
├── style.css          # Styling, design system, and responsive layouts
├── script.js          # Application logic and state management
├── README.md          # Project documentation
├── .gitignore        # Git exclusion rules
│
└── assets/            # Optional assets for future enhancements
    └── images/
```

### File Responsibilities

| File | Responsibility |
|---|---|
| `index.html` | Defines dashboard sections, forms, buttons, modals, and UI structure |
| `style.css` | Handles theme, layout, component styling, and responsiveness |
| `script.js` | Handles task logic, timers, profiles, deadlines, recommendations, and persistence |
| `README.md` | Project overview, technical details, and setup documentation |
| `.gitignore` | Excludes unnecessary files from version control |

---

## 💾 Data Persistence

FocusForge uses the browser's built-in LocalStorage API.

### Save Data

Application data is serialized into JSON and stored locally.

```javascript
localStorage.setItem(
    "focusforge_data",
    JSON.stringify(appData)
);
```

### Load Data

Stored data is retrieved and parsed when the application initializes.

```javascript
const savedData = localStorage.getItem("focusforge_data");

const appData = savedData
    ? JSON.parse(savedData)
    : null;
```

The actual application includes its own state initialization and data handling logic.

### Benefits

- No database setup.
- No server configuration.
- Instant local data access.
- Persistence across page refreshes.
- No account registration.
- Works offline after the application is available locally.

### Limitations

- Data is stored within the browser on the current device.
- Data is not automatically synchronized between devices.
- Clearing browser storage can erase saved data.
- LocalStorage is not intended for sensitive information.
- Users should export or back up important information if necessary.

---

## 🎨 UI & Design System

FocusForge follows a modern dark-mode-first SaaS dashboard aesthetic inspired by productivity tools such as Linear and Notion.

### Design Principles

- Minimal visual clutter.
- Clear information hierarchy.
- Consistent spacing.
- Rounded card components.
- Subtle hover and transition effects.
- Readable typography.
- Responsive dashboard layout.
- Consistent status and priority indicators.

### Color Palette

| Design Token | Color | Purpose |
|---|---|---|
| Background | `#0f172a` | Main background |
| Card Surface | `#1e293b` | Cards and elevated surfaces |
| Border | `#334155` | Dividers and component boundaries |
| Primary Accent | `#6366f1` | Actions and active states |
| Success | `#10b981` | Completed states and positive progress |
| Warning | `#f59e0b` | Approaching deadlines |
| Danger | `#ef4444` | Urgent deadlines and alerts |
| Primary Text | `#f8fafc` | Headings and main content |
| Secondary Text | `#94a3b8` | Labels and supporting information |

The interface is designed to maintain clarity while displaying multiple productivity metrics and tools.

---

## 🚀 Getting Started

### Prerequisites

No special software installation is required.

You only need:

- A modern web browser.
- The FocusForge project files.

### Run Locally

**Option 1 — Direct Browser**

1. Download or clone the repository.
2. Open the project folder.
3. Double-click `index.html`.
4. FocusForge opens in your browser.

**Option 2 — VS Code**

1. Open the FocusForge folder in VS Code.
2. Install the Live Server extension if needed.
3. Right-click `index.html`.
4. Select **Open with Live Server**.

The application runs entirely on the client side.

---

## 🌐 Deployment

FocusForge can be deployed for free using GitHub Pages.

### GitHub Pages Setup

1. Create a repository on GitHub.
2. Upload the FocusForge project files.
3. Open the repository.
4. Navigate to **Settings → Pages**.
5. Under Build and Deployment, select **Deploy from a branch**.
6. Select the `main` branch.
7. Select the root directory `/`.
8. Save the configuration.
9. Wait for the deployment workflow to finish.

GitHub will generate a public website URL for your project.

### Deployment Compatibility

FocusForge is a static web application, so it can also be hosted using other static hosting services.

No server-side deployment is necessary.

---

## 🏆 Hackathon Demo Strategy

FocusForge is designed to be demonstrated quickly while highlighting its core value.

### 1. The Problem — 20 Seconds

Students manage assignments, exams, coding practice, and study schedules across disconnected applications.

This creates unnecessary friction and makes it easy to lose track of academic priorities.

### 2. The Solution — 20 Seconds

FocusForge brings these activities into one personalized dashboard, allowing students to organize their tasks, prioritize their work, focus, and track their progress.

### 3. Live Demonstration

Show the judges:

1. Load the demo dashboard.
2. Review the daily productivity metrics.
3. Add a new academic task.
4. Complete a task and show the statistics update.
5. Demonstrate the deadline countdown.
6. Use the smart recommendation engine with a selected time limit.
7. Start the focus timer.
8. Show coding streaks and learning goals.
9. Switch student profiles.

### 4. Technical Highlights

- 100% client-side architecture.
- No backend infrastructure.
- No paid APIs.
- Browser-based persistent storage.
- Lightweight Vanilla JavaScript.
- Rule-based productivity recommendation system.
- Profile-specific productivity data.
- Responsive interface.

### 5. Closing Pitch

> "FocusForge doesn't just help students organize what they need to do. It helps them decide what to do next, focus on it, and build consistency over time. We turn scattered academic responsibilities into a single actionable mission control."

---

## ⚠️ Limitations

FocusForge is designed as a lightweight, local-first application.

Current architectural limitations include:

- No cloud synchronization.
- No online account system.
- No cross-device data synchronization.
- No real-time collaboration.
- No server-side backups.
- No LMS integrations.
- No external AI-powered recommendations.
- Browser storage limitations.

These limitations are intentional in the current version to maintain simplicity, zero infrastructure cost, and offline usability.

---

## 🔮 Future Enhancements

Potential future development directions include:

- AI-powered personalized study planning.
- Adaptive task recommendations.
- Calendar integration.
- LMS integration for automatic assignment retrieval.
- Notification and reminder systems.
- Cloud backup and synchronization.
- Cross-device profile synchronization.
- Advanced study analytics.
- Weekly and monthly productivity reports.
- Study session history and visualizations.
- Gamification, rewards, and achievement badges.
- Progressive Web App (PWA) support.
- Improved accessibility and keyboard navigation.

These features are planned possibilities and are not part of the current local-first implementation unless explicitly integrated.

---

## 🤝 Contributing

FocusForge is an evolving student productivity project.

Suggestions, feature ideas, bug reports, and improvements are welcome.

For contributions:

1. Fork the repository.
2. Create a feature branch.
3. Implement your changes.
4. Test the application locally.
5. Submit a pull request.

---

## 📄 License

FocusForge is developed as an educational and productivity project.

The project is intended to explore frontend development, browser-based state management, productivity systems, UI/UX design, and lightweight application architecture.

---

<p align="center">
  <strong>FocusForge 🎯 — Plan smarter. Focus deeper. Build consistently.</strong>
</p>
