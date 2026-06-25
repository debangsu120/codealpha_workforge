# WorkForge — Test Plan

**Login**: `alex@workforge.com` / `Test123!`
**API Base**: `http://localhost:4000/api/v1`
**Frontend**: `http://localhost:5173`

---

## 1. AUTH

| # | Test | Steps | Expected Result | ✅/❌|
|---|------|-------|-----------------|-------|
| 1.1 | Login | Go to `/login`, enter credentials, click Sign In | Redirects to `/app/dashboard`, sidebar shows workspace name | ✅|
| 1.2 | Token refresh | Wait 15 min, click any button | No 401 error, app continues working | ❌|
| 1.3 | Logout | Click user icon → Logout (if exists) | Redirects to `/login` | ❌|
| 1.4 | Protected route | Go to `/app/dashboard` while logged out | Redirects to `/login` | ❌|

---

## 2. SIDEBAR NAVIGATION

| # | Test | Steps | Expected Result | ✅/❌ |
|---|------|-------|-----------------|--------|
| 2.1 | Nav links | Click each sidebar item | Page changes, active state highlights correctly | ✅ |
| 2.2 | Workspace switcher | Change workspace in sidebar dropdown | Dashboard/projects/tasks update to new workspace | how to create new workspace? |
| 2.3 | Notification badge | Check badge count on Bell icon | Shows unread count > 0 or hides when 0 |❌  | 

---

## 3. TOP BAR

| # | Test | Steps | Expected Result | ✅/❌ |
|---|------|-------|-----------------|--------|
| 3.1 | Search palette | Press `Cmd+K` or `Ctrl+K` | Overlay opens with search input | |
| 3.2 | Search results | Type a project/task name in search | Results appear; click navigates to that page | |
| 3.3 | "New" button dropdown | Click "New" button in top bar | Dropdown shows: New Project, New Task, Invite Member | |
| 3.4 | "New Project" from dropdown | Click "New Project" in dropdown | Navigates to `/app/projects` | |
| 3.5 | "New Task" from dropdown | Click "New Task" in dropdown | Navigates to `/app/boards` | |
| 3.6 | "Invite Member" from dropdown | Click "Invite Member" in dropdown | Navigates to `/app/team` |it works but not actually invites member |

---

## 4. DASHBOARD (`/app/dashboard`)

| # | Test | Steps | Expected Result | ✅/❌ |
|---|------|-------|-----------------|--------|
| 4.1 | Metric cards | View the 4 stat cards at top | Shows: Active Projects count, Tasks Assigned count, Completed count with %, Team Members count | |
| 4.2 | Task Completion chart | View line chart | Shows 7-day trend with 2 lines | |
| 4.3 | Tasks by Status chart | View donut chart | Shows task distribution by status with legend | |
| 4.4 | Workload Overview | View bar chart | Shows tasks per teammate | |
| 4.5 | My Tasks list | View "My Tasks" card | Shows recent tasks with checkbox, priority pill, status pill, due date | |
| 4.6 | "View all" on My Tasks | Click "View all" on My Tasks | Navigates to `/app/tasks` | |
| 4.7 | Upcoming Deadlines | View deadlines card | Shows tasks sorted by due date with "Overdue" / "Xd" labels | |
| 4.8 | Recent Projects | View projects card | Shows projects with progress bars | |
| 4.9 | "View all" on Projects | Click "View all" on Recent Projects | Navigates to `/app/projects` | |
| 4.10 | Notifications card | View notifications card | Shows recent notifications with timestamps | |
| 4.11 | "View all" on Notifications | Click "View all" on Notifications | Navigates to `/app/notifications` | |

---

## 5. WORKSPACES (`/app/workspaces`)

