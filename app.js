// ========== Authentication ==========
const USERS = {
    user: { password: 'user123', role: 'user', displayName: 'User' },
    associate: { password: 'assoc123', role: 'associate', displayName: 'Associate' },
    admin: { password: 'admin123', role: 'admin', displayName: 'Admin' },
    superadmin: { password: 'super123', role: 'superadmin', displayName: 'Super Admin' }
};

// ========== Classification & Role Levels ==========
const CLASSIFICATION_LEVELS = {
    'unclassified': 0,
    'classified': 1,
    'secret': 2,
    'top-secret': 3
};

const ROLE_LEVELS = {
    'user': 0,
    'associate': 1,
    'admin': 2,
    'superadmin': 3
};

const ALL_CLASSIFICATIONS = ['unclassified', 'classified', 'secret', 'top-secret'];

function getUserMaxLevel() {
    if (!currentUser) return -1;
    return ROLE_LEVELS[currentUser.role] ?? -1;
}

function canAccessClassification(classification) {
    return getUserMaxLevel() >= (CLASSIFICATION_LEVELS[classification] ?? 999);
}

function getAccessibleClassifications() {
    const maxLevel = getUserMaxLevel();
    return ALL_CLASSIFICATIONS.filter(c => CLASSIFICATION_LEVELS[c] <= maxLevel);
}

