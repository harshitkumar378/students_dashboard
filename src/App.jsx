import { useState } from "react";

const DAY_IN_MS = 1000 * 60 * 60 * 24;

const navItems = [
  { id: "overview", label: "Overview" },
  { id: "assignments", label: "Assignments" },
  { id: "courses", label: "Courses" },
  { id: "analytics", label: "Analytics" },
  { id: "messages", label: "Messages" },
];

const viewDetails = {
  overview: {
    label: "Overview",
    eyebrow: "BCA (AI and Data Science)",
    title: "Track coursework with a sharper academic command center.",
    copy:
      "Review assignments, faculty feedback, Web Development progress, and submission health from one professional React dashboard.",
  },
  assignments: {
    label: "Assignments",
    eyebrow: "Submission workspace",
    title: "Organize every task before the deadline arrives.",
    copy:
      "Add new submissions, monitor priority work, and keep upcoming deliverables visible across all subjects.",
  },
  courses: {
    label: "Courses",
    eyebrow: "Course portfolio",
    title: "Keep each subject aligned with attendance, labs, and progress.",
    copy:
      "View the current academic load, instructor details, and performance focus for every major course in the semester.",
  },
  analytics: {
    label: "Analytics",
    eyebrow: "Performance analytics",
    title: "Turn weekly study effort into clearer academic insight.",
    copy:
      "Compare progress, workload, score trends, and deadline pressure to decide where your attention matters most.",
  },
  messages: {
    label: "Messages",
    eyebrow: "Faculty and class updates",
    title: "Stay ahead of feedback, announcements, and advisor notes.",
    copy:
      "Keep conversations and academic updates in one stream so nothing important gets buried before submission day.",
  },
};

const courseCatalog = [
  {
    course: "Web Development",
    completion: 83,
    instructor: "Ms. Raina Das",
    attendance: 95,
    nextSession: "Thu, 11:00 AM",
    credits: 4,
    focus: "React layouts, component architecture, and deployment workflow",
    accent: "var(--teal)",
  },
  {
    course: "Distributed Systems",
    completion: 88,
    instructor: "Prof. Neeraj Sethi",
    attendance: 92,
    nextSession: "Wed, 9:00 AM",
    credits: 4,
    focus: "Consensus case study and reliability evaluation",
    accent: "var(--blue)",
  },
  {
    course: "Machine Learning Lab",
    completion: 76,
    instructor: "Dr. Iyer",
    attendance: 89,
    nextSession: "Fri, 2:00 PM",
    credits: 3,
    focus: "Model evaluation and notebook storytelling",
    accent: "var(--berry)",
  },
  {
    course: "Operating Systems",
    completion: 69,
    instructor: "Prof. Mehta",
    attendance: 86,
    nextSession: "Mon, 1:00 PM",
    credits: 4,
    focus: "Scheduling simulations and memory allocation",
    accent: "var(--gold)",
  },
  {
    course: "Database Systems",
    completion: 81,
    instructor: "Prof. Rao",
    attendance: 91,
    nextSession: "Tue, 10:00 AM",
    credits: 4,
    focus: "Normalization practice and indexing strategy",
    accent: "var(--coral)",
  },
  {
    course: "Human Computer Interaction",
    completion: 91,
    instructor: "Ms. Shah",
    attendance: 96,
    nextSession: "Thu, 3:00 PM",
    credits: 3,
    focus: "Wireframe critique and usability review",
    accent: "var(--forest)",
  },
  {
    course: "Academic Communication",
    completion: 87,
    instructor: "Ms. Kapoor",
    attendance: 94,
    nextSession: "Sat, 10:30 AM",
    credits: 2,
    focus: "Abstract revision and academic writing structure",
    accent: "var(--slate)",
  },
];

const assignmentBlueprints = [
  {
    id: "DS-302",
    title: "Distributed Systems Case Study",
    course: "Distributed Systems",
    dueOffset: 1,
    progress: 82,
    priority: "High",
    type: "Team report",
    owner: "Ayaan, Mira, Joel",
    deliverables: 4,
    score: 91,
  },
  {
    id: "WD-205",
    title: "Responsive Portfolio Dashboard",
    course: "Web Development",
    dueOffset: 2,
    progress: 58,
    priority: "High",
    type: "Frontend prototype",
    owner: "Ayaan",
    deliverables: 3,
    score: 90,
  },
  {
    id: "ML-221",
    title: "Regression Model Performance Review",
    course: "Machine Learning Lab",
    dueOffset: 3,
    progress: 64,
    priority: "Medium",
    type: "Notebook + slides",
    owner: "Ayaan",
    deliverables: 3,
    score: 88,
  },
  {
    id: "DB-210",
    title: "Schema Optimization Worksheet",
    course: "Database Systems",
    dueOffset: 4,
    progress: 67,
    priority: "Medium",
    type: "Worksheet",
    owner: "Ayaan",
    deliverables: 2,
    score: 86,
  },
  {
    id: "OS-214",
    title: "Memory Scheduling Simulation",
    course: "Operating Systems",
    dueOffset: 5,
    progress: 46,
    priority: "High",
    type: "Code submission",
    owner: "Ayaan",
    deliverables: 2,
    score: 84,
  },
  {
    id: "UX-118",
    title: "Campus App Wireframe Critique",
    course: "Human Computer Interaction",
    dueOffset: 7,
    progress: 73,
    priority: "Medium",
    type: "Design review",
    owner: "Studio group",
    deliverables: 5,
    score: 93,
  },
  {
    id: "COM-107",
    title: "Research Abstract Revision",
    course: "Academic Communication",
    dueOffset: -1,
    progress: 92,
    priority: "Critical",
    type: "Written submission",
    owner: "Ayaan",
    deliverables: 1,
    score: 89,
  },
];