| # | Test | Steps | Expected Result | ✅/❌ |
|---|------|-------|-----------------|--------|
| 5.1 | Workspace details | View page | Shows workspace name, description, member/project/task counts | |
| 5.2 | Overview tab | Default tab | Shows stat cards (Total Projects, Active Members, Avg velocity) + Projects grid | |
| 5.3 | New Project from Overview | Click "New Project" button in Overview | Modal opens → fill name → click Create → project appears in grid | |
| 5.4 | Projects tab | Click "Projects" tab | Shows all projects in a grid | |
| 5.5 | Members tab | Click "Members" tab | Shows member list with avatars, names, emails, roles | |
| 5.6 | Invite from Members tab | Click "Invite" in Members tab | Modal opens → enter email → click Invite | |
| 5.7 | Activity tab | Click "Activity" tab | Shows "Activity feed coming soon" placeholder | |
| 5.8 | Settings tab | Click "Settings" tab | Shows "Open Settings" button → click → navigates to `/app/settings` | |
| 5.9 | Invite member button | Click "Invite member" in header | Modal opens → enter email → Invite | |

---

## 6. PROJECTS (`/app/projects`)

| # | Test | Steps | Expected Result | ✅/❌ |
|---|------|-------|-----------------|--------|
| 6.1 | Project list | View page | Shows all projects as cards with name, description, progress bar, task count, date | |
| 6.2 | Search projects | Type in search bar | Filters project cards by name | |
| 6.3 | New Project | Click "New Project" button | Modal opens → fill name + description → Create → new project card appears | |
| 6.4 | Click project card | Click any project card | Navigates to `/app/boards` | |

---

## 7. BOARDS (`/app/boards`)

| # | Test | Steps | Expected Result | ✅/❌ |
|---|------|-------|-----------------|--------|
| 7.1 | Board view | View page | Shows 5 columns: Backlog, To Do, In Progress, Review, Done with existing tasks | |
| 7.2 | Task count per column | Look at column header badge | Shows correct count of tasks in each column | |
| 7.3 | Search tasks | Type in search bar | Filters tasks across all columns by title | |
| 7.4 | Create Task (top button) | Click "Create Task" button | Modal opens → fill title + priority → Create → task appears in first column | |
| 7.5 | Create Task (column + button) | Click "+" icon next to column header | Modal opens → Create → task appears in that column | |
| 7.6 | Add Task (bottom button) | Click "Add Task" at column bottom | Modal opens → Create → task appears in that column | |
| 7.7 | Click task card | Click a task card | Navigates to `/app/tasks?taskId=<id>` | |
| 7.8 | View switcher | Click "List" or "Timeline" buttons | Visual toggle (no actual view change) | |

---

## 8. TASKS (`/app/tasks`)

| # | Test | Steps | Expected Result | ✅/❌ |
|---|------|-------|-----------------|--------|
| 8.1 | Task detail | Navigate to `/app/tasks` | Shows task detail view with title, status, priority, due date | |
| 8.2 | Task switcher | If multiple tasks exist, use dropdown | Switches between tasks | |
| 8.3 | Back to Board | Click "Back to Board" | Navigates to `/app/boards` | |
| 8.4 | Description | View Description section | Shows task description or "No description provided." | |
| 8.5 | Comments list | View Comments section | Shows existing comments with author avatar, name, timestamp, content | |
| 8.6 | Add comment | Type in comment input → press Enter | Comment appears immediately with your name/initials | |
| 8.7 | Add comment (button) | Type → click Send button | Same as 8.6 | |
| 8.8 | Properties panel | View right panel | Shows Assignee, Priority, Status, Due date | |
| 8.9 | Activity panel | View Activity section | Shows "Task created" and "Last updated" timestamps | |

---

## 9. ANALYTICS (`/app/analytics`)

| # | Test | Steps | Expected Result | ✅/❌ |
|---|------|-------|----------------|--------|
| 9.1 | Stat cards | View top row | Shows Total Tasks, Completed, In Progress, Overdue with numbers | |
| 9.2 | Velocity chart | View Area chart | Shows completed vs planned tasks over last 12 weeks | |
| 9.3 | Task Distribution | View Pie chart | Shows task percentage per project with legend | |
| 9.4 | Team Productivity | View Bar chart | Shows tasks completed per day | |
| 9.5 | Project Progress | View progress bars | Shows each project with progress percentage and colored bar | |
| 9.6 | Activity Heatmap | View heatmap grid | Shows 7 days × 24 hours with intensity colors | |

---

## 10. TEAM (`/app/team`)