// ========== Internationalization ==========
const i18n = {
    en: {
        appTitle: 'Classified Documents Management',
        cdms: 'CDMS',
        totalDocs: 'Total Documents',
        unclassified: 'Unclassified',
        classified: 'Classified',
        secret: 'Secret',
        topSecret: 'Top Secret',
        addDocument: 'Add Document',
        searchPlaceholder: 'Search documents...',
        allClassifications: 'All Classifications',
        docName: 'Document Name',
        classification: 'Classification',
        author: 'Author',
        dateAdded: 'Date Added',
        description: 'Description',
        actions: 'Actions',
        noDocuments: 'No documents found. Click "Add Document" to get started.',
        noDocumentsUser: 'No documents found.',
        addNewDocument: 'Add New Document',
        editDocument: 'Edit Document',
        attachFile: 'Attach File',
        dragDrop: 'Drag & drop or click to upload',
        cancel: 'Cancel',
        save: 'Save',
        close: 'Close',
        delete: 'Delete',
        confirmDelete: 'Confirm Delete',
        deleteConfirmMsg: 'Are you sure you want to delete this document? This action cannot be undone.',
        documentDetails: 'Document Details',
        docAdded: 'Document added successfully',
        docUpdated: 'Document updated successfully',
        docDeleted: 'Document deleted successfully',
        fileName: 'File Name',
        noDescription: 'No description provided',
        noFile: 'No file attached',
        requiredFields: 'Please fill in all required fields',
        // Login
        username: 'Username',
        password: 'Password',
        usernamePlaceholder: 'Enter your username',
        passwordPlaceholder: 'Enter your password',
        signIn: 'Sign In',
        logout: 'Logout',
        loginSubtitle: 'Sign in to access the system',
        loginError: 'Invalid username or password',
        loginHint: 'Demo: user/user123, associate/assoc123, admin/admin123, superadmin/super123',
        // Sidebar
        dashboard: 'Dashboard',
        documents: 'Documents',
        // Roles
        administrator: 'Administrator',
        normalUser: 'User',
        admin: 'Admin',
        roleUser: 'User',
        roleAssociate: 'Associate',
        roleAdmin: 'Admin',
        roleSuperAdmin: 'Super Admin',
        roleNameUser: 'Normal User',
        roleNameAssociate: 'Associate',
        roleNameAdmin: 'Administrator',
        roleNameSuperAdmin: 'Super Administrator',
        // File
        downloadFile: 'Download File',
        viewPdf: 'View PDF',
        filePreview: 'File Preview',
        fileSize: 'File Size',
        attachedFile: 'Attached File',
        // Dashboard
        userInfo: 'User Info',
        clearanceLevel: 'Clearance Level',
        maxClassification: 'Max Classification',
        accessOverview: 'Access Overview',
        recentDocuments: 'Recent Documents',
        noRecentDocs: 'No documents yet',
        accessGranted: 'Access Granted',
        accessDenied: 'No Access',
        level: 'Level',
        // Settings
        settings: 'Settings',
        appearance: 'Appearance',
        theme: 'Theme',
        themeDesc: 'Choose light or dark mode',
        light: 'Light',
        dark: 'Dark',
        language: 'Language',
        languageDesc: 'Select display language',
        account: 'Account',
    },
    ar: {
        appTitle: 'نظام إدارة الوثائق السرية',
        cdms: 'CDMS',
        totalDocs: 'إجمالي الوثائق',
        unclassified: 'غير مصنف',
        classified: 'مصنف',
        secret: 'سري',
        topSecret: 'سري للغاية',
        addDocument: 'إضافة وثيقة',
        searchPlaceholder: 'البحث في الوثائق...',
        allClassifications: 'جميع التصنيفات',
        docName: 'اسم الوثيقة',
        classification: 'التصنيف',
        author: 'المؤلف',
        dateAdded: 'تاريخ الإضافة',
        description: 'الوصف',
        actions: 'الإجراءات',
        noDocuments: 'لا توجد وثائق. انقر على "إضافة وثيقة" للبدء.',
        noDocumentsUser: 'لا توجد وثائق.',
        addNewDocument: 'إضافة وثيقة جديدة',
        editDocument: 'تعديل الوثيقة',
        attachFile: 'إرفاق ملف',
        dragDrop: 'اسحب وأفلت أو انقر للتحميل',
        cancel: 'إلغاء',
        save: 'حفظ',
        close: 'إغلاق',
        delete: 'حذف',
        confirmDelete: 'تأكيد الحذف',
        deleteConfirmMsg: 'هل أنت متأكد من حذف هذه الوثيقة؟ لا يمكن التراجع عن هذا الإجراء.',
        documentDetails: 'تفاصيل الوثيقة',
        docAdded: 'تمت إضافة الوثيقة بنجاح',
        docUpdated: 'تم تحديث الوثيقة بنجاح',
        docDeleted: 'تم حذف الوثيقة بنجاح',
        fileName: 'اسم الملف',
        noDescription: 'لا يوجد وصف',
        noFile: 'لا يوجد ملف مرفق',
        requiredFields: 'يرجى ملء جميع الحقول المطلوبة',
        // Login
        username: 'اسم المستخدم',
        password: 'كلمة المرور',
        usernamePlaceholder: 'أدخل اسم المستخدم',
        passwordPlaceholder: 'أدخل كلمة المرور',
        signIn: 'تسجيل الدخول',
        logout: 'تسجيل الخروج',
        loginSubtitle: 'سجّل الدخول للوصول إلى النظام',
        loginError: 'اسم المستخدم أو كلمة المرور غير صحيحة',
        loginHint: 'تجريبي: user/user123, associate/assoc123, admin/admin123, superadmin/super123',
        // Sidebar
        dashboard: 'لوحة التحكم',
        documents: 'الوثائق',
        // Roles
        administrator: 'مدير النظام',
        normalUser: 'مستخدم',
        admin: 'مدير',
        roleUser: 'مستخدم',
        roleAssociate: 'مساعد',
        roleAdmin: 'مدير',
        roleSuperAdmin: 'مدير أعلى',
        roleNameUser: 'مستخدم عادي',
        roleNameAssociate: 'مساعد',
        roleNameAdmin: 'مدير النظام',
        roleNameSuperAdmin: 'المدير الأعلى',
        // File
        downloadFile: 'تحميل الملف',
        viewPdf: 'عرض PDF',
        filePreview: 'معاينة الملف',
        fileSize: 'حجم الملف',
        attachedFile: 'الملف المرفق',
        // Dashboard
        userInfo: 'معلومات المستخدم',
        clearanceLevel: 'مستوى التصريح',
        maxClassification: 'أعلى تصنيف',
        accessOverview: 'نظرة عامة على الوصول',
        recentDocuments: 'الوثائق الأخيرة',
        noRecentDocs: 'لا توجد وثائق بعد',
        accessGranted: 'مسموح',
        accessDenied: 'غير مسموح',
        level: 'المستوى',
        // Settings
        settings: 'الإعدادات',
        appearance: 'المظهر',
        theme: 'السمة',
        themeDesc: 'اختر الوضع الفاتح أو الداكن',
        light: 'فاتح',
        dark: 'داكن',
        language: 'اللغة',
        languageDesc: 'اختر لغة العرض',
        account: 'الحساب',
    }
};

// ========== State ==========
let currentLang = localStorage.getItem('cdms-lang') || 'en';
let currentTheme = localStorage.getItem('cdms-theme') || 'light';
let documents = JSON.parse(localStorage.getItem('cdms-docs') || '[]');
let currentUser = JSON.parse(localStorage.getItem('cdms-user') || 'null');
let editingId = null;
let deletingId = null;
let currentSection = 'dashboard';

// ========== DOM Helpers ==========
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

// ========== Initialize ==========
function init() {
    applyTheme(currentTheme);
    applyLang(currentLang);
    bindLoginEvents();

    if (currentUser) {
        showMainApp();
    } else {
        showLoginPage();
    }
}