const weeklyLoad = [
  { day: "Mon", hours: 2.5 },
  { day: "Tue", hours: 4.5 },
  { day: "Wed", hours: 3.2 },
  { day: "Thu", hours: 5.1 },
  { day: "Fri", hours: 3.8 },
  { day: "Sat", hours: 2.1 },
  { day: "Sun", hours: 1.6 },
];

const feedbackFeed = [
  {
    course: "Web Development",
    note: "The component structure is clean. Add a stronger mobile navigation treatment before final submission.",
    faculty: "Ms. Raina Das",
    tone: "Action",
  },
  {
    course: "Database Systems",
    note: "Normalization examples were strong. Add one more query optimization scenario.",
    faculty: "Prof. Rao",
    tone: "Refine",
  },
  {
    course: "Machine Learning Lab",
    note: "Visual explanation is clear and concise. Keep the confusion matrix section in the final deck.",
    faculty: "Dr. Iyer",
    tone: "Positive",
  },
  {
    course: "Academic Communication",
    note: "Your argument is persuasive. Tighten the opening paragraph and reduce repetition.",
    faculty: "Ms. Kapoor",
    tone: "Action",
  },
];

const messageThreads = [
  {
    sender: "Vishwakarma Gyan Chandra",
    subject: "Advisor check-in for the BCA project portfolio",
    preview:
      "Please keep Web Development and Machine Learning deliverables updated before Friday's review.",
    time: "12 min ago",
    tag: "Advisor",
    unread: true,
  },
  {
    sender: "Web Development Lab",
    subject: "Deploy the dashboard draft to GitHub Pages",
    preview:
      "Share the live link and screenshots in the class drive before the lab closes this week.",
    time: "48 min ago",
    tag: "Lab",
    unread: true,
  },
  {
    sender: "Distributed Systems Team",
    subject: "Case study references attached",
    preview:
      "Added the final fault-tolerance references and the revised conclusion for review tonight.",
    time: "1 hr ago",
    tag: "Team",
    unread: false,
  },
  {
    sender: "Placement Cell",
    subject: "Portfolio readiness workshop reminder",
    preview:
      "Bring your best UI work and latest academic projects for the mentor feedback session.",
    time: "Yesterday",
    tag: "Campus",
    unread: false,
  },
];

const announcementFeed = [
  {
    title: "Web Development practical demo on Friday",
    detail: "Responsive layout, API integration, and accessibility checks will be evaluated.",
  },
  {
    title: "Machine Learning lab report format updated",
    detail: "Add a metrics summary table and a short reflection section in the final notebook export.",
  },
  {
    title: "Advisor review block moved to 2:30 PM",
    detail: "Carry your project summary, assignment tracker, and subject-wise progress sheet.",
  },
];

const todayAgenda = [
  {
    time: "09:30 AM",
    title: "Review Web Development layout polish",
    detail: "Refine cards, typography, and responsive alignment before lab.",
  },
  {
    time: "12:00 PM",
    title: "Finalize Distributed Systems bibliography",
    detail: "Cross-check citation format and final edit notes from the team.",
  },
  {
    time: "04:00 PM",
    title: "Prepare advisor progress brief",
    detail: "Summarize completion rate, urgent tasks, and next milestones.",
  },
];

const resourceVault = [
  {
    title: "WebDev Component Checklist",
    subtitle: "Responsive grid, semantic HTML, and clean CTA hierarchy",
  },
  {
    title: "AI and DS Research Notes",
    subtitle: "Shortlist of model evaluation references for lab reports",
  },
  {
    title: "Submission Templates",
    subtitle: "Title page, rubric tracker, and presentation outline",
  },
];

const submissionChecklist = [
  "Confirm assignment title, subject, and due date.",
  "Attach supporting files or source links before submission.",
  "Review faculty notes and apply required refinements.",
  "Export a weekly plan after major updates to keep a backup.",
];

const startOfToday = () => {
  const date = new Date();
  date.setHours(0, 0, 0, 0);
  return date;
};

const addDays = (days) => {
  const date = startOfToday();
  date.setDate(date.getDate() + days);
  return date;
};

const parseInputDate = (value) => {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day);
};

const toInputDate = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const formatDate = (date) =>
  new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
  }).format(date);

const formatFullDate = (date) =>
  new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  }).format(date);

