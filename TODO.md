# Hire Helper - Implementation Plan

## Task Summary

1. Pre-add 75 inbuilt tasks with name, category, and image
2. Role-based data filtering (User/Helper)
3. Show available helpers when user selects a task

## Information Gathered

- Current codebase uses React + Firebase (auth configured)
- Data is currently hardcoded in src/dashboard/data/tasks.js
- User role is not implemented in Register.jsx
- No Firestore database integration yet
- TaskModal shows single helper, need multiple helpers per task

## Plan

### Phase 1: Database Setup & Task Data (75 Tasks)

1. **Update firebase.js** - Add Firestore export
2. **Create seedTasks.js** - 75 inbuilt tasks with categories and images
3. **Create firebaseFirestore.js** - Firestore helper functions

### Phase 2: Authentication with Role

4. **Update Register.jsx** - Add role selection (User/Helper)
5. **Update Login.jsx** - Store role in localStorage
6. **Update DashboardLayout.jsx** - Pass user role to context
7. **Update TopNav.jsx** - Display user role

### Phase 3: Role-Based Data Filtering

8. **Update Feed.jsx** - Filter out user's own tasks, load from Firestore
9. **Update MyTasks.jsx** - Show only user's posted tasks, load from Firestore
10. **Update Requests.jsx** - Show only requests to user's tasks
11. **Update MyRequests.jsx** - Show only user's sent requests

### Phase 4: Helper Display Enhancement

12. **Update TaskModal.jsx** - Show multiple available helpers with availability status
13. **Update tasks.js** - Add helper array structure to each task

### Phase 5: Integration

14. **Update AddTask.jsx** - Save tasks to Firestore
15. **Update TaskCard.jsx** - Add helper availability indicator
16. **Test and verify** - Ensure role-based filtering works

## Files to be Edited

1. src/firebase/firebase.js - Add Firestore
2. src/firebase/firestore.js - New file for Firestore functions
3. src/dashboard/data/tasks.js - Expand to 75 tasks
4. src/pages/Auth/Register.jsx - Add role selection
5. src/pages/Auth/Login.jsx - Store role in localStorage
6. src/dashboard/layout/DashboardLayout.jsx - Pass user context
7. src/dashboard/components/TopNav.jsx - Display role
8. src/dashboard/pages/Feed.jsx - Role-based filtering
9. src/dashboard/pages/MyTasks.jsx - Show user's tasks
10. src/dashboard/pages/Requests.jsx - Filter by user
11. src/dashboard/pages/MyRequests.jsx - Filter by user
12. src/dashboard/components/TaskModal.jsx - Multiple helpers display
13. src/dashboard/pages/AddTask.jsx - Save to Firestore
14. src/dashboard/components/TaskCard.jsx - Helper availability

## Follow-up Steps

1. Install Firebase Firestore package
2. Run npm install to ensure dependencies
3. Test the application locally
4. Verify all 75 tasks display correctly
5. Test role-based filtering works properly