// ========== Authentication ==========
function handleLogin(e) {
    e.preventDefault();
    const username = $('#loginUsername').value.trim();
    const password = $('#loginPassword').value;
    const loginError = $('#loginError');

    const user = USERS[username];
    if (user && user.password === password) {
        currentUser = {
            username: username,
            role: user.role,
            displayName: user.displayName
        };
        localStorage.setItem('cdms-user', JSON.stringify(currentUser));
        loginError.classList.add('hidden');
        $('#loginForm').reset();
        showMainApp();
    } else {
        loginError.textContent = t('loginError');
        loginError.classList.remove('hidden');
    }
}

function handleLogout() {
    currentUser = null;
    localStorage.removeItem('cdms-user');
    $('#userDropdown').classList.add('hidden');
    showLoginPage();
}

function showLoginPage() {
    $('#loginPage').classList.remove('hidden');
    $('#mainApp').classList.add('hidden');
}

function showMainApp() {
    $('#loginPage').classList.add('hidden');
    $('#mainApp').classList.remove('hidden');

    updateUserUI();
    bindAppEvents();
    switchSection(currentSection);
}

function getRoleBadgeKey(role) {
    const map = { 'user': 'roleUser', 'associate': 'roleAssociate', 'admin': 'roleAdmin', 'superadmin': 'roleSuperAdmin' };
    return map[role] || 'roleUser';
}

function getRoleNameKey(role) {
    const map = { 'user': 'roleNameUser', 'associate': 'roleNameAssociate', 'admin': 'roleNameAdmin', 'superadmin': 'roleNameSuperAdmin' };
    return map[role] || 'roleNameUser';
}

function getRoleBadgeClass(role) {
    const map = { 'user': 'role-user', 'associate': 'role-associate', 'admin': 'role-admin', 'superadmin': 'role-superadmin' };
    return map[role] || 'role-user';
}

function updateUserUI() {
    if (!currentUser) return;

    const initial = currentUser.displayName.charAt(0).toUpperCase();
    const roleName = t(getRoleNameKey(currentUser.role));
    const roleBadgeText = t(getRoleBadgeKey(currentUser.role));
    const roleBadgeClass = getRoleBadgeClass(currentUser.role);

    // Header
    $('#headerAvatar').textContent = initial;
    $('#headerUsername').textContent = currentUser.displayName;
    $('#headerRoleBadge').textContent = roleBadgeText;
    $('#headerRoleBadge').className = 'user-role-badge ' + roleBadgeClass;

    // Dropdown
    $('#dropdownAvatar').textContent = initial;
    $('#dropdownName').textContent = currentUser.displayName;
    $('#dropdownRole').textContent = roleName;

    // Sidebar
    $('#sidebarAvatar').textContent = initial;
    $('#sidebarUsername').textContent = currentUser.displayName;
    $('#sidebarRole').textContent = roleName;
}

// ========== Section Navigation ==========
function switchSection(section) {
    currentSection = section;
    // Toggle sections
    const sections = { dashboard: '#sectionDashboard', documents: '#sectionDocuments', settings: '#sectionSettings' };
    Object.entries(sections).forEach(([key, sel]) => {
        const el = $(sel);
        if (el) el.classList.toggle('hidden', key !== section);
    });

    // Update page title
    const pageTitle = $('#pageTitle');
    if (pageTitle) {
        const titleMap = { dashboard: 'dashboard', documents: 'documents', settings: 'settings' };
        const key = titleMap[section] || 'dashboard';
        pageTitle.setAttribute('data-i18n', key);
        pageTitle.textContent = t(key);
    }

    // Update sidebar active state
    $$('.sidebar-link').forEach(link => {
        link.classList.toggle('active', link.getAttribute('data-section') === section);
    });

    // Refresh content
    if (section === 'dashboard') {
        updateStats();
        renderDashboard();
    } else if (section === 'documents') {
        renderDocuments();
    } else if (section === 'settings') {
        renderSettings();
    }
}