const getAssignmentStatus = (assignment, daysLeft) => {
  if (daysLeft < 0) return "Overdue";
  if (daysLeft <= 2) return "Urgent";
  if (assignment.progress >= 75) return "Review";
  return "On Track";
};

const createAssignmentRecord = (item) => {
  const dueDate =
    item.dueDate instanceof Date
      ? new Date(item.dueDate)
      : typeof item.dueDate === "string"
        ? parseInputDate(item.dueDate)
        : addDays(item.dueOffset ?? 0);

  dueDate.setHours(0, 0, 0, 0);
  const daysLeft = Math.ceil((dueDate - startOfToday()) / DAY_IN_MS);

  return {
    ...item,
    dueDate,
    daysLeft,
    deliverables: Number(item.deliverables ?? 1),
    progress: Number(item.progress ?? 0),
    score: Number(item.score ?? 0),
    status: getAssignmentStatus(item, daysLeft),
  };
};

const sortAssignments = (records) => [...records].sort((a, b) => a.dueDate - b.dueDate);

const buildCourseCode = (course) =>
  course
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

const createDefaultSubmission = () => ({
  title: "",
  course: "Web Development",
  dueDate: toInputDate(addDays(4)),
  priority: "Medium",
  type: "Code submission",
  owner: "Ayaan",
  deliverables: 1,
});

