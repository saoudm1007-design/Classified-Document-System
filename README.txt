CDMS - Classified Documents Management System
===============================================

A web-based document management system with classification-based access control,
file upload/download, and a multi-role permission hierarchy. Built with vanilla
HTML, CSS, and JavaScript — no frameworks or build tools required.


FEATURES
--------

1. Four-Role Permission System
   - User (Normal User)     -> Access to Unclassified documents only
   - Associate              -> Access to Unclassified + Classified
   - Admin                  -> Access to Unclassified + Classified + Secret
   - Super Admin            -> Access to all levels including Top Secret

2. Classification Levels
   - Unclassified, Classified, Secret, Top Secret
   - Documents above a user's clearance level are completely hidden
   - Users can only create/edit/delete documents at or below their level

3. File Upload & Download
   - Attach files to documents (stored as base64 in localStorage)
   - Image files show inline preview in the view modal
   - PDF files can be opened in a new tab
   - All file types support download

4. Dashboard
   - Summary statistics (total documents and counts per classification)
   - User info card showing current role and clearance level
   - Access overview showing which classification levels you can access
   - Recent documents list

5. Documents Tab
   - Full document table with search and classification filter
   - Add, view, edit, and delete documents
   - Classification badge indicators

6. Settings Tab
   - Theme switcher (Light / Dark mode)
   - Language switcher (English / Arabic with full RTL support)
   - Account information and logout

7. Dark / Light Theme
   - Full theme support across all pages including login
   - Smooth transitions between themes

8. Bilingual Support
   - English (LTR) and Arabic (RTL)
   - All UI text is translatable via the built-in i18n system


DEMO ACCOUNTS
-------------

| Username    | Password   | Role         | Max Classification |
|-------------|------------|--------------|--------------------|
| user        | user123    | Normal User  | Unclassified       |
| associate   | assoc123   | Associate    | Classified         |
| admin       | admin123   | Admin        | Secret             |
| superadmin  | super123   | Super Admin  | Top Secret         |


HOW TO RUN
----------

This is a static web application. No installation or build step is needed.

Option 1: Local HTTP Server (Recommended)
   1. Open a terminal in the project directory
   2. Run: python3 -m http.server 8080
      (or: python -m http.server 8080)
   3. Open http://localhost:8080 in your browser

Option 2: Open Directly
   - Open index.html directly in your browser
   - All features work without a server since there is no backend

Option 3: VS Code Live Server
   1. Install the "Live Server" extension in VS Code
   2. Right-click index.html and select "Open with Live Server"


PROJECT STRUCTURE
-----------------

file-system/
  index.html    - Page structure, login form, sidebar, modals, all three tabs
  styles.css    - Complete styling with CSS variables for light/dark theming
  app.js        - Application logic: auth, CRUD, file handling, i18n, routing


HOW IT WORKS
------------

Authentication:
  - Users are hardcoded in the USERS object in app.js
  - Login validates username/password and stores the session in localStorage
  - On page reload, the session is restored automatically

Permission System:
  - Each role maps to a numeric level (user=0, associate=1, admin=2, superadmin=3)
  - Each classification maps to a numeric level (unclassified=0 through top-secret=3)
  - A user can only see and manage documents where the document's classification
    level is less than or equal to the user's role level
  - The "Add Document" classification dropdown only shows levels the user can access

Data Storage:
  - All documents and uploaded files are stored in the browser's localStorage
  - Uploaded files are read as base64 data URLs via FileReader.readAsDataURL()
  - Note: localStorage has a ~5MB limit, so this is suitable for demo purposes

Theming:
  - CSS custom properties (variables) define all colors for both themes
  - Switching themes changes the data-theme attribute on the root element
  - The login page background uses pseudo-elements with opacity transitions
    to smoothly fade between light and dark gradients

Internationalization (i18n):
  - Elements with data-i18n attributes get their text replaced based on language
  - Elements with data-i18n-placeholder get their placeholder text replaced
  - Arabic mode switches the document direction to RTL


BROWSER SUPPORT
---------------

Works in all modern browsers (Chrome, Firefox, Edge, Safari).
Requires JavaScript enabled.


LICENSE
-------

This project is provided as-is for educational and demonstration purposes.