| # | Test | Steps | Expected Result | ✅/❌ |
|---|------|-------|----------------|--------|
| 10.1 | Member list | View page | Shows table with Member (avatar + name + email), Role, Status columns | |
| 10.2 | Search members | Type in search bar | Filters table by name or email | |
| 10.3 | Role filter | Click "Role" button → select role | Table filters to that role | |
| 10.4 | Change role inline | Click a member's role badge | Select dropdown appears → choose new role → role updates | |
| 10.5 | Context menu | Click "..." on a member row | Shows "Change role" and "Remove member" options | |
| 10.6 | Remove member | Click "Remove member" from menu | Member is removed from table | |
| 10.7 | Invite Member | Click "Invite Member" button | Modal opens → enter email → Invite | |

---

## 11. NOTIFICATIONS (`/app/notifications`)

| # | Test | Steps | Expected Result | ✅/❌ |
|---|------|-------|----------------|--------|
| 11.1 | Notifications list | View page | Shows list of notifications with title, message, timestamp | |
| 11.2 | Unread indicator | Check for visual styling | Unread notifications have different styling | |

---

## 12. SETTINGS (`/app/settings`)

| # | Test | Steps | Expected Result | ✅/❌ |
|---|------|-------|----------------|--------|
| 12.1 | Settings page | View page | Shows settings content (whatever exists) | |

---

## 13. RIGHT PANEL

| # | Test | Steps | Expected Result | ✅/❌ |
|---|------|-------|----------------|--------|
| 13.1 | Online members | View right panel | Shows online member avatars with count | |
| 13.2 | Activity feed | Scroll activity section | Shows "Activity feed coming soon" placeholder | |
| 13.3 | Status picker | Click "Set your status" | Shows dropdown: Online, Away, Busy, Offline → click one → status updates | |
| 13.4 | "View all" activity | Click "View all" in Activity header | No action (placeholder) | |

---

## 14. REAL-TIME (WebSocket)

| # | Test | Steps | Expected Result | ✅/❌ |
|---|------|-------|----------------|--------|
| 14.1 | Connection | Open browser DevTools → Network → WS | Shows WebSocket connection to `localhost:4000` | |
| 14.2 | Reconnection | Stop server → restart → wait 5s | Socket reconnects automatically | |

---

## 15. API ENDPOINTS (for direct testing via curl/Postman)

### Auth
| Method | Path | Auth | Body |
|--------|------|------|------|
| POST | `/api/v1/auth/login` | No | `{ email, password }` |
| POST | `/api/v1/auth/register` | No | `{ email, password, name }` |
| POST | `/api/v1/auth/refresh` | No | `{ refreshToken }` |
| GET | `/api/v1/auth/me` | Yes | — |

### Workspaces
| Method | Path | Auth | Body/Notes |
|--------|------|------|-----------|
| GET | `/api/v1/workspaces` | Yes | Returns user's workspaces (membership array) |
| GET | `/api/v1/workspaces/:id` | Yes | Returns workspace with projects + memberCount |
| POST | `/api/v1/workspaces` | Yes | `{ name }` |
| PATCH | `/api/v1/workspaces/:id` | Yes | `{ name? }` |
| DELETE | `/api/v1/workspaces/:id` | Yes | — |
| GET | `/api/v1/workspaces/:id/members` | Yes | Returns members with user data |
| POST | `/api/v1/workspaces/:id/invite` | Yes | `{ email, role? }` |
| PATCH | `/api/v1/workspaces/members/:memberId` | Yes | `{ role }` |
| DELETE | `/api/v1/workspaces/members/:memberId` | Yes | — |
| POST | `/api/v1/workspaces/:id/presence` | Yes | Returns `{ userId, workspaceId, status }` |

### Projects
| Method | Path | Auth | Body/Notes |
|--------|------|------|-----------|
| GET | `/api/v1/projects?workspaceId=` | Yes | Filter by workspaceId |
| GET | `/api/v1/projects/:id` | Yes | — |
| POST | `/api/v1/projects` | Yes | `{ workspaceId, name, description? }` |
| PATCH | `/api/v1/projects/:id` | Yes | `{ name?, description?, status?, startDate?, endDate? }` |
| DELETE | `/api/v1/projects/:id` | Yes | — |