const App = () => {
  const [activeView, setActiveView] = useState("overview");
  const [assignmentRecords, setAssignmentRecords] = useState(() =>
    sortAssignments(assignmentBlueprints.map(createAssignmentRecord)),
  );
  const [showSubmissionForm, setShowSubmissionForm] = useState(false);
  const [workspaceNotice, setWorkspaceNotice] = useState(
    "All navigation tabs, the submission form, and weekly export are active.",
  );
  const [formState, setFormState] = useState(createDefaultSubmission);

  const assignments = sortAssignments(assignmentRecords);
  const gradedAssignments = assignments.filter((item) => item.score > 0);
  const courseProgress = courseCatalog.map(({ course, completion, accent }) => ({
    course,
    completion,
    accent,
  }));
  const courseScoreRows = courseCatalog.map((course) => {
    const related = gradedAssignments.filter((item) => item.course === course.course);
    const average = related.length
      ? Math.round(related.reduce((sum, item) => sum + item.score, 0) / related.length)
      : 0;

    return {
      course: course.course,
      average,
      accent: course.accent,
    };
  });

  const dueThisWeek = assignments.filter(
    (item) => item.daysLeft >= 0 && item.daysLeft <= 7,
  ).length;
  const overdueCount = assignments.filter((item) => item.daysLeft < 0).length;
  const completionRate = Math.round(
    assignments.reduce((sum, item) => sum + item.progress, 0) / assignments.length,
  );
  const averageScore = gradedAssignments.length
    ? Math.round(
        gradedAssignments.reduce((sum, item) => sum + item.score, 0) /
          gradedAssignments.length,
      )
    : 0;
  const focusHours = weeklyLoad.reduce((sum, item) => sum + item.hours, 0).toFixed(1);
  const unreadMessages = messageThreads.filter((item) => item.unread).length;
  const urgentAssignments = assignments.filter((item) =>
    ["Urgent", "Overdue"].includes(item.status),
  );
  const webDevAssignments = assignments.filter(
    (item) => item.course === "Web Development",
  ).length;
  const onTrackCourses = courseCatalog.filter((item) => item.completion >= 80).length;
  const bestCourse = courseCatalog.reduce((best, item) =>
    item.completion > best.completion ? item : best,
  );
  const averageAttendance = Math.round(
    courseCatalog.reduce((sum, item) => sum + item.attendance, 0) / courseCatalog.length,
  );

  const topPriority = assignments
    .filter((item) => item.priority === "Critical" || item.priority === "High" || item.daysLeft <= 3)
    .slice(0, 5);
  const nextMilestones = assignments.filter((item) => item.daysLeft >= 0).slice(0, 5);
  const latestAssignments = [...assignments].slice(0, 6);
  const currentView = viewDetails[activeView];

  const handleViewChange = (viewId) => {
    setActiveView(viewId);
    if (viewId !== "assignments") {
      setShowSubmissionForm(false);
    }
    setWorkspaceNotice(`Switched to ${viewDetails[viewId].label}.`);
  };

  const handleNewSubmissionClick = () => {
    setActiveView("assignments");
    setShowSubmissionForm(true);
    setWorkspaceNotice("Submission form opened. Add the next assignment to your board.");
  };

  const handleFormChange = (event) => {
    const { name, value } = event.target;
    setFormState((current) => ({
      ...current,
      [name]: name === "deliverables" ? Number(value) : value,
    }));
  };

  const handleSubmission = (event) => {
    event.preventDefault();

    if (!formState.title.trim()) {
      setWorkspaceNotice("Add an assignment title before saving the submission.");
      return;
    }

    const generatedId = `${buildCourseCode(formState.course)}-${String(
      200 + assignmentRecords.length + 1,
    ).padStart(3, "0")}`;

    const record = createAssignmentRecord({
      id: generatedId,
      title: formState.title.trim(),
      course: formState.course,
      dueDate: parseInputDate(formState.dueDate),
      progress: 0,
      priority: formState.priority,
      type: formState.type,
      owner: formState.owner.trim() || "Ayaan",
      deliverables: formState.deliverables,
      score: 0,
    });

    setAssignmentRecords((current) => sortAssignments([record, ...current]));
    setFormState(createDefaultSubmission());
    setShowSubmissionForm(false);
    setWorkspaceNotice(`"${record.title}" has been added to the assignment board.`);
  };

  const handleExport = () => {
    const upcoming = assignments.filter((item) => item.daysLeft >= 0).slice(0, 6);
    const exportLines = [
      "BCA (AI and Data Science) Weekly Assignment Plan",
      `Advisor: Vishwakarma Gyan Chandra`,
      `Exported: ${formatFullDate(new Date())}`,
      "",
      "Upcoming assignments:",
      ...upcoming.map(
        (item) =>
          `- ${item.title} | ${item.course} | Due ${formatFullDate(item.dueDate)} | ${item.status} | ${item.progress}% complete`,
      ),
      "",
      `Overall completion rate: ${completionRate}%`,
      `Average score: ${averageScore}%`,
      `Unread messages: ${unreadMessages}`,
      `Planned focus hours: ${focusHours}h`,
    ];

    if (typeof window !== "undefined") {
      const file = new Blob([exportLines.join("\n")], {
        type: "text/plain;charset=utf-8",
      });
      const url = window.URL.createObjectURL(file);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = "weekly-assignment-plan.txt";
      anchor.click();
      window.URL.revokeObjectURL(url);
    }

    setWorkspaceNotice(`Weekly plan exported on ${formatFullDate(new Date())}.`);
  };

  const renderOverview = () => (
    <>
      <section className="stats-grid" aria-label="Overview statistics">
        <StatCard
          label="Completion Rate"
          value={`${completionRate}%`}
          detail="Across all active assignments"
        />
        <StatCard
          label="Due This Week"
          value={String(dueThisWeek).padStart(2, "0")}
          detail="Upcoming deliverables in the next 7 days"
        />
        <StatCard
          label="Average Score"
          value={`${averageScore}%`}
          detail="Based on graded submissions only"
        />
        <StatCard
          label="Unread Messages"
          value={String(unreadMessages).padStart(2, "0")}
          detail="Advisor, faculty, and lab updates"
        />
      </section>

      <section className="content-grid">
        <div className="stack">
          <Panel
            title="Priority Assignments"
            subtitle={`${overdueCount} overdue item${overdueCount === 1 ? "" : "s"} need attention`}
          >
            <div className="assignment-list">
              {topPriority.map((assignment) => (
                <article className="assignment-card" key={assignment.id}>
                  <div className="assignment-top">
                    <div>
                      <p className="assignment-course">{assignment.course}</p>
                      <h3>{assignment.title}</h3>
                    </div>
                    <StatusBadge status={assignment.status} />
                  </div>

                  <div className="assignment-meta">
                    <span>{assignment.type}</span>
                    <span>{assignment.deliverables} deliverables</span>
                    <span>{assignment.owner}</span>
                  </div>

                  <div className="progress-row">
                    <div className="progress-track">
                      <span
                        className="progress-fill"
                        style={{ width: `${assignment.progress}%` }}
                      />
                    </div>
                    <strong>{assignment.progress}%</strong>
                  </div>

                  <div className="assignment-footer">
                    <div>
                      <span>Due</span>
                      <strong>{formatFullDate(assignment.dueDate)}</strong>
                    </div>
                    <div>
                      <span>Priority</span>
                      <strong>{assignment.priority}</strong>
                    </div>
                    <div>
                      <span>Score trend</span>
                      <strong>{assignment.score || "Pending"}{assignment.score ? "%" : ""}</strong>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </Panel>

          <Panel
            title="Submission Board"
            subtitle="A compact table for planning, tracking, and review"
          >
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Code</th>
                    <th>Assignment</th>
                    <th>Due date</th>
                    <th>Status</th>
                    <th>Progress</th>
                  </tr>
                </thead>
                <tbody>
                  {assignments.map((assignment) => (
                    <tr key={assignment.id}>
                      <td>{assignment.id}</td>
                      <td>
                        <strong>{assignment.title}</strong>
                        <span>{assignment.course}</span>
                      </td>
                      <td>{formatDate(assignment.dueDate)}</td>
                      <td>{assignment.status}</td>
                      <td>{assignment.progress}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Panel>

          <Panel title="Today's Agenda" subtitle="A focused plan for the current study cycle">
            <div className="agenda-list">
              {todayAgenda.map((item) => (
                <article className="agenda-item" key={item.title}>
                  <div className="agenda-time">{item.time}</div>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.detail}</p>
                  </div>
                </article>
              ))}
            </div>
          </Panel>
        </div>

        <div className="stack">
          <Panel title="Next Milestones" subtitle="What needs momentum right now">
            <div className="timeline">
              {nextMilestones.map((assignment) => (
                <div className="timeline-item" key={assignment.id}>
                  <div className="timeline-date">
                    <span>{formatDate(assignment.dueDate)}</span>
                  </div>
                  <div>
                    <h3>{assignment.title}</h3>
                    <p>{assignment.course}</p>
                  </div>
                </div>
              ))}
            </div>
          </Panel>

          <Panel title="Course Progress" subtitle="Semester completion by subject">
            <div className="course-progress">
              {courseProgress.map((item) => (
                <div className="course-row" key={item.course}>
                  <div className="course-head">
                    <span>{item.course}</span>
                    <strong>{item.completion}%</strong>
                  </div>
                  <div className="course-track">
                    <span
                      className="course-fill"
                      style={{
                        width: `${item.completion}%`,
                        background: item.accent,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </Panel>

          <Panel title="Study Rhythm" subtitle="Estimated focus hours this week">
            <div className="load-chart" aria-label="Weekly study load">
              {weeklyLoad.map((item) => (
                <div className="load-bar-group" key={item.day}>
                  <span className="load-bar" style={{ height: `${item.hours * 18}px` }} />
                  <strong>{item.day}</strong>
                  <small>{item.hours}h</small>
                </div>
              ))}
            </div>
          </Panel>

          <Panel title="Faculty Feedback" subtitle="Recent notes to action this week">
            <div className="feedback-list">
              {feedbackFeed.map((item) => (
                <article className="feedback-card" key={item.course}>
                  <div className="feedback-top">
                    <strong>{item.course}</strong>
                    <span>{item.tone}</span>
                  </div>
                  <p>{item.note}</p>
                  <small>{item.faculty}</small>
                </article>
              ))}
            </div>
          </Panel>

          <Panel title="Resource Vault" subtitle="Useful material to keep close this week">
            <div className="resource-grid">
              {resourceVault.map((item) => (
                <article className="resource-card" key={item.title}>
                  <strong>{item.title}</strong>
                  <p>{item.subtitle}</p>
                </article>
              ))}
            </div>
          </Panel>
        </div>
      </section>
    </>
  );

  const renderAssignments = () => (
    <>
      <section className="stats-grid" aria-label="Assignment statistics">
        <StatCard
          label="High Priority"
          value={String(topPriority.length).padStart(2, "0")}
          detail="Critical and high-impact work in queue"
        />
        <StatCard
          label="WebDev Tasks"
          value={String(webDevAssignments).padStart(2, "0")}
          detail="Assignments connected to the Web Development subject"
        />
        <StatCard
          label="Urgent Items"
          value={String(urgentAssignments.length).padStart(2, "0")}
          detail="Overdue or due within the next 2 days"
        />
        <StatCard
          label="Focus Hours"
          value={`${focusHours}h`}
          detail="Planned deep work across the full week"
        />
      </section>

      <section className="content-grid">
        <div className="stack">
          <Panel
            title="Submission Workspace"
            subtitle="Use the form to add a new assignment to the board"
          >
            <div className="summary-strip">
              <div className="summary-tile">
                <span>Total assignments</span>
                <strong>{assignments.length}</strong>
              </div>
              <div className="summary-tile">
                <span>Upcoming this week</span>
                <strong>{dueThisWeek}</strong>
              </div>
              <div className="summary-tile">
                <span>Current subject focus</span>
                <strong>Web Development</strong>
              </div>
            </div>

            {showSubmissionForm ? (
              <form className="submission-form" onSubmit={handleSubmission}>
                <div className="form-grid">
                  <label className="field">
                    <span>Assignment title</span>
                    <input
                      name="title"
                      onChange={handleFormChange}
                      placeholder="Enter the assignment title"
                      type="text"
                      value={formState.title}
                    />
                  </label>

                  <label className="field">
                    <span>Subject</span>
                    <select
                      name="course"
                      onChange={handleFormChange}
                      value={formState.course}
                    >
                      {courseCatalog.map((item) => (
                        <option key={item.course} value={item.course}>
                          {item.course}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="field">
                    <span>Due date</span>
                    <input
                      name="dueDate"
                      onChange={handleFormChange}
                      type="date"
                      value={formState.dueDate}
                    />
                  </label>

                  <label className="field">
                    <span>Priority</span>
                    <select
                      name="priority"
                      onChange={handleFormChange}
                      value={formState.priority}
                    >
                      <option value="Critical">Critical</option>
                      <option value="High">High</option>
                      <option value="Medium">Medium</option>
                      <option value="Low">Low</option>
                    </select>
                  </label>

                  <label className="field">
                    <span>Type</span>
                    <select name="type" onChange={handleFormChange} value={formState.type}>
                      <option value="Code submission">Code submission</option>
                      <option value="Team report">Team report</option>
                      <option value="Frontend prototype">Frontend prototype</option>
                      <option value="Notebook + slides">Notebook + slides</option>
                      <option value="Written submission">Written submission</option>
                    </select>
                  </label>

                  <label className="field">
                    <span>Deliverables</span>
                    <input
                      min="1"
                      name="deliverables"
                      onChange={handleFormChange}
                      type="number"
                      value={formState.deliverables}
                    />
                  </label>

                  <label className="field field-full">
                    <span>Owner</span>
                    <input
                      name="owner"
                      onChange={handleFormChange}
                      placeholder="Student or team name"
                      type="text"
                      value={formState.owner}
                    />
                  </label>
                </div>

                <div className="form-actions">
                  <button className="primary-btn form-btn" type="submit">
                    Add to Board
                  </button>
                  <button
                    className="secondary-btn form-btn"
                    onClick={() => {
                      setShowSubmissionForm(false);
                      setWorkspaceNotice("Submission form closed.");
                    }}
                    type="button"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            ) : (
              <div className="empty-state">
                <strong>Submission form is ready.</strong>
                <p>
                  Click <span className="inline-emphasis">New Submission</span> any time to
                  add another assignment to the dashboard.
                </p>
              </div>
            )}
          </Panel>

          <Panel title="Assignment Board" subtitle="The full list of tracked assignments">
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Code</th>
                    <th>Assignment</th>
                    <th>Due date</th>
                    <th>Priority</th>
                    <th>Status</th>
                    <th>Progress</th>
                  </tr>
                </thead>
                <tbody>
                  {assignments.map((assignment) => (
                    <tr key={assignment.id}>
                      <td>{assignment.id}</td>
                      <td>
                        <strong>{assignment.title}</strong>
                        <span>{assignment.course}</span>
                      </td>
                      <td>{formatDate(assignment.dueDate)}</td>
                      <td>{assignment.priority}</td>
                      <td>{assignment.status}</td>
                      <td>{assignment.progress}%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Panel>
        </div>

        <div className="stack">
          <Panel title="Deadline Queue" subtitle="Upcoming assignments in order">
            <div className="timeline">
              {nextMilestones.map((assignment) => (
                <div className="timeline-item" key={assignment.id}>
                  <div className="timeline-date">
                    <span>{formatDate(assignment.dueDate)}</span>
                  </div>
                  <div>
                    <h3>{assignment.title}</h3>
                    <p>{assignment.course}</p>
                  </div>
                </div>
              ))}
            </div>
          </Panel>

          <Panel title="Submission Checklist" subtitle="A clean review flow before handoff">
            <div className="checklist">
              {submissionChecklist.map((item) => (
                <div className="check-item" key={item}>
                  <span className="check-mark" />
                  <p>{item}</p>
                </div>
              ))}
            </div>
          </Panel>

          <Panel title="Priority Pipeline" subtitle="Assignments that need the next push">
            <div className="assignment-list">
              {(urgentAssignments.length ? urgentAssignments : topPriority).map((assignment) => (
                <article className="assignment-card compact-card" key={assignment.id}>
                  <div className="assignment-top">
                    <div>
                      <p className="assignment-course">{assignment.course}</p>
                      <h3>{assignment.title}</h3>
                    </div>
                    <StatusBadge status={assignment.status} />
                  </div>
                  <div className="assignment-meta">
                    <span>{formatFullDate(assignment.dueDate)}</span>
                    <span>{assignment.priority}</span>
                  </div>
                </article>
              ))}
            </div>
          </Panel>
        </div>
      </section>
    </>
  );

  const renderCourses = () => (
    <>
      <section className="stats-grid" aria-label="Course statistics">
        <StatCard
          label="Active Subjects"
          value={String(courseCatalog.length).padStart(2, "0")}
          detail="Current courses in the BCA semester view"
        />
        <StatCard
          label="Best Course"
          value={bestCourse.course}
          detail={`${bestCourse.completion}% completion right now`}
        />
        <StatCard
          label="Attendance Avg"
          value={`${averageAttendance}%`}
          detail="Attendance across all tracked subjects"
        />
        <StatCard
          label="On-Track Courses"
          value={String(onTrackCourses).padStart(2, "0")}
          detail="Subjects above 80% completion"
        />
      </section>

      <section className="course-card-grid">
        {courseCatalog.map((course) => (
          <article className="course-card" key={course.course}>
            <div className="course-card-top">
              <div>
                <p className="assignment-course">{course.course}</p>
                <h3>{course.focus}</h3>
              </div>
              <span className="course-credit">{course.credits} credits</span>
            </div>

            <div className="course-progress">
              <div className="course-row">
                <div className="course-head">
                  <span>Completion</span>
                  <strong>{course.completion}%</strong>
                </div>
                <div className="course-track">
                  <span
                    className="course-fill"
                    style={{
                      width: `${course.completion}%`,
                      background: course.accent,
                    }}
                  />
                </div>
              </div>
            </div>

            <div className="course-card-meta">
              <div>
                <span>Instructor</span>
                <strong>{course.instructor}</strong>
              </div>
              <div>
                <span>Attendance</span>
                <strong>{course.attendance}%</strong>
              </div>
              <div>
                <span>Next session</span>
                <strong>{course.nextSession}</strong>
              </div>
            </div>
          </article>
        ))}
      </section>

      <section className="content-grid">
        <div className="stack">
          <Panel title="Subject Progress" subtitle="Completion view across the semester">
            <div className="course-progress">
              {courseProgress.map((item) => (
                <div className="course-row" key={item.course}>
                  <div className="course-head">
                    <span>{item.course}</span>
                    <strong>{item.completion}%</strong>
                  </div>
                  <div className="course-track">
                    <span
                      className="course-fill"
                      style={{ width: `${item.completion}%`, background: item.accent }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </Panel>
        </div>

        <div className="stack">
          <Panel title="Faculty Map" subtitle="Who is leading each subject">
            <div className="faculty-list">
              {courseCatalog.map((course) => (
                <article className="faculty-card" key={course.course}>
                  <strong>{course.course}</strong>
                  <p>{course.instructor}</p>
                  <small>Next session: {course.nextSession}</small>
                </article>
              ))}
            </div>
          </Panel>
        </div>
      </section>
    </>
  );

  const renderAnalytics = () => (
    <>
      <section className="stats-grid" aria-label="Analytics statistics">
        <StatCard
          label="Urgent Assignments"
          value={String(urgentAssignments.length).padStart(2, "0")}
          detail="Tasks that need immediate attention"
        />
        <StatCard
          label="Average Score"
          value={`${averageScore}%`}
          detail="Current performance benchmark"
        />
        <StatCard
          label="WebDev Progress"
          value={`${courseCatalog.find((item) => item.course === "Web Development")?.completion || 0}%`}
          detail="Completion in the Web Development subject"
        />
        <StatCard
          label="Study Hours"
          value={`${focusHours}h`}
          detail="Planned deep work for the week"
        />
      </section>

      <section className="content-grid">
        <div className="stack">
          <Panel title="Workload Distribution" subtitle="Weekly time commitment by day">
            <div className="load-chart" aria-label="Weekly study load">
              {weeklyLoad.map((item) => (
                <div className="load-bar-group" key={item.day}>
                  <span className="load-bar" style={{ height: `${item.hours * 18}px` }} />
                  <strong>{item.day}</strong>
                  <small>{item.hours}h</small>
                </div>
              ))}
            </div>
          </Panel>

          <Panel title="Score Benchmarks" subtitle="Average subject performance">
            <div className="metric-list">
              {courseScoreRows.map((item) => (
                <div className="metric-item" key={item.course}>
                  <div className="course-head">
                    <span>{item.course}</span>
                    <strong>{item.average ? `${item.average}%` : "Pending"}</strong>
                  </div>
                  <div className="course-track">
                    <span
                      className="course-fill"
                      style={{
                        width: `${item.average || 12}%`,
                        background: item.accent,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </Panel>
        </div>

        <div className="stack">
          <Panel title="Deadline Pressure Map" subtitle="Tasks ordered by time remaining">
            <div className="deadline-map">
              {nextMilestones.map((assignment) => (
                <article className="deadline-row" key={assignment.id}>
                  <div>
                    <strong>{assignment.title}</strong>
                    <p>{assignment.course}</p>
                  </div>
                  <div className="deadline-side">
                    <span>{assignment.daysLeft} day{assignment.daysLeft === 1 ? "" : "s"} left</span>
                    <StatusBadge status={assignment.status} />
                  </div>
                </article>
              ))}
            </div>
          </Panel>

          <Panel title="Advisor Summary" subtitle="A concise academic health snapshot">
            <div className="resource-grid">
              <article className="resource-card">
                <strong>Advisor</strong>
                <p>Vishwakarma Gyan Chandra is linked to the workspace and review updates.</p>
              </article>
              <article className="resource-card">
                <strong>Program</strong>
                <p>BCA (AI and Data Science) is reflected across the full dashboard profile.</p>
              </article>
              <article className="resource-card">
                <strong>Recommended Focus</strong>
                <p>Push Web Development and Operating Systems first to reduce deadline pressure.</p>
              </article>
            </div>
          </Panel>
        </div>
      </section>
    </>
  );

  const renderMessages = () => (
    <>
      <section className="stats-grid" aria-label="Messages statistics">
        <StatCard
          label="Unread Threads"
          value={String(unreadMessages).padStart(2, "0")}
          detail="Messages waiting for your attention"
        />
        <StatCard
          label="Faculty Notes"
          value={String(feedbackFeed.length).padStart(2, "0")}
          detail="Recent feedback items across subjects"
        />
        <StatCard
          label="Announcements"
          value={String(announcementFeed.length).padStart(2, "0")}
          detail="Current class and advisor notices"
        />
        <StatCard
          label="Advisor"
          value="Active"
          detail="Vishwakarma Gyan Chandra is connected"
        />
      </section>

      <section className="content-grid">
        <div className="stack">
          <Panel title="Message Center" subtitle="Recent communication from faculty and teams">
            <div className="message-list">
              {messageThreads.map((item) => (
                <article
                  className={`message-card ${item.unread ? "is-unread" : ""}`}
                  key={`${item.sender}-${item.subject}`}
                >
                  <div className="message-top">
                    <div>
                      <strong>{item.sender}</strong>
                      <p>{item.subject}</p>
                    </div>
                    <span className="message-badge">{item.tag}</span>
                  </div>
                  <p>{item.preview}</p>
                  <small>{item.time}</small>
                </article>
              ))}
            </div>
          </Panel>

          <Panel title="Announcements" subtitle="Important academic updates this week">
            <div className="announcement-list">
              {announcementFeed.map((item) => (
                <article className="announcement-card" key={item.title}>
                  <strong>{item.title}</strong>
                  <p>{item.detail}</p>
                </article>
              ))}
            </div>
          </Panel>
        </div>

        <div className="stack">
          <Panel title="Faculty Feedback" subtitle="Latest review notes from instructors">
            <div className="feedback-list">
              {feedbackFeed.map((item) => (
                <article className="feedback-card" key={item.course}>
                  <div className="feedback-top">
                    <strong>{item.course}</strong>
                    <span>{item.tone}</span>
                  </div>
                  <p>{item.note}</p>
                  <small>{item.faculty}</small>
                </article>
              ))}
            </div>
          </Panel>

          <Panel title="Support Contacts" subtitle="Useful academic contacts at a glance">
            <div className="faculty-list">
              <article className="faculty-card">
                <strong>Advisor</strong>
                <p>Vishwakarma Gyan Chandra</p>
                <small>Weekly academic review and guidance</small>
              </article>
              <article className="faculty-card">
                <strong>Web Development Lab</strong>
                <p>Ms. Raina Das</p>
                <small>UI feedback, deployment checks, and code review</small>
              </article>
              <article className="faculty-card">
                <strong>Machine Learning Lab</strong>
                <p>Dr. Iyer</p>
                <small>Notebook structure, evaluation metrics, and experiments</small>
              </article>
            </div>
          </Panel>
        </div>
      </section>
    </>
  );

  const renderActiveView = () => {
    switch (activeView) {
      case "assignments":
        return renderAssignments();
      case "courses":
        return renderCourses();
      case "analytics":
        return renderAnalytics();
      case "messages":
        return renderMessages();
      case "overview":
      default:
        return renderOverview();
    }
  };

  return (
    <div className="shell">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-mark">BCA</span>
          <div>
            <p className="eyebrow">Student workspace</p>
            <h1>Scholar Desk</h1>
          </div>
        </div>

        <nav className="sidebar-nav" aria-label="Primary navigation">
          {navItems.map((item, index) => (
            <button
              aria-pressed={activeView === item.id}
              className={`nav-pill ${activeView === item.id ? "is-active" : ""}`}
              key={item.id}
              onClick={() => handleViewChange(item.id)}
              type="button"
            >
              <span>{String(index + 1).padStart(2, "0")}</span>
              {item.label}
            </button>
          ))}
        </nav>

        <div className="advisor-card">
          <p className="eyebrow">Semester pulse</p>
          <h2>Spring Submission Cycle</h2>
          <p>
            Keep every assignment, review note, Web Development task, and due date
            visible in one professional workspace.
          </p>
          <div className="advisor-meta">
            <div>
              <span>Advisor</span>
              <strong>Vishwakarma Gyan Chandra</strong>
            </div>
            <div>
              <span>Program</span>
              <strong>BCA (AI and Data Science)</strong>
            </div>
          </div>
        </div>
      </aside>

      <main className="dashboard">
        <section className="hero-card">
          <div>
            <p className="eyebrow hero-eyebrow">{currentView.eyebrow}</p>
            <h2>{currentView.title}</h2>
            <p className="hero-copy">{currentView.copy}</p>
          </div>

          <div className="hero-actions">
            <button className="primary-btn" onClick={handleNewSubmissionClick} type="button">
              New Submission
            </button>
            <button className="secondary-btn" onClick={handleExport} type="button">
              Export Weekly Plan
            </button>
          </div>
        </section>

        <section className="notice-card">
          <div>
            <p className="notice-label">Workspace status</p>
            <strong>{currentView.label}</strong>
            <p>{workspaceNotice}</p>
          </div>
          <div className="notice-metrics">
            <div className="notice-chip">
              <span>Focus</span>
              <strong>{focusHours}h planned</strong>
            </div>
            <div className="notice-chip">
              <span>WebDev</span>
              <strong>{webDevAssignments} assignments</strong>
            </div>
            <div className="notice-chip">
              <span>Messages</span>
              <strong>{unreadMessages} unread</strong>
            </div>
          </div>
        </section>

        {renderActiveView()}
      </main>
    </div>
  );
};

const StatCard = ({ label, value, detail }) => (
  <article className="stat-card">
    <span>{label}</span>
    <strong>{value}</strong>
    <p>{detail}</p>
  </article>
);

const Panel = ({ title, subtitle, children }) => (
  <section className="panel">
    <div className="panel-heading">
      <div>
        <h2>{title}</h2>
        <p>{subtitle}</p>
      </div>
    </div>
    {children}
  </section>
);

const StatusBadge = ({ status }) => (
  <span
    className={`status-badge status-${status.toLowerCase().replace(/\s+/g, "-")}`}
  >
    {status}
  </span>
);

export default App;
