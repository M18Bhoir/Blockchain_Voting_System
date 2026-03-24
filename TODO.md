# Task: Add good landing page and back/next navigation

## Plan Steps:

- [x] Gather info from files (App.jsx, LandingPage.jsx, NavBar.jsx, SignInPage.jsx, SignUpPage.jsx, UserDashboard.jsx, AdminDashboard.jsx)
- [x] Confirm plan with user
- [ ] 1. Update App.jsx: Add goBackToLanding handler, pass onGoBack/onGoNext to pages
- [x] Infrastructure & Cleanup
    - [x] Refactor `getContract.js` for flexibility
    - [x] Clean up `config.js` and sync with `getContract.js`
- [x] Authentication & Setup Fixes
    - [x] Fix bug in `SignUpPage.jsx` (async calling)
    - [x] Standardize role detection in `SignInPage.jsx`
- [ ] 2. Enhance LandingPage.jsx: Add stats/testimonials sections
- [ ] 3. Update NavBar.jsx: Minor UX improvements
- [ ] 4. Add NavBar to SignInPage.jsx and SignUpPage.jsx
- [ ] 5. Update UserDashboard.jsx: Add NavBar, wire onLogout
- [ ] 6. Update AdminDashboard.jsx: Add NavBar, fix logout to use prop
- [ ] 7. Test navigation flow
- [ ] 8. Run dev server for demo