### Boards
| Method | Path | Auth | Body/Notes |
|--------|------|------|-----------|
| GET | `/api/v1/boards/by-project/:projectId` | Yes | Returns boards with columns + tasks |
| GET | `/api/v1/boards/:id` | Yes | Returns single board with columns + tasks |
| POST | `/api/v1/boards` | Yes | `{ projectId, name }` |
| PATCH | `/api/v1/boards/:id` | Yes | `{ name? }` |
| DELETE | `/api/v1/boards/:id` | Yes | — |
| POST | `/api/v1/boards/:id/columns` | Yes | `{ title }` |
| PATCH | `/api/v1/boards/columns/:id` | Yes | `{ title?, position? }` |
| DELETE | `/api/v1/boards/columns/:id` | Yes | — |

### Tasks
| Method | Path | Auth | Body/Notes |
|--------|------|------|-----------|
| GET | `/api/v1/tasks?projectId=&workspaceId=&status=&priority=&assigneeId=` | Yes | All params optional |
| GET | `/api/v1/tasks/:id` | Yes | Returns task with comments + assignee + creator |
| POST | `/api/v1/tasks` | Yes | `{ projectId, columnId, title, description?, priority?, dueDate?, assigneeId? }` (boardId auto-derived) |
| PATCH | `/api/v1/tasks/:id` | Yes | `{ title?, description?, priority?, status?, assigneeId?, dueDate?, columnId? }` |
| DELETE | `/api/v1/tasks/:id` | Yes | — |
| PATCH | `/api/v1/tasks/:id/move` | Yes | `{ columnId }` |
| PATCH | `/api/v1/tasks/:id/assign` | Yes | `{ assigneeId }` |
| POST | `/api/v1/tasks/reorder` | Yes | `{ columnId, taskIds[] }` |

### Comments
| Method | Path | Auth | Body/Notes |
|--------|------|------|-----------|
| GET | `/api/v1/comments/task/:taskId` | Yes | Returns comments with user data |
| POST | `/api/v1/comments` | Yes | `{ taskId, content }` (also accepts `body`) |
| PATCH | `/api/v1/comments/:id` | Yes | `{ content }` |
| DELETE | `/api/v1/comments/:id` | Yes | — |

### Notifications
| Method | Path | Auth | Body/Notes |
|--------|------|------|-----------|
| GET | `/api/v1/notifications` | Yes | Returns notifications for current user |
| GET | `/api/v1/notifications?filter=mention` | Yes | Filter by type |
| PATCH | `/api/v1/notifications/:id/read` | Yes | Mark as read |

### Analytics
| Method | Path | Auth | Body/Notes |
|--------|------|------|-----------|
| GET | `/api/v1/analytics/workspace/:id` | Yes | Returns `{ tasksAssigned, completed, inProgress, overdue, memberCount }` |
| GET | `/api/v1/analytics/project/:id` | Yes | Returns project-level analytics |
| GET | `/api/v1/analytics/workspace/:id/velocity?weeks=` | Yes | Returns `[{ week, completed, planned }]` |
| GET | `/api/v1/analytics/workspace/:id/distribution` | Yes | Returns `[{ department, value%, color }]` |
| GET | `/api/v1/analytics/workspace/:id/productivity?days=` | Yes | Returns `[{ d: date, v: count }]` |
| GET | `/api/v1/analytics/workspace/:id/progress` | Yes | Returns `[{ project, progress%, color }]` |
| GET | `/api/v1/analytics/workspace/:id/heatmap?days=` | Yes | Returns `[{ day, hour, intensity }]` |

### Search
| Method | Path | Auth | Body/Notes |
|--------|------|------|-----------|
| GET | `/api/v1/search?q=` | Yes | Returns `{ projects[], tasks[], users[] }` |

---

## Instructions

1. Go through each test from top to bottom
2. Put ✅ in the last column if it works, ❌ if broken
3. For ❌ tests, note the exact error (browser console errors, API response, UI state)
4. After completing all tests, paste the table here so I can fix any remaining issues