function renderDashboard() {
    if (!currentUser) return;

    const maxLevel = getUserMaxLevel();
    const accessible = getAccessibleClassifications();
    const roleName = t(getRoleNameKey(currentUser.role));
    const roleBadgeText = t(getRoleBadgeKey(currentUser.role));
    const roleBadgeClass = getRoleBadgeClass(currentUser.role);

    // User info
    const dashAvatar = $('#dashAvatar');
    const dashUserName = $('#dashUserName');
    const dashUserRole = $('#dashUserRole');
    if (dashAvatar) dashAvatar.textContent = currentUser.displayName.charAt(0).toUpperCase();
    if (dashUserName) dashUserName.textContent = currentUser.displayName;
    if (dashUserRole) {
        dashUserRole.innerHTML = `<span class="user-role-badge ${roleBadgeClass}">${roleBadgeText}</span> ${roleName}`;
    }

    // Clearance level
    const dashClearance = $('#dashClearance');
    if (dashClearance) {
        dashClearance.textContent = `${t('level')} ${maxLevel}`;
    }

    // Max classification badge
    const dashMaxBadge = $('#dashMaxBadge');
    if (dashMaxBadge) {
        const maxClass = accessible[accessible.length - 1] || 'unclassified';
        dashMaxBadge.innerHTML = classificationBadge(maxClass);
    }

    // Access overview list
    const dashAccessList = $('#dashAccessList');
    if (dashAccessList) {
        const allLevels = [
            { key: 'unclassified', i18n: 'unclassified' },
            { key: 'classified', i18n: 'classified' },
            { key: 'secret', i18n: 'secret' },
            { key: 'top-secret', i18n: 'topSecret' }
        ];
        dashAccessList.innerHTML = allLevels.map(lvl => {
            const hasAccess = canAccessClassification(lvl.key);
            return `<div class="dash-access-item ${hasAccess ? 'access-yes' : 'access-no'}">
                <span>${classificationBadge(lvl.key)}</span>
                <span class="dash-access-status ${hasAccess ? 'status-granted' : 'status-denied'}">
                    ${hasAccess ? `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="14" height="14"><polyline points="20 6 9 17 4 12"/></svg> ${t('accessGranted')}` : `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" width="14" height="14"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg> ${t('accessDenied')}`}
                </span>
            </div>`;
        }).join('');
    }

    // Recent documents
    const dashRecentDocs = $('#dashRecentDocs');
    if (dashRecentDocs) {
        const visibleDocs = documents.filter(d => canAccessClassification(d.classification));
        const recent = visibleDocs.slice(0, 5);
        if (recent.length === 0) {
            dashRecentDocs.innerHTML = `<div class="dash-empty">${t('noRecentDocs')}</div>`;
        } else {
            dashRecentDocs.innerHTML = recent.map(doc => `
                <div class="dash-recent-item" onclick="viewDocument('${doc.id}')">
                    <div class="dash-recent-name">${escapeHtml(doc.name)}</div>
                    <div class="dash-recent-meta">
                        ${classificationBadge(doc.classification)}
                        <span class="dash-recent-date">${formatDate(doc.date)}</span>
                    </div>
                </div>
            `).join('');
        }
    }
}

// ========== Settings ==========
function renderSettings() {
    if (!currentUser) return;

    const roleName = t(getRoleNameKey(currentUser.role));
    const roleBadgeText = t(getRoleBadgeKey(currentUser.role));
    const roleBadgeClass = getRoleBadgeClass(currentUser.role);
    const maxLevel = getUserMaxLevel();
    const accessible = getAccessibleClassifications();

    // Account info
    const sAvatar = $('#settingsAvatar');
    const sName = $('#settingsUserName');
    const sRole = $('#settingsUserRole');
    const sUsername = $('#settingsUsername');
    const sClearance = $('#settingsClearance');
    const sMaxBadge = $('#settingsMaxBadge');

    if (sAvatar) sAvatar.textContent = currentUser.displayName.charAt(0).toUpperCase();
    if (sName) sName.textContent = currentUser.displayName;
    if (sRole) sRole.innerHTML = `<span class="user-role-badge ${roleBadgeClass}">${roleBadgeText}</span> ${roleName}`;
    if (sUsername) sUsername.textContent = currentUser.username;
    if (sClearance) sClearance.textContent = `${t('level')} ${maxLevel}`;
    if (sMaxBadge) {
        const maxClass = accessible[accessible.length - 1] || 'unclassified';
        sMaxBadge.innerHTML = classificationBadge(maxClass);
    }

    // Theme switcher active state
    updateSettingsActiveStates();
}

function updateSettingsActiveStates() {
    const lightBtn = $('#themeLightBtn');
    const darkBtn = $('#themeDarkBtn');
    if (lightBtn) lightBtn.classList.toggle('active', currentTheme === 'light');
    if (darkBtn) darkBtn.classList.toggle('active', currentTheme === 'dark');

    const enBtn = $('#langEnBtn');
    const arBtn = $('#langArBtn');
    if (enBtn) enBtn.classList.toggle('active', currentLang === 'en');
    if (arBtn) arBtn.classList.toggle('active', currentLang === 'ar');
}

// ========== Theme ==========
function applyTheme(theme) {
    currentTheme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('cdms-theme', theme);

    // Main app icons
    const sunIcon = $('#sunIcon');
    const moonIcon = $('#moonIcon');
    if (sunIcon && moonIcon) {
        if (theme === 'dark') {
            sunIcon.classList.add('hidden');
            moonIcon.classList.remove('hidden');
        } else {
            sunIcon.classList.remove('hidden');
            moonIcon.classList.add('hidden');
        }
    }

    // Login page icons
    const loginSun = $('#loginSunIcon');
    const loginMoon = $('#loginMoonIcon');
    if (loginSun && loginMoon) {
        if (theme === 'dark') {
            loginSun.classList.add('hidden');
            loginMoon.classList.remove('hidden');
        } else {
            loginSun.classList.remove('hidden');
            loginMoon.classList.add('hidden');
        }
    }

    updateSettingsActiveStates();
}

// ========== Language ==========
function applyLang(lang) {
    currentLang = lang;
    const dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.setAttribute('lang', lang);
    document.documentElement.setAttribute('dir', dir);
    localStorage.setItem('cdms-lang', lang);

    // Update lang labels
    const langLabel = $('#langLabel');
    const loginLangLabel = $('#loginLangLabel');
    if (langLabel) langLabel.textContent = lang === 'en' ? 'عربي' : 'English';
    if (loginLangLabel) loginLangLabel.textContent = lang === 'en' ? 'عربي' : 'English';

    // Update all data-i18n elements
    $$('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (i18n[lang][key]) {
            el.textContent = i18n[lang][key];
        }
    });

    // Update placeholders
    $$('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (i18n[lang][key]) {
            el.placeholder = i18n[lang][key];
        }
    });

    // Update select options
    const filterClassification = $('#filterClassification');
    if (filterClassification) {
        filterClassification.querySelectorAll('option[data-i18n]').forEach(opt => {
            const key = opt.getAttribute('data-i18n');
            if (i18n[lang][key]) opt.textContent = i18n[lang][key];
        });
    }

    const docClassification = $('#docClassification');
    if (docClassification) {
        docClassification.querySelectorAll('option[data-i18n]').forEach(opt => {
            const key = opt.getAttribute('data-i18n');
            if (i18n[lang][key]) opt.textContent = i18n[lang][key];
        });
    }

    // Re-render if app is visible
    if (currentUser) {
        updateUserUI();
        renderDashboard();
        renderDocuments();
        updateSettingsActiveStates();
    }
}

function t(key) {
    return i18n[currentLang][key] || key;
}

// ========== Classification Helpers ==========
function classificationLabel(value) {
    const map = {
        'unclassified': 'unclassified',
        'classified': 'classified',
        'secret': 'secret',
        'top-secret': 'topSecret'
    };
    return t(map[value] || value);
}

function classificationBadge(value) {
    return `<span class="badge badge-${value}"><span class="badge-dot"></span>${classificationLabel(value)}</span>`;
}

// ========== Filter classification dropdown options ==========
function populateClassificationSelect(selectEl) {
    if (!selectEl) return;
    const accessible = getAccessibleClassifications();
    const i18nKeys = {
        'unclassified': 'unclassified',
        'classified': 'classified',
        'secret': 'secret',
        'top-secret': 'topSecret'
    };
    selectEl.innerHTML = '';
    accessible.forEach(c => {
        const opt = document.createElement('option');
        opt.value = c;
        opt.setAttribute('data-i18n', i18nKeys[c]);
        opt.textContent = t(i18nKeys[c]);
        selectEl.appendChild(opt);
    });
}

// ========== Render Documents ==========
function renderDocuments() {
    const docTableBody = $('#docTableBody');
    const emptyState = $('#emptyState');
    const searchInput = $('#searchInput');
    const filterClassification = $('#filterClassification');
    const docTable = $('.doc-table');

    if (!docTableBody) return;

    const search = searchInput ? searchInput.value.toLowerCase().trim() : '';
    const filter = filterClassification ? filterClassification.value : 'all';

    let filtered = documents.filter(doc => {
        // First: hide docs above user's level
        if (!canAccessClassification(doc.classification)) return false;

        const matchSearch = !search ||
            doc.name.toLowerCase().includes(search) ||
            doc.author.toLowerCase().includes(search) ||
            (doc.description || '').toLowerCase().includes(search);
        const matchFilter = filter === 'all' || doc.classification === filter;
        return matchSearch && matchFilter;
    });

    if (filtered.length === 0) {
        docTableBody.innerHTML = '';
        emptyState.classList.remove('hidden');
        docTable.style.display = 'none';
        const emptyMsg = emptyState.querySelector('p');
        if (emptyMsg) {
            emptyMsg.textContent = t('noDocumentsUser');
        }
        return;
    }

    emptyState.classList.add('hidden');
    docTable.style.display = '';

    docTableBody.innerHTML = filtered.map(doc => `
        <tr>
            <td><strong>${escapeHtml(doc.name)}</strong></td>
            <td>${classificationBadge(doc.classification)}</td>
            <td>${escapeHtml(doc.author)}</td>
            <td>${formatDate(doc.date)}</td>
            <td>${escapeHtml(doc.description || t('noDescription'))}</td>
            <td>
                <div class="action-btns">
                    <button class="btn-icon" onclick="viewDocument('${doc.id}')" title="View">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18">
                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                            <circle cx="12" cy="12" r="3"/>
                        </svg>
                    </button>
                    <button class="btn-icon" onclick="editDocument('${doc.id}')" title="Edit">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18">
                            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                        </svg>
                    </button>
                    <button class="btn-icon danger" onclick="confirmDelete('${doc.id}')" title="Delete">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18">
                            <polyline points="3 6 5 6 21 6"/>
                            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>
                        </svg>
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}

// ========== Stats ==========
function updateStats() {
    const statTotal = $('#statTotal');
    if (!statTotal) return;

    const accessible = documents.filter(d => canAccessClassification(d.classification));

    statTotal.textContent = accessible.length;
    $('#statUnclassified').textContent = accessible.filter(d => d.classification === 'unclassified').length;
    $('#statClassified').textContent = accessible.filter(d => d.classification === 'classified').length;
    $('#statSecret').textContent = accessible.filter(d => d.classification === 'secret').length;
    $('#statTopSecret').textContent = accessible.filter(d => d.classification === 'top-secret').length;
}

// ========== File Helpers ==========
function formatFileSize(bytes) {
    if (!bytes || bytes === 0) return '0 B';
    const units = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(1024));
    return (bytes / Math.pow(1024, i)).toFixed(i === 0 ? 0 : 1) + ' ' + units[i];
}

function getFileExtension(filename) {
    return (filename || '').split('.').pop().toLowerCase();
}

function isImageFile(filename) {
    return ['png', 'jpg', 'jpeg', 'gif', 'webp'].includes(getFileExtension(filename));
}

function isPdfFile(filename) {
    return getFileExtension(filename) === 'pdf';
}

function readFileAsDataURL(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
}

function buildFilePreviewHTML(doc) {
    if (!doc.fileData || !doc.fileName) {
        return `<div class="view-value">${escapeHtml(t('noFile'))}</div>`;
    }

    let html = '';

    if (isImageFile(doc.fileName)) {
        html += `<div class="file-preview-container">
            <img src="${doc.fileData}" alt="${escapeHtml(doc.fileName)}" class="file-preview-image">
        </div>`;
    }

    if (isPdfFile(doc.fileName)) {
        html += `<a href="${doc.fileData}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary file-action-btn">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                <polyline points="14 2 14 8 20 8"/>
            </svg>
            ${t('viewPdf')}
        </a>`;
    }

    html += `<div class="file-download-info">
        <span class="file-info-name">${escapeHtml(doc.fileName)}</span>
        <span class="file-info-size">${formatFileSize(doc.fileSize)}</span>
    </div>`;

    html += `<a id="fileDownloadLink" class="btn btn-primary file-action-btn" style="cursor:pointer;">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
            <polyline points="7 10 12 15 17 10"/>
            <line x1="12" y1="15" x2="12" y2="3"/>
        </svg>
        ${t('downloadFile')}
    </a>`;

    return html;
}

function triggerDownload(dataUrl, filename) {
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
}

// ========== Modal Controls ==========
function openAddModal() {
    editingId = null;
    const modalTitle = $('#modalTitle');
    modalTitle.setAttribute('data-i18n', 'addNewDocument');
    modalTitle.textContent = t('addNewDocument');
    $('#docForm').reset();
    $('#fileName').textContent = '';
    populateClassificationSelect($('#docClassification'));
    $('#docModal').classList.remove('hidden');
}

function openEditModal(doc) {
    editingId = doc.id;
    const modalTitle = $('#modalTitle');
    modalTitle.setAttribute('data-i18n', 'editDocument');
    modalTitle.textContent = t('editDocument');
    populateClassificationSelect($('#docClassification'));
    $('#docName').value = doc.name;
    $('#docClassification').value = doc.classification;
    $('#docAuthor').value = doc.author;
    $('#docDescription').value = doc.description || '';
    $('#fileName').textContent = doc.fileName || '';
    $('#docModal').classList.remove('hidden');
}

function closeModal(modal) {
    modal.classList.add('hidden');
}

// ========== CRUD Operations ==========
async function saveDocument(e) {
    e.preventDefault();

    const name = $('#docName').value.trim();
    const classification = $('#docClassification').value;
    const author = $('#docAuthor').value.trim();
    const description = $('#docDescription').value.trim();
    const docFile = $('#docFile');
    const file = docFile.files[0];

    if (!name || !author) {
        showToast(t('requiredFields'));
        return;
    }

    // Ensure user can create/edit at this classification level
    if (!canAccessClassification(classification)) return;

    let fileData = null;
    if (file) {
        fileData = await readFileAsDataURL(file);
    }

    if (editingId) {
        const idx = documents.findIndex(d => d.id === editingId);
        if (idx !== -1) {
            documents[idx].name = name;
            documents[idx].classification = classification;
            documents[idx].author = author;
            documents[idx].description = description;
            if (file) {
                documents[idx].fileName = file.name;
                documents[idx].fileSize = file.size;
                documents[idx].fileData = fileData;
            }
            showToast(t('docUpdated'));
        }
    } else {
        const doc = {
            id: generateId(),
            name,
            classification,
            author,
            description,
            date: new Date().toISOString(),
            fileName: file ? file.name : '',
            fileSize: file ? file.size : 0,
            fileData: fileData,
        };
        documents.unshift(doc);
        showToast(t('docAdded'));
    }

    saveToStorage();
    renderDocuments();
    updateStats();
    closeModal($('#docModal'));
}

function viewDocument(id) {
    const doc = documents.find(d => d.id === id);
    if (!doc) return;
    if (!canAccessClassification(doc.classification)) return;

    const bannerClass = `badge-${doc.classification}`;
    const viewBody = $('#viewBody');
    viewBody.innerHTML = `
        <div class="view-classification-banner ${bannerClass}">
            ${classificationLabel(doc.classification)}
        </div>
        <div class="view-field">
            <div class="view-label">${t('docName')}</div>
            <div class="view-value">${escapeHtml(doc.name)}</div>
        </div>
        <div class="view-field">
            <div class="view-label">${t('classification')}</div>
            <div class="view-value">${classificationBadge(doc.classification)}</div>
        </div>
        <div class="view-field">
            <div class="view-label">${t('author')}</div>
            <div class="view-value">${escapeHtml(doc.author)}</div>
        </div>
        <div class="view-field">
            <div class="view-label">${t('dateAdded')}</div>
            <div class="view-value">${formatDate(doc.date)}</div>
        </div>
        <div class="view-field">
            <div class="view-label">${t('description')}</div>
            <div class="view-value">${escapeHtml(doc.description || t('noDescription'))}</div>
        </div>
        <div class="view-field">
            <div class="view-label">${t('attachedFile')}</div>
            <div id="viewFileSection">
                ${buildFilePreviewHTML(doc)}
            </div>
        </div>
    `;

    // Bind download click
    const dlLink = $('#fileDownloadLink');
    if (dlLink && doc.fileData) {
        dlLink.addEventListener('click', () => triggerDownload(doc.fileData, doc.fileName));
    }

    $('#viewModal').classList.remove('hidden');
}

function editDocument(id) {
    const doc = documents.find(d => d.id === id);
    if (!doc) return;
    if (!canAccessClassification(doc.classification)) return;
    openEditModal(doc);
}

function confirmDelete(id) {
    const doc = documents.find(d => d.id === id);
    if (!doc) return;
    if (!canAccessClassification(doc.classification)) return;
    deletingId = id;
    $('#deleteDocName').textContent = doc.name;
    $('#deleteModal').classList.remove('hidden');
}

function deleteDocument() {
    const doc = documents.find(d => d.id === deletingId);
    if (doc && !canAccessClassification(doc.classification)) return;
    documents = documents.filter(d => d.id !== deletingId);
    deletingId = null;
    saveToStorage();
    renderDocuments();
    updateStats();
    closeModal($('#deleteModal'));
    showToast(t('docDeleted'));
}

// ========== Utilities ==========
function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2, 9);
}

function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}

function formatDate(isoStr) {
    const d = new Date(isoStr);
    const locale = currentLang === 'ar' ? 'ar-SA' : 'en-US';
    return d.toLocaleDateString(locale, { year: 'numeric', month: 'short', day: 'numeric' });
}

function saveToStorage() {
    localStorage.setItem('cdms-docs', JSON.stringify(documents));
}

function showToast(msg) {
    const toast = $('#toast');
    toast.textContent = msg;
    toast.classList.remove('hidden');
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.classList.add('hidden'), 300);
    }, 2500);
}

// ========== Event Bindings ==========
let loginBound = false;
let appBound = false;

function bindLoginEvents() {
    if (loginBound) return;
    loginBound = true;

    // Login form
    $('#loginForm').addEventListener('submit', handleLogin);

    // Login page theme toggle
    $('#loginThemeToggle').addEventListener('click', () => {
        applyTheme(currentTheme === 'light' ? 'dark' : 'light');
    });

    // Login page lang toggle
    $('#loginLangToggle').addEventListener('click', () => {
        applyLang(currentLang === 'en' ? 'ar' : 'en');
    });
}

function bindAppEvents() {
    if (appBound) return;
    appBound = true;

    const docModal = $('#docModal');
    const viewModal = $('#viewModal');
    const deleteModal = $('#deleteModal');

    // Add document
    $('#addDocBtn').addEventListener('click', openAddModal);

    // Form submit
    $('#docForm').addEventListener('submit', saveDocument);

    // Close modals
    $('#modalClose').addEventListener('click', () => closeModal(docModal));
    $('#cancelBtn').addEventListener('click', () => closeModal(docModal));
    $('#viewModalClose').addEventListener('click', () => closeModal(viewModal));
    $('#viewCloseBtn').addEventListener('click', () => closeModal(viewModal));
    $('#deleteModalClose').addEventListener('click', () => closeModal(deleteModal));
    $('#deleteCancelBtn').addEventListener('click', () => closeModal(deleteModal));
    $('#deleteConfirmBtn').addEventListener('click', deleteDocument);

    // Close modal on overlay click
    [docModal, viewModal, deleteModal].forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal(modal);
        });
    });

    // ESC to close modals
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            [docModal, viewModal, deleteModal].forEach(m => closeModal(m));
        }
    });

    // Search & filter
    $('#searchInput').addEventListener('input', renderDocuments);
    $('#filterClassification').addEventListener('change', renderDocuments);

    // Theme toggle
    $('#themeToggle').addEventListener('click', () => {
        applyTheme(currentTheme === 'light' ? 'dark' : 'light');
    });

    // Language toggle
    $('#langToggle').addEventListener('click', () => {
        applyLang(currentLang === 'en' ? 'ar' : 'en');
    });

    // Logout
    $('#logoutBtn').addEventListener('click', handleLogout);

    // Settings logout button
    const settingsLogout = $('#settingsLogoutBtn');
    if (settingsLogout) settingsLogout.addEventListener('click', handleLogout);

    // Settings theme buttons
    const themeLightBtn = $('#themeLightBtn');
    const themeDarkBtn = $('#themeDarkBtn');
    if (themeLightBtn) themeLightBtn.addEventListener('click', () => applyTheme('light'));
    if (themeDarkBtn) themeDarkBtn.addEventListener('click', () => applyTheme('dark'));

    // Settings language buttons
    const langEnBtn = $('#langEnBtn');
    const langArBtn = $('#langArBtn');
    if (langEnBtn) langEnBtn.addEventListener('click', () => applyLang('en'));
    if (langArBtn) langArBtn.addEventListener('click', () => applyLang('ar'));

    // User menu dropdown
    $('#userMenuBtn').addEventListener('click', (e) => {
        e.stopPropagation();
        $('#userDropdown').classList.toggle('hidden');
    });

    // Close dropdown on outside click
    document.addEventListener('click', (e) => {
        const userMenu = $('#userMenu');
        if (userMenu && !userMenu.contains(e.target)) {
            $('#userDropdown').classList.add('hidden');
        }
    });

    // File upload display
    const docFile = $('#docFile');
    const fileUploadArea = $('#fileUploadArea');

    docFile.addEventListener('change', () => {
        if (docFile.files.length > 0) {
            $('#fileName').textContent = docFile.files[0].name;
        } else {
            $('#fileName').textContent = '';
        }
    });

    // Drag and drop visual feedback
    fileUploadArea.addEventListener('dragover', (e) => {
        e.preventDefault();
        fileUploadArea.style.borderColor = 'var(--btn-primary-bg)';
        fileUploadArea.style.background = 'var(--hover)';
    });

    fileUploadArea.addEventListener('dragleave', () => {
        fileUploadArea.style.borderColor = '';
        fileUploadArea.style.background = '';
    });

    fileUploadArea.addEventListener('drop', () => {
        fileUploadArea.style.borderColor = '';
        fileUploadArea.style.background = '';
    });

    // Sidebar toggle
    $('#sidebarToggle').addEventListener('click', () => {
        $('#sidebar').classList.toggle('collapsed');
    });

    // Mobile sidebar toggle
    $('#mobileSidebarToggle').addEventListener('click', () => {
        $('#sidebar').classList.toggle('mobile-open');
    });

    // Close mobile sidebar on outside click
    document.addEventListener('click', (e) => {
        const sidebar = $('#sidebar');
        const mobileToggle = $('#mobileSidebarToggle');
        if (sidebar && sidebar.classList.contains('mobile-open') &&
            !sidebar.contains(e.target) && !mobileToggle.contains(e.target)) {
            sidebar.classList.remove('mobile-open');
        }
    });

    // Sidebar navigation
    $$('.sidebar-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const section = link.getAttribute('data-section');
            if (section) {
                switchSection(section);
            }
            // Close mobile sidebar
            $('#sidebar').classList.remove('mobile-open');
        });
    });
}

// Make functions available globally for onclick handlers
window.viewDocument = viewDocument;
window.editDocument = editDocument;
window.confirmDelete = confirmDelete;

// ========== Start ==========
document.addEventListener('DOMContentLoaded', init);
