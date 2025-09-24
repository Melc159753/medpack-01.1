/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
declare var marked: any;

const ADMIN_EMAIL = 'admin@medpack.com';
const ADMIN_PASSWORD = 'Melchior21';

const initialPeriodsData = [
    { period: 1, subjects: [{ name: "Anatomia Humana I", topics: [] }, { name: "Bioquímica", topics: [] }, { name: "Citologia e Histologia Básica", topics: [] }, { name: "Embriologia Humana", topics: [] }, { name: "Gestão Pessoal", topics: [] }, { name: "Neuroanatomia Médica", topics: [] }, { name: "Genética Aplicada à Medicina", topics: [] }] },
    { period: 2, subjects: [{ name: "Ciências Sociais Aplicadas à Saúde", topics: [] }, { name: "Epidemiologia", topics: [] }, { name: "Bioestatística", topics: [] }, { name: "Fisiologia Humana I", topics: [] }, { name: "Anatomia Humana II", topics: [] }, { name: "Histologia Aplicada à Medicina", topics: [] }] },
    { period: 3, subjects: [{ name: "Fisiologia Humana II", topics: [] }, { name: "Imunologia Aplicada à Medicina", topics: [] }, { name: "Parasitologia Aplicada à Medicina", topics: [] }, { name: "Patologia Geral", topics: [] }, { name: "Psicologia Aplicada à Prática Médica", topics: [] }] },
    {
        period: 4, subjects: [
            {
                name: "Farmacologia Básica e dos Sistemas", topics: [
                    { name: "Parte 1 – Princípios Fundamentais de Farmacologia" },
                    { name: "Parte 2 – Princípios de Neurofarmacologia" },
                    { name: "Parte 3 – Princípios de Farmacologia Cardiovascular" },
                    { name: "Parte 4 – Princípios de Farmacologia Endócrina" },
                    { name: "Parte 5 – Princípios de Quimioterapia" },
                    { name: "Parte 6 – Princípios de Inflamação e Farmacologia Imune" },
                    { name: "Parte 7 – Fundamentos do Desenvolvimento e da Regulamentação de Fármacos" },
                    { name: "Parte 8 – Toxicologia Ambiental" },
                    { name: "Parte 9 – Fronteiras da Farmacologia" }
                ]
            },
            { name: "Fundamentos de Semiologia", topics: [] },
            { name: "Microbiologia Aplicada à Medicina", topics: [] },
            { name: "Patologia Médica I", topics: [] },
            { name: "Propedêutica Médica Laboratorial", topics: [] },
            { name: "Propedêutica Médica de Imagem", topics: [] }
        ]
    },
    { period: 5, subjects: [
            { 
                name: "Farmacologia aplicada à Medicina", 
                topics: [
                    { name: "Parte 1 – Princípios Fundamentais de Farmacologia" },
                    { name: "Parte 2 – Princípios de Neurofarmacologia" },
                    { name: "Parte 3 – Princípios de Farmacologia Cardiovascular" },
                    { name: "Parte 4 – Princípios de Farmacologia Endócrina" },
                    { name: "Parte 5 – Princípios de Quimioterapia" },
                    { name: "Parte 6 – Princípios de Inflamação e Farmacologia Imune" },
                    { name: "Parte 7 – Fundamentos do Desenvolvimento e da Regulamentação de Fármacos" },
                    { name: "Parte 8 – Toxicologia Ambiental" },
                    { name: "Parte 9 – Fronteiras da Farmacologia" }
                ] 
            }, 
            { name: "Patologia Médica II", topics: [] }, 
            { name: "Propedêutica Avançada", topics: [] }, 
            { name: "Semiologia dos Sistemas", topics: [] }, 
            { name: "Técnicas Operatórias", topics: [] }
        ] 
    },
    { period: 6, subjects: [{ name: "Clínica Médica I", topics: [] }, { name: "Ética e Bioética", topics: [] }, { name: "Gestão em Saúde", topics: [] }, { name: "Medicina Baseada em Evidências", topics: [] }, { name: "Saúde da Mulher I", topics: [] }] },
    { period: 7, subjects: [{ name: "Clínica Cirúrgica I", topics: [] }, { name: "Clínica Médica II", topics: [] }, { name: "Perícia Médica I", topics: [] }, { name: "Medicina da Família e Comunidade", topics: [] }, { name: "Saúde da Criança e do Adolescente III", topics: [] }, { name: "Semiologia e Nosologia Psiquiátrica", topics: [] }] },
    { period: 8, subjects: [{ name: "Clínica Cirúrgica II", topics: [] }, { name: "Clínica Médica III", topics: [] }, { name: "Perícia Médica II e Boas Práticas", topics: [] }, { name: "Medicina de Família e Comunidade II", topics: [] }, { name: "Saúde da Mulher II", topics: [] }] }
];


interface Question {
    type: 'Multipla' | 'Aberta';
    q: string;
    options?: { [key: string]: string };
    correct?: string;
    explanation?: string;
    a?: string;
}

interface Topic {
    name: string;
}

interface Subject {
    name: string;
    topics: Topic[];
}

interface Period {
    period: number;
    subjects: Subject[];
}

let currentMode: 'questions' | 'material' = 'questions';
let currentTopicKey: string | null = null;
let currentQuestionData: Question | null = null;
let selectedOption: string | null = null;
let answerChecked = false;
let isEditingMaterial = false;

const allElements = {
    // Auth
    authContainer: document.getElementById('auth-container')!,
    appContainer: document.getElementById('app-container')!,
    loginForm: document.getElementById('login-form') as HTMLFormElement,
    signupForm: document.getElementById('signup-form') as HTMLFormElement,
    loginEmailInput: document.getElementById('login-email') as HTMLInputElement,
    loginPasswordInput: document.getElementById('login-password') as HTMLInputElement,
    loginError: document.getElementById('login-error')!,
    signupNameInput: document.getElementById('signup-name') as HTMLInputElement,
    signupEmailInput: document.getElementById('signup-email') as HTMLInputElement,
    signupPasswordInput: document.getElementById('signup-password') as HTMLInputElement,
    signupError: document.getElementById('signup-error')!,
    showSignupBtn: document.getElementById('show-signup-btn')!,
    showLoginBtn: document.getElementById('show-login-btn')!,
    logoutBtn: document.getElementById('logout-btn')!,

    // Admin Panel
    adminPanel: document.getElementById('admin-panel')!,
    manageUsersBtn: document.getElementById('manage-users-btn')!,
    //-- User Management Modal
    userManagementModal: document.getElementById('user-management-modal')!,
    closeUserModalBtn: document.getElementById('close-user-modal-btn')!,
    usersTableBody: document.getElementById('users-table-body')!,
    //-- Content Management
    adminPeriodSelector: document.getElementById('admin-period-selector') as HTMLSelectElement,
    adminSubjectSelector: document.getElementById('admin-subject-selector') as HTMLSelectElement,
    adminTopicSelector: document.getElementById('admin-topic-selector') as HTMLSelectElement,
    //---- Structure
    addPeriodForm: document.getElementById('add-period-form') as HTMLFormElement,
    newPeriodInput: document.getElementById('new-period-input') as HTMLInputElement,
    addSubjectForm: document.getElementById('add-subject-form') as HTMLFormElement,
    newSubjectInput: document.getElementById('new-subject-input') as HTMLInputElement,
    adminTopicManagement: document.getElementById('admin-topic-management')!,
    addTopicForm: document.getElementById('add-topic-form') as HTMLFormElement,
    newTopicInput: document.getElementById('new-topic-input') as HTMLInputElement,
    editPeriodBtn: document.getElementById('edit-period-btn') as HTMLButtonElement,
    editSubjectBtn: document.getElementById('edit-subject-btn') as HTMLButtonElement,
    editTopicBtn: document.getElementById('edit-topic-btn') as HTMLButtonElement,
    deleteTopicBtn: document.getElementById('delete-topic-btn') as HTMLButtonElement,
    deleteSubjectBtn: document.getElementById('delete-subject-btn') as HTMLButtonElement,
    deletePeriodBtn: document.getElementById('delete-period-btn') as HTMLButtonElement,
    //---- Subject Content
    subjectContentManager: document.getElementById('subject-content-manager')!,
    adminTabQuestions: document.getElementById('admin-tab-questions')!,
    adminTabMaterial: document.getElementById('admin-tab-material')!,
    adminTabContentQuestions: document.getElementById('admin-tab-content-questions')!,
    adminTabContentMaterial: document.getElementById('admin-tab-content-material')!,
    //---- Questions
    addQuestionForm: document.getElementById('add-question-form') as HTMLFormElement,
    adminQuestionType: document.getElementById('admin-question-type') as HTMLSelectElement,
    adminQuestionQ: document.getElementById('admin-question-q') as HTMLTextAreaElement,
    adminMcFields: document.getElementById('admin-mc-fields')!,
    adminOpenFields: document.getElementById('admin-open-fields')!,
    adminOptionA: document.getElementById('admin-option-a') as HTMLInputElement,
    adminOptionB: document.getElementById('admin-option-b') as HTMLInputElement,
    adminOptionC: document.getElementById('admin-option-c') as HTMLInputElement,
    adminOptionD: document.getElementById('admin-option-d') as HTMLInputElement,
    adminCorrectAnswer: document.getElementById('admin-correct-answer') as HTMLSelectElement,
    adminExplanation: document.getElementById('admin-explanation') as HTMLTextAreaElement,
    adminOpenAnswer: document.getElementById('admin-open-answer') as HTMLTextAreaElement,
    existingQuestionsList: document.getElementById('existing-questions-list')!,
    //---- Material
    materialForm: document.getElementById('material-form') as HTMLFormElement,
    materialContentInput: document.getElementById('material-content-input') as HTMLTextAreaElement,

    // App elements
    modeSelector: document.getElementById('mode-selector')!,
    questionsModeBtn: document.getElementById('questions-mode-btn') as HTMLButtonElement,
    materialModeBtn: document.getElementById('material-mode-btn') as HTMLButtonElement,
    periodsContainer: document.getElementById('periods-container')!,
    welcomeMessage: document.getElementById('welcome-message')!,
    //-- Quiz
    quizContainer: document.getElementById('quiz-container')!,
    quizSubjectTitle: document.getElementById('quiz-subject-title')!,
    fetchQuestionBtn: document.getElementById('fetch-question-btn') as HTMLButtonElement,
    questionContainer: document.getElementById('question-container')!,
    questionText: document.getElementById('question-text')!,
    optionsContainer: document.getElementById('options-container')!,
    userAnswerSection: document.getElementById('user-answer-section')!,
    userAnswerInput: document.getElementById('user-answer-input') as HTMLTextAreaElement,
    checkBtnContainer: document.getElementById('check-btn-container')!,
    checkBtn: document.getElementById('check-btn') as HTMLButtonElement,
    answerContainer: document.getElementById('answer-container')!,
    answerTitle: document.getElementById('answer-title')!,
    answerText: document.getElementById('answer-text')!,
    //-- Material
    materialContainer: document.getElementById('material-container')!,
    materialSubjectTitle: document.getElementById('material-subject-title')!,
    materialContent: document.getElementById('material-content')!,
    editMaterialBtn: document.getElementById('edit-material-btn') as HTMLButtonElement,
    cancelEditMaterialBtn: document.getElementById('cancel-edit-material-btn') as HTMLButtonElement,
    materialContentEditor: document.getElementById('material-content-editor') as HTMLTextAreaElement,
};

// --- DATA HELPERS ---
function getPeriods(): Period[] {
    return JSON.parse(localStorage.getItem('med_structure') || '[]').sort((a: Period, b: Period) => a.period - b.period);
}

function savePeriods(periods: Period[]) {
    localStorage.setItem('med_structure', JSON.stringify(periods));
    renderPeriodsAndSubjects();
    populateAdminSelectors();
}

function toSubjectKey(period: number, subject: string): string {
    return `${period}-${subject.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')}`;
}

function toTopicKey(period: number, subjectName: string, topicName: string): string {
    const subjectSlug = subjectName.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
    const topicSlug = topicName.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
    return `${period}-${subjectSlug}-${topicSlug}`;
}

function getCurrentUserEmail(): string | null {
    const sessionData = localStorage.getItem('med_session');
    if (!sessionData) return null;
    return JSON.parse(sessionData).email;
}

function getUserProgress() {
    const email = getCurrentUserEmail();
    if (!email) return {};
    const allProgress = JSON.parse(localStorage.getItem('med_progress') || '{}');
    return allProgress[email] || {};
}

function saveUserProgress(userProgress: object) {
    const email = getCurrentUserEmail();
    if (!email) return;
    const allProgress = JSON.parse(localStorage.getItem('med_progress') || '{}');
    allProgress[email] = userProgress;
    localStorage.setItem('med_progress', JSON.stringify(allProgress));
}

function updateProgress(topicKey: string, isCorrect: boolean) {
    const userProgress = getUserProgress();
    if (!userProgress[topicKey]) {
        userProgress[topicKey] = { correct: 0, incorrect: 0 };
    }
    if (isCorrect) {
        userProgress[topicKey].correct++;
    } else {
        userProgress[topicKey].incorrect++;
    }
    saveUserProgress(userProgress);
}

function renameContentKeys(oldKey: string, newKey: string) {
    if (oldKey === newKey) return;

    const allQuestions = JSON.parse(localStorage.getItem('med_questions') || '{}');
    if (allQuestions[oldKey]) {
        allQuestions[newKey] = allQuestions[oldKey];
        delete allQuestions[oldKey];
        localStorage.setItem('med_questions', JSON.stringify(allQuestions));
    }

    const allMaterials = JSON.parse(localStorage.getItem('med_materials') || '{}');
    if (allMaterials[oldKey]) {
        allMaterials[newKey] = allMaterials[oldKey];
        delete allMaterials[oldKey];
        localStorage.setItem('med_materials', JSON.stringify(allMaterials));
    }

    const allProgress = JSON.parse(localStorage.getItem('med_progress') || '{}');
    Object.keys(allProgress).forEach(userEmail => {
        if (allProgress[userEmail][oldKey]) {
            allProgress[userEmail][newKey] = allProgress[userEmail][oldKey];
            delete allProgress[userEmail][oldKey];
        }
    });
    localStorage.setItem('med_progress', JSON.stringify(allProgress));
}


// --- INITIALIZATION ---

function migrateDataStructure() {
    // 1. Migrate med_structure
    let periods = JSON.parse(localStorage.getItem('med_structure') || '[]');
    if (periods.length > 0 && typeof periods[0].subjects[0] === 'string') {
        console.log("Migrating med_structure to new format...");
        const newPeriods = periods.map((p: any) => ({
            period: p.period,
            subjects: p.subjects.map((s: string) => ({ name: s, topics: [] }))
        }));
        localStorage.setItem('med_structure', JSON.stringify(newPeriods));
        periods = newPeriods;
        
        // 2. Migrate med_questions and med_materials
        const migrateContent = (storageKey: string) => {
            const allContent = JSON.parse(localStorage.getItem(storageKey) || '{}');
            const newAllContent = { ...allContent };
            let updated = false;
            for (const oldKey in allContent) {
                 // Old key is like "1-anatomia-humana-i"
                const parts = oldKey.split('-');
                if (parts.length > 1 && !/\d/.test(parts[parts.length -1])) { // Simple check for old format
                    const periodNum = parseInt(parts[0]);
                    const period = periods.find((p: Period) => p.period === periodNum);
                    if (period) {
                        const subject = period.subjects.find((s: Subject) => toSubjectKey(period.period, s.name) === oldKey);
                        if (subject) {
                            // Add a general topic
                            const generalTopicName = "Tópicos Gerais";
                            if (!subject.topics.some(t => t.name === generalTopicName)) {
                                subject.topics.push({ name: generalTopicName });
                            }
                            // Create new key and move content
                            const newKey = toTopicKey(period.period, subject.name, generalTopicName);
                            newAllContent[newKey] = allContent[oldKey];
                            delete newAllContent[oldKey];
                            updated = true;
                        }
                    }
                }
            }
             if (updated) {
                 localStorage.setItem(storageKey, JSON.stringify(newAllContent));
                 localStorage.setItem('med_structure', JSON.stringify(periods));
             }
        };

        migrateContent('med_questions');
        migrateContent('med_materials');
        console.log("Migration complete.");
    }
}


function initializeApp() {
    // Seed admin user if not exists
    const users = JSON.parse(localStorage.getItem('med_users') || '{}');
    if (!users[ADMIN_EMAIL]) {
        users[ADMIN_EMAIL] = { name: 'Administrador', password: ADMIN_PASSWORD, status: 'approved', role: 'admin' };
        localStorage.setItem('med_users', JSON.stringify(users));
    }
    // Seed periods data if not exists
    if (!localStorage.getItem('med_structure')) {
        localStorage.setItem('med_structure', JSON.stringify(initialPeriodsData));
    } else {
        migrateDataStructure();
    }
    checkSession();
}

// --- AUTHENTICATION & ADMIN LOGIC ---

function showAuthScreen() {
    allElements.authContainer.classList.remove('hidden');
    allElements.appContainer.classList.add('hidden');
}

function showApp() {
    allElements.authContainer.classList.add('hidden');
    allElements.appContainer.classList.remove('hidden');
    renderPeriodsAndSubjects();
}

function handleLogin(e: Event) {
    e.preventDefault();
    const email = allElements.loginEmailInput.value;
    const password = allElements.loginPasswordInput.value;
    const users = JSON.parse(localStorage.getItem('med_users') || '{}');
    const user = users[email];
    
    if (user && user.password === password) {
        if (user.status !== 'approved') {
            allElements.loginError.textContent = 'Sua conta está aguardando aprovação.';
            return;
        }
        localStorage.setItem('med_session', JSON.stringify({ email, name: user.name, role: user.role }));
        allElements.loginError.classList.add('hidden');
        showApp();
        if (user.role === 'admin') showAdminUI();
    } else {
        allElements.loginError.textContent = 'Email ou senha inválidos.';
        allElements.loginError.classList.remove('hidden');
    }
}

function handleSignup(e: Event) {
    e.preventDefault();
    const name = allElements.signupNameInput.value;
    const email = allElements.signupEmailInput.value;
    const password = allElements.signupPasswordInput.value;
    const users = JSON.parse(localStorage.getItem('med_users') || '{}');

    if (users[email]) {
        allElements.signupError.textContent = 'Este email já está cadastrado.';
        allElements.signupError.classList.remove('hidden');
        return;
    }

    if (!name || !email || !password) {
        allElements.signupError.textContent = 'Todos os campos são obrigatórios.';
        allElements.signupError.classList.remove('hidden');
        return;
    }

    users[email] = { name, password, status: 'pending' };
    localStorage.setItem('med_users', JSON.stringify(users));

    allElements.signupError.textContent = 'Solicitação enviada! Aguarde a aprovação do administrador para fazer login.';
    allElements.signupError.className = 'text-green-700 text-sm text-center';
    allElements.signupError.classList.remove('hidden');
    allElements.signupForm.reset();
}

function handleLogout() {
    localStorage.removeItem('med_session');
    allElements.adminPanel.classList.add('hidden');
    showAuthScreen();
}

function checkSession() {
    const sessionData = localStorage.getItem('med_session');
    if (sessionData) {
        const session = JSON.parse(sessionData);
        showApp();
        if (session.role === 'admin') showAdminUI();
    } else {
        showAuthScreen();
    }
}

// --- ADMIN PANEL ---
function showAdminUI() {
    allElements.adminPanel.classList.remove('hidden');
    setupContentManagement();
}

// --- User Management Modal ---
function openUserManagementModal() {
    allElements.userManagementModal.classList.remove('hidden');
    renderUsersTable();
}

function closeUserManagementModal() {
    allElements.userManagementModal.classList.add('hidden');
}

function renderUsersTable() {
    const users = JSON.parse(localStorage.getItem('med_users') || '{}');
    const session = JSON.parse(localStorage.getItem('med_session') || '{}');
    const currentUserEmail = session.email;

    allElements.usersTableBody.innerHTML = Object.entries(users).map(([email, user]: [string, any]) => {
        const isCurrentUser = email === currentUserEmail;
        return `
            <tr class="bg-white border-b hover:bg-slate-50">
                <td class="px-6 py-4 font-medium text-slate-900">${user.name}</td>
                <td class="px-6 py-4">${email}</td>
                <td class="px-6 py-4">
                    <select class="user-status-select p-1 border-slate-300 rounded" data-email="${email}" ${isCurrentUser ? 'disabled' : ''}>
                        <option value="approved" ${user.status === 'approved' ? 'selected' : ''}>Aprovado</option>
                        <option value="pending" ${user.status === 'pending' ? 'selected' : ''}>Pendente</option>
                    </select>
                </td>
                <td class="px-6 py-4">
                     <select class="user-role-select p-1 border-slate-300 rounded" data-email="${email}" ${isCurrentUser ? 'disabled' : ''}>
                        <option value="user" ${!user.role || user.role === 'user' ? 'selected' : ''}>Usuário</option>
                        <option value="admin" ${user.role === 'admin' ? 'selected' : ''}>Admin</option>
                    </select>
                </td>
                <td class="px-6 py-4">
                    <button class="delete-user-btn text-red-500 hover:text-red-700 font-bold disabled:opacity-50" data-email="${email}" ${isCurrentUser ? 'disabled' : ''}>Deletar</button>
                </td>
            </tr>
        `;
    }).join('');
}

function updateUser(email: string, key: 'status' | 'role', value: string) {
    const users = JSON.parse(localStorage.getItem('med_users') || '{}');
    if (users[email]) {
        users[email][key] = value;
        localStorage.setItem('med_users', JSON.stringify(users));
    }
}

function deleteUser(email: string) {
    if (!confirm(`Tem certeza que deseja deletar o usuário ${email}? Esta ação não pode ser desfeita.`)) return;
    const users = JSON.parse(localStorage.getItem('med_users') || '{}');
    if (users[email]) {
        delete users[email];
        localStorage.setItem('med_users', JSON.stringify(users));
        renderUsersTable();
    }
}


function setupContentManagement() {
    populateAdminSelectors();

    allElements.adminPeriodSelector.addEventListener('change', () => {
        populateAdminSelectors(true, false);
        resetAdminSubjectView();
    });

    allElements.adminSubjectSelector.addEventListener('change', () => {
        populateAdminSelectors(true, true, false);
        const subjectKey = allElements.adminSubjectSelector.value;
        allElements.adminTopicManagement.classList.toggle('hidden', !subjectKey);
        resetAdminTopicView();
    });

    allElements.adminTopicSelector.addEventListener('change', () => {
        const topicKey = allElements.adminTopicSelector.value;
        if (topicKey) {
            allElements.subjectContentManager.classList.remove('hidden');
            handleAdminTabChange('questions');
            renderExistingQuestions(topicKey);
            loadMaterialForAdmin(topicKey);
        } else {
            resetAdminTopicView();
        }
    });

    // Structure Management
    allElements.addPeriodForm.addEventListener('submit', handleAddPeriod);
    allElements.addSubjectForm.addEventListener('submit', handleAddSubject);
    allElements.addTopicForm.addEventListener('submit', handleAddTopic);
    allElements.editPeriodBtn.addEventListener('click', handleEditPeriod);
    allElements.editSubjectBtn.addEventListener('click', handleEditSubject);
    allElements.editTopicBtn.addEventListener('click', handleEditTopic);
    allElements.deletePeriodBtn.addEventListener('click', handleDeletePeriod);
    allElements.deleteSubjectBtn.addEventListener('click', handleDeleteSubject);
    allElements.deleteTopicBtn.addEventListener('click', handleDeleteTopic);

    // Tabs
    allElements.adminTabQuestions.addEventListener('click', () => handleAdminTabChange('questions'));
    allElements.adminTabMaterial.addEventListener('click', () => handleAdminTabChange('material'));

    // Content Forms
    allElements.adminQuestionType.addEventListener('change', () => {
        const type = allElements.adminQuestionType.value;
        allElements.adminMcFields.classList.toggle('hidden', type !== 'Multipla');
        allElements.adminOpenFields.classList.toggle('hidden', type !== 'Aberta');
    });
    allElements.addQuestionForm.addEventListener('submit', handleAddQuestion);
    allElements.materialForm.addEventListener('submit', handleSaveMaterial);
}

function resetAdminSubjectView() {
    allElements.adminTopicManagement.classList.add('hidden');
    resetAdminTopicView();
}

function resetAdminTopicView() {
    allElements.subjectContentManager.classList.add('hidden');
    allElements.existingQuestionsList.innerHTML = '';
    allElements.materialContentInput.value = '';
}

function populateAdminSelectors(updateSubjects = true, updateTopics = true, updatePeriods = true) {
    const periods = getPeriods();
    const currentPeriodVal = allElements.adminPeriodSelector.value;
    const currentSubjectVal = allElements.adminSubjectSelector.value;

    if (updatePeriods) {
        allElements.adminPeriodSelector.innerHTML = '<option value="">Selecione um Período</option>';
        periods.forEach(p => {
            allElements.adminPeriodSelector.innerHTML += `<option value="${p.period}">${p.period}º Período</option>`;
        });
        allElements.adminPeriodSelector.value = currentPeriodVal;
    }

    if (updateSubjects) {
        allElements.adminSubjectSelector.innerHTML = '<option value="">Selecione uma Matéria</option>';
        allElements.adminTopicSelector.innerHTML = '<option value="">Selecione um Tópico</option>'; // Reset topics
        const periodVal = allElements.adminPeriodSelector.value;
        if (periodVal) {
            const periodData = periods.find(p => p.period === parseInt(periodVal));
            if (periodData) {
                periodData.subjects.forEach(subject => {
                    const subjectKey = toSubjectKey(periodData.period, subject.name);
                    allElements.adminSubjectSelector.innerHTML += `<option value="${subjectKey}">${subject.name}</option>`;
                });
            }
        }
        allElements.adminSubjectSelector.value = currentSubjectVal;
    }

    if (updateTopics) {
        allElements.adminTopicSelector.innerHTML = '<option value="">Selecione um Tópico</option>';
        const periodVal = allElements.adminPeriodSelector.value;
        const subjectKey = allElements.adminSubjectSelector.value;
        if (periodVal && subjectKey) {
            const periodData = periods.find(p => p.period === parseInt(periodVal));
            const subjectData = periodData?.subjects.find(s => toSubjectKey(periodData.period, s.name) === subjectKey);
            if (subjectData) {
                subjectData.topics.forEach(topic => {
                    const topicKey = toTopicKey(periodData.period, subjectData.name, topic.name);
                    allElements.adminTopicSelector.innerHTML += `<option value="${topicKey}">${topic.name}</option>`;
                });
            }
        }
    }
}

function handleAddPeriod(e: Event) {
    e.preventDefault();
    const periodNum = parseInt(allElements.newPeriodInput.value);
    if (!periodNum || periodNum < 1) return alert("Por favor, insira um número de período válido.");

    const periods = getPeriods();
    if (periods.some(p => p.period === periodNum)) return alert("Este período já existe.");
    
    periods.push({ period: periodNum, subjects: [] });
    savePeriods(periods);
    allElements.newPeriodInput.value = '';
    allElements.adminPeriodSelector.value = periodNum.toString();
    allElements.adminPeriodSelector.dispatchEvent(new Event('change'));
}

function handleAddSubject(e: Event) {
    e.preventDefault();
    const periodVal = allElements.adminPeriodSelector.value;
    const subjectName = allElements.newSubjectInput.value.trim();

    if (!periodVal) return alert("Selecione um período primeiro.");
    if (!subjectName) return alert("Insira o nome da matéria.");
    
    const periods = getPeriods();
    const period = periods.find(p => p.period === parseInt(periodVal));
    if (period) {
        if (period.subjects.some(s => s.name.toLowerCase() === subjectName.toLowerCase())) return alert("Essa matéria já existe neste período.");
        
        period.subjects.push({ name: subjectName, topics: [] });
        savePeriods(periods);
        allElements.newSubjectInput.value = '';
        populateAdminSelectors(true, false, false); // Repopulate subjects
        allElements.adminSubjectSelector.value = toSubjectKey(period.period, subjectName);
        allElements.adminSubjectSelector.dispatchEvent(new Event('change'));
    }
}

function handleAddTopic(e: Event) {
    e.preventDefault();
    const periodVal = allElements.adminPeriodSelector.value;
    const subjectKey = allElements.adminSubjectSelector.value;
    const topicName = allElements.newTopicInput.value.trim();

    if (!subjectKey) return alert("Selecione uma matéria primeiro.");
    if (!topicName) return alert("Insira o nome do tópico.");

    const periods = getPeriods();
    const period = periods.find(p => p.period === parseInt(periodVal));
    const subject = period?.subjects.find(s => toSubjectKey(period.period, s.name) === subjectKey);

    if (subject) {
        if (subject.topics.some(t => t.name.toLowerCase() === topicName.toLowerCase())) return alert("Esse tópico já existe nesta matéria.");
        
        subject.topics.push({ name: topicName });
        savePeriods(periods);
        allElements.newTopicInput.value = '';
        populateAdminSelectors(false, true, false); // Repopulate topics
        allElements.adminTopicSelector.value = toTopicKey(period!.period, subject.name, topicName);
        allElements.adminTopicSelector.dispatchEvent(new Event('change'));
    }
}

function handleEditPeriod() {
    const periodVal = allElements.adminPeriodSelector.value;
    if (!periodVal) return alert("Por favor, selecione um período para editar.");

    const newPeriodStr = prompt(`Insira o novo número para o ${periodVal}º Período:`, periodVal);
    if (!newPeriodStr) return;

    const newPeriodNum = parseInt(newPeriodStr);
    if (isNaN(newPeriodNum) || newPeriodNum < 1) {
        return alert("Por favor, insira um número de período válido.");
    }
    if (newPeriodNum === parseInt(periodVal)) return;

    const periods = getPeriods();
    if (periods.some(p => p.period === newPeriodNum)) {
        return alert("Este número de período já existe.");
    }

    const periodToEdit = periods.find(p => p.period === parseInt(periodVal));
    if (periodToEdit) {
        const oldPeriodNum = periodToEdit.period;

        // Rename keys for all content
        periodToEdit.subjects.forEach(subject => {
            subject.topics.forEach(topic => {
                const oldTopicKey = toTopicKey(oldPeriodNum, subject.name, topic.name);
                const newTopicKey = toTopicKey(newPeriodNum, subject.name, topic.name);
                renameContentKeys(oldTopicKey, newTopicKey);
            });
        });

        periodToEdit.period = newPeriodNum;
        savePeriods(periods);
        populateAdminSelectors(true, true, true);
        allElements.adminPeriodSelector.value = newPeriodNum.toString();
        allElements.adminPeriodSelector.dispatchEvent(new Event('change'));
    }
}

function handleEditSubject() {
    const periodVal = allElements.adminPeriodSelector.value;
    const subjectKey = allElements.adminSubjectSelector.value;
    const subjectName = allElements.adminSubjectSelector.options[allElements.adminSubjectSelector.selectedIndex]?.text;

    if (!subjectKey) return alert("Por favor, selecione uma matéria para editar.");

    const newSubjectName = prompt(`Insira o novo nome para a matéria "${subjectName}":`, subjectName);

    if (!newSubjectName || newSubjectName.trim() === '' || newSubjectName.trim() === subjectName) {
        return;
    }

    const periods = getPeriods();
    const period = periods.find(p => p.period === parseInt(periodVal));

    if (period) {
        if (period.subjects.some(s => s.name.toLowerCase() === newSubjectName.trim().toLowerCase())) {
            return alert("Uma matéria com este nome já existe neste período.");
        }

        const subjectToEdit = period.subjects.find(s => toSubjectKey(period.period, s.name) === subjectKey);
        if (subjectToEdit) {
            const oldSubjectName = subjectToEdit.name;
            subjectToEdit.name = newSubjectName.trim();

            // Rename keys for all topics within this subject
            subjectToEdit.topics.forEach(topic => {
                const oldTopicKey = toTopicKey(period.period, oldSubjectName, topic.name);
                const newTopicKey = toTopicKey(period.period, subjectToEdit.name, topic.name);
                renameContentKeys(oldTopicKey, newTopicKey);
            });

            savePeriods(periods);
            const newSubjectKey = toSubjectKey(period.period, newSubjectName.trim());
            populateAdminSelectors(true, true, false);
            allElements.adminSubjectSelector.value = newSubjectKey;
            allElements.adminSubjectSelector.dispatchEvent(new Event('change'));
        }
    }
}

function handleEditTopic() {
    const periodVal = allElements.adminPeriodSelector.value;
    const subjectKey = allElements.adminSubjectSelector.value;
    const topicKey = allElements.adminTopicSelector.value;
    const topicName = allElements.adminTopicSelector.options[allElements.adminTopicSelector.selectedIndex]?.text;

    if (!topicKey) return alert("Por favor, selecione um tópico para editar.");

    const newTopicName = prompt(`Insira o novo nome para o tópico "${topicName}":`, topicName);

    if (!newTopicName || newTopicName.trim() === '' || newTopicName.trim() === topicName) {
        return; // Canceled or no change
    }

    const periods = getPeriods();
    const period = periods.find(p => p.period === parseInt(periodVal));
    const subject = period?.subjects.find(s => toSubjectKey(period.period, s.name) === subjectKey);

    if (subject) {
        if (subject.topics.some(t => t.name.toLowerCase() === newTopicName.trim().toLowerCase())) {
            return alert("Um tópico com este nome já existe nesta matéria.");
        }

        const topicToEdit = subject.topics.find(t => toTopicKey(period!.period, subject!.name, t.name) === topicKey);
        if (topicToEdit) {
            topicToEdit.name = newTopicName.trim();

            const newTopicKey = toTopicKey(period!.period, subject.name, newTopicName.trim());
            renameContentKeys(topicKey, newTopicKey);

            savePeriods(periods);
            // Repopulate selectors and re-select
            populateAdminSelectors(false, true, false);
            allElements.adminTopicSelector.value = newTopicKey;
            allElements.adminTopicSelector.dispatchEvent(new Event('change'));
        }
    }
}

function handleDeletePeriod() {
    const periodVal = allElements.adminPeriodSelector.value;
    if (!periodVal || !confirm(`Tem certeza que deseja apagar o ${periodVal}º Período e todo o seu conteúdo? Esta ação não pode ser desfeita.`)) return;

    let periods = getPeriods();
    periods = periods.filter(p => p.period !== parseInt(periodVal));
    savePeriods(periods);
    resetAdminSubjectView();
}

function handleDeleteSubject() {
    const periodVal = allElements.adminPeriodSelector.value;
    const subjectKey = allElements.adminSubjectSelector.value;
    const subjectName = allElements.adminSubjectSelector.options[allElements.adminSubjectSelector.selectedIndex]?.text;

    if (!subjectKey || !confirm(`Tem certeza que deseja apagar a matéria "${subjectName}" e todo o seu conteúdo?`)) return;

    const periods = getPeriods();
    const period = periods.find(p => p.period === parseInt(periodVal));
    if (period) {
        period.subjects = period.subjects.filter(s => toSubjectKey(period.period, s.name) !== subjectKey);
        savePeriods(periods);
        resetAdminSubjectView();
    }
}

function handleDeleteTopic() {
    const periodVal = allElements.adminPeriodSelector.value;
    const subjectKey = allElements.adminSubjectSelector.value;
    const topicKey = allElements.adminTopicSelector.value;
    const topicName = allElements.adminTopicSelector.options[allElements.adminTopicSelector.selectedIndex]?.text;

    if (!topicKey || !confirm(`Tem certeza que deseja apagar o tópico "${topicName}" e todo o seu conteúdo?`)) return;

    const periods = getPeriods();
    const period = periods.find(p => p.period === parseInt(periodVal));
    const subject = period?.subjects.find(s => toSubjectKey(period.period, s.name) === subjectKey);

    if (subject) {
        subject.topics = subject.topics.filter(t => toTopicKey(period.period, subject.name, t.name) !== topicKey);
        const allQuestions = JSON.parse(localStorage.getItem('med_questions') || '{}');
        delete allQuestions[topicKey];
        localStorage.setItem('med_questions', JSON.stringify(allQuestions));
        const allMaterials = JSON.parse(localStorage.getItem('med_materials') || '{}');
        delete allMaterials[topicKey];
        localStorage.setItem('med_materials', JSON.stringify(allMaterials));
        savePeriods(periods);
        resetAdminTopicView();
    }
}

function handleAdminTabChange(tab: 'questions' | 'material') {
    allElements.adminTabQuestions.classList.toggle('active', tab === 'questions');
    allElements.adminTabMaterial.classList.toggle('active', tab === 'material');
    allElements.adminTabContentQuestions.classList.toggle('hidden', tab !== 'questions');
    allElements.adminTabContentMaterial.classList.toggle('hidden', tab !== 'material');
}

function renderExistingQuestions(topicKey: string) {
    const allQuestions = JSON.parse(localStorage.getItem('med_questions') || '{}');
    const topicQuestions = allQuestions[topicKey] || [];
    if (topicQuestions.length === 0) {
        allElements.existingQuestionsList.innerHTML = '<p class="text-slate-500 text-sm p-4">Nenhuma questão cadastrada para este tópico.</p>';
        return;
    }
    allElements.existingQuestionsList.innerHTML = topicQuestions.map((q: Question, index: number) => `
        <div class="bg-white/80 p-2 rounded flex justify-between items-center text-sm">
            <p class="truncate pr-4">${q.q}</p>
            <button data-topic-key="${topicKey}" data-index="${index}" class="delete-question-btn text-red-500 hover:text-red-700 font-bold text-lg">&times;</button>
        </div>
    `).join('');
}

function handleAddQuestion(e: Event) {
    e.preventDefault();
    const topicKey = allElements.adminTopicSelector.value;
    if (!topicKey) return;
    const qText = allElements.adminQuestionQ.value.trim();
    if (!qText) return alert("O enunciado da questão é obrigatório.");

    const newQuestion: Question = allElements.adminQuestionType.value === 'Multipla'
        ? { type: 'Multipla', q: qText, options: { A: allElements.adminOptionA.value.trim(), B: allElements.adminOptionB.value.trim(), C: allElements.adminOptionC.value.trim(), D: allElements.adminOptionD.value.trim() }, correct: allElements.adminCorrectAnswer.value, explanation: allElements.adminExplanation.value.trim() }
        : { type: 'Aberta', q: qText, a: allElements.adminOpenAnswer.value.trim() };

    const allQuestions = JSON.parse(localStorage.getItem('med_questions') || '{}');
    if (!allQuestions[topicKey]) allQuestions[topicKey] = [];
    allQuestions[topicKey].push(newQuestion);
    localStorage.setItem('med_questions', JSON.stringify(allQuestions));

    allElements.addQuestionForm.reset();
    allElements.adminQuestionType.dispatchEvent(new Event('change'));
    renderExistingQuestions(topicKey);
}

function handleDeleteQuestion(topicKey: string, index: number) {
    const allQuestions = JSON.parse(localStorage.getItem('med_questions') || '{}');
    if (allQuestions[topicKey]?.[index]) {
        allQuestions[topicKey].splice(index, 1);
        localStorage.setItem('med_questions', JSON.stringify(allQuestions));
        renderExistingQuestions(topicKey);
    }
}

function loadMaterialForAdmin(topicKey: string) {
    const allMaterials = JSON.parse(localStorage.getItem('med_materials') || '{}');
    allElements.materialContentInput.value = allMaterials[topicKey] || '';
}

function handleSaveMaterial(e: Event) {
    e.preventDefault();
    const topicKey = allElements.adminTopicSelector.value;
    if (!topicKey) return;

    const content = allElements.materialContentInput.value;
    const allMaterials = JSON.parse(localStorage.getItem('med_materials') || '{}');
    allMaterials[topicKey] = content;
    localStorage.setItem('med_materials', JSON.stringify(allMaterials));
    alert("Material salvo com sucesso!");
}

// --- MAIN APP UI & LOGIC ---

function renderPeriodsAndSubjects() {
    const userProgress = getUserProgress();
    const activeTopicKey = currentTopicKey;

    allElements.periodsContainer.innerHTML = getPeriods().map(periodData => `
        <details class="group period-details">
            <summary class="flex justify-between items-center p-3 bg-white rounded-lg cursor-pointer hover:bg-slate-100 transition">
                <span class="font-semibold text-slate-700">${periodData.period}º Período</span>
                <svg class="w-5 h-5 text-slate-500 group-open:rotate-90 transition-transform" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clip-rule="evenodd" /></svg>
            </summary>
            <div class="mt-2 space-y-1 pl-2">
                ${periodData.subjects.map(subject => `
                    <details class="group subject-details">
                        <summary class="flex justify-between items-center p-3 bg-slate-50 rounded-lg cursor-pointer hover:bg-slate-100 transition">
                            <span class="font-medium text-sm text-slate-600">${subject.name}</span>
                             <svg class="w-4 h-4 text-slate-500 group-open:rotate-90 transition-transform" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clip-rule="evenodd" /></svg>
                        </summary>
                        <div class="mt-1 space-y-1 pl-4">
                             ${subject.topics.map(topic => {
                                const topicKey = toTopicKey(periodData.period, subject.name, topic.name);
                                const topicProgress = userProgress[topicKey];
                                let progressHTML = '';
                                if (topicProgress) {
                                    const correct = topicProgress.correct || 0;
                                    const incorrect = topicProgress.incorrect || 0;
                                    const total = correct + incorrect;
                                    if (total > 0) {
                                        const percentage = Math.round((correct / total) * 100);
                                        progressHTML = `
                                            <div class="mt-2">
                                                <div class="flex justify-between items-center mb-1">
                                                    <span class="progress-text text-xs text-slate-500 font-medium">Progresso</span>
                                                    <span class="progress-text text-xs text-slate-600 font-semibold">${percentage}%</span>
                                                </div>
                                                <div class="progress-container w-full bg-slate-200 rounded-full h-1.5">
                                                    <div class="progress-bar-correct h-1.5 rounded-full" style="width: ${percentage}%"></div>
                                                </div>
                                            </div>
                                        `;
                                    }
                                }
                                const isActive = topicKey === activeTopicKey;
                                return `<button class="topic-btn p-3 rounded-lg text-left w-full ${isActive ? 'active' : ''}" data-topic-key="${topicKey}" data-topic-full-name="${subject.name} - ${topic.name}">
                                    <span class="font-medium text-sm">${topic.name}</span>
                                    ${progressHTML}
                                </button>`;
                            }).join('') || '<p class="text-xs text-slate-400 p-2">Nenhum tópico cadastrado.</p>'}
                        </div>
                    </details>
                `).join('')}
            </div>
        </details>
    `).join('');
    
    if (activeTopicKey) {
        const activeButton = allElements.periodsContainer.querySelector(`[data-topic-key="${activeTopicKey}"]`);
        if (activeButton) {
            const subjectDetails = activeButton.closest('.subject-details');
            const periodDetails = activeButton.closest('.period-details');
            if (subjectDetails) (subjectDetails as HTMLDetailsElement).open = true;
            if (periodDetails) (periodDetails as HTMLDetailsElement).open = true;
        }
    }
}

function handleModeChange(mode: 'questions' | 'material') {
    currentMode = mode;
    allElements.questionsModeBtn.classList.toggle('active', mode === 'questions');
    allElements.materialModeBtn.classList.toggle('active', mode === 'material');
    if (currentTopicKey) {
        const topicBtn = allElements.periodsContainer.querySelector(`[data-topic-key="${currentTopicKey}"]`) as HTMLButtonElement;
        if (topicBtn) setTopic(currentTopicKey, topicBtn.dataset.topicFullName || '');
    }
}

function setTopic(topicKey: string, topicFullName: string) {
    currentTopicKey = topicKey;
    allElements.periodsContainer.querySelector('.active')?.classList.remove('active');
    allElements.periodsContainer.querySelector(`[data-topic-key="${topicKey}"]`)?.classList.add('active');

    const session = JSON.parse(localStorage.getItem('med_session') || '{}');
    const isAdmin = session.role === 'admin';

    allElements.welcomeMessage.classList.add('hidden');
    allElements.quizContainer.classList.toggle('hidden', currentMode !== 'questions');
    allElements.materialContainer.classList.toggle('hidden', currentMode !== 'material');
    allElements.editMaterialBtn.classList.add('hidden');

    if (currentMode === 'questions') {
        allElements.quizSubjectTitle.textContent = topicFullName;
        resetQuizArea();
    } else {
        allElements.materialSubjectTitle.textContent = topicFullName;
        displayMaterial(topicKey);
        if (isAdmin) {
            allElements.editMaterialBtn.classList.remove('hidden');
        }
    }
}

function handleEditMaterialClick() {
    if (!currentTopicKey) return;

    if (isEditingMaterial) {
        // SAVE action
        const content = allElements.materialContentEditor.value;
        const allMaterials = JSON.parse(localStorage.getItem('med_materials') || '{}');
        allMaterials[currentTopicKey] = content;
        localStorage.setItem('med_materials', JSON.stringify(allMaterials));
        
        displayMaterial(currentTopicKey); // This will re-render and switch back to view mode
    } else {
        // EDIT action
        isEditingMaterial = true;
        const allMaterials = JSON.parse(localStorage.getItem('med_materials') || '{}');
        const material = allMaterials[currentTopicKey] || '';

        allElements.materialContent.classList.add('hidden');
        allElements.materialContentEditor.value = material;
        allElements.materialContentEditor.classList.remove('hidden');
        allElements.materialContentEditor.focus();

        allElements.editMaterialBtn.textContent = 'Salvar Material';
        allElements.editMaterialBtn.classList.remove('bg-amber-600', 'hover:bg-amber-700');
        allElements.editMaterialBtn.classList.add('bg-blue-600', 'hover:bg-blue-700');
        allElements.cancelEditMaterialBtn.classList.remove('hidden');
    }
}

function handleCancelEditMaterialClick() {
    if (!currentTopicKey) return;
    // Just display the original material, which resets the view
    displayMaterial(currentTopicKey);
}

// Quiz Functions
function resetQuizArea() {
    allElements.questionText.textContent = 'Clique em "Buscar Questão" para começar.';
    allElements.questionText.classList.add('text-slate-500', 'text-center');
    allElements.questionContainer.classList.add('items-center', 'justify-center');
    ['userAnswerSection', 'optionsContainer', 'answerContainer', 'checkBtnContainer'].forEach(id => (allElements as any)[id].classList.add('hidden'));
    allElements.fetchQuestionBtn.disabled = false;
    allElements.userAnswerInput.value = '';
    selectedOption = null;
    answerChecked = false;
    currentQuestionData = null;
}

function fetchQuestion() {
    if (!currentTopicKey) return;
    const allQuestions = JSON.parse(localStorage.getItem('med_questions') || '{}');
    const topicQuestions = allQuestions[currentTopicKey] || [];

    resetQuizAreaForNewQuestion();

    if (topicQuestions.length === 0) {
        allElements.questionText.textContent = "Não há questões cadastradas para este tópico ainda.";
        allElements.questionText.classList.add('text-amber-700');
        allElements.fetchQuestionBtn.disabled = true;
        return;
    }

    const randomIndex = Math.floor(Math.random() * topicQuestions.length);
    displayQuestion(topicQuestions[randomIndex]);
}

function displayQuestion(data: Question) {
    currentQuestionData = data;
    allElements.questionText.innerHTML = marked.parse(data.q);
    allElements.questionText.classList.remove('text-slate-500', 'text-center');
    allElements.questionContainer.classList.remove('items-center', 'justify-center');
    allElements.checkBtnContainer.classList.remove('hidden');
    allElements.checkBtn.disabled = false;

    if (data.type === 'Aberta') {
        allElements.answerTitle.textContent = 'Resposta Esperada:';
        allElements.answerText.innerHTML = marked.parse(data.a || '');
        allElements.userAnswerSection.classList.remove('hidden');
        allElements.optionsContainer.classList.add('hidden');
    } else { // Multipla
        allElements.answerTitle.textContent = 'Explicação:';
        allElements.answerText.innerHTML = marked.parse(data.explanation || '');
        allElements.userAnswerSection.classList.add('hidden');
        allElements.optionsContainer.innerHTML = '';
        if (data.options) {
            Object.entries(data.options).forEach(([key, value]) => {
                const optionBtn = document.createElement('button');
                optionBtn.className = 'option-btn w-full text-left p-4 rounded-lg font-medium transition-all duration-200';
                optionBtn.dataset.option = key;
                optionBtn.innerHTML = `<span class="font-bold mr-2">${key}.</span> ${value}`;
                optionBtn.onclick = () => {
                    if (answerChecked) return;
                    allElements.optionsContainer.querySelector('.selected')?.classList.remove('selected');
                    optionBtn.classList.add('selected');
                    selectedOption = key;
                };
                allElements.optionsContainer.appendChild(optionBtn);
            });
        }
        allElements.optionsContainer.classList.remove('hidden');
    }
}

function checkAnswer() {
    if (!currentQuestionData || !currentTopicKey) return;
    answerChecked = true;
    allElements.checkBtn.disabled = true;

    if (currentQuestionData.type === 'Multipla') {
        if (!selectedOption) {
            alert("Por favor, selecione uma alternativa.");
            answerChecked = false;
            allElements.checkBtn.disabled = false;
            return;
        }
        const correctKey = currentQuestionData.correct;
        const isCorrect = selectedOption === correctKey;

        updateProgress(currentTopicKey, isCorrect);
        renderPeriodsAndSubjects();
        
        document.querySelectorAll('.option-btn').forEach(btn => {
            const b = btn as HTMLButtonElement;
            if (b.dataset.option === correctKey) b.classList.add('correct');
            if (b.dataset.option === selectedOption && b.dataset.option !== correctKey) b.classList.add('incorrect');
            b.disabled = true;
        });
    }
    allElements.answerContainer.classList.remove('hidden');
}

function resetQuizAreaForNewQuestion() {
    allElements.questionText.innerHTML = '<div class="loader"></div>';
    allElements.questionText.classList.remove('text-slate-500', 'text-center');
    allElements.questionContainer.classList.remove('items-center', 'justify-center');
    ['userAnswerSection', 'optionsContainer', 'answerContainer', 'checkBtnContainer'].forEach(id => (allElements as any)[id].classList.add('hidden'));
    allElements.userAnswerInput.value = '';
    selectedOption = null;
    answerChecked = false;
    currentQuestionData = null;
}

// Material Functions
function displayMaterial(topicKey: string) {
    // Reset to view mode
    isEditingMaterial = false;
    allElements.materialContent.classList.remove('hidden');
    allElements.materialContentEditor.classList.add('hidden');
    allElements.cancelEditMaterialBtn.classList.add('hidden');
    allElements.editMaterialBtn.textContent = 'Editar Material';
    allElements.editMaterialBtn.classList.remove('bg-blue-600', 'hover:bg-blue-700');
    allElements.editMaterialBtn.classList.add('bg-amber-600', 'hover:bg-amber-700');

    const allMaterials = JSON.parse(localStorage.getItem('med_materials') || '{}');
    const material = allMaterials[topicKey] || '';
    if (material) {
        allElements.materialContent.innerHTML = marked.parse(material);
    } else {
        allElements.materialContent.innerHTML = '<p class="text-slate-500">Nenhum material teórico foi adicionado para este tópico ainda.</p>';
    }
}

// --- GLOBAL EVENT LISTENERS ---
document.addEventListener('DOMContentLoaded', () => {
    // Auth
    allElements.loginForm.addEventListener('submit', handleLogin);
    allElements.signupForm.addEventListener('submit', handleSignup);
    allElements.logoutBtn.addEventListener('click', handleLogout);
    allElements.showSignupBtn.addEventListener('click', () => {
        allElements.loginForm.classList.add('hidden');
        allElements.signupForm.classList.remove('hidden');
    });
    allElements.showLoginBtn.addEventListener('click', () => {
        allElements.signupForm.classList.add('hidden');
        allElements.loginForm.classList.remove('hidden');
    });

    // Admin
    allElements.manageUsersBtn.addEventListener('click', openUserManagementModal);
    allElements.closeUserModalBtn.addEventListener('click', closeUserManagementModal);
    allElements.materialForm.addEventListener('submit', handleSaveMaterial);
    allElements.usersTableBody.addEventListener('change', e => {
        const target = e.target as HTMLSelectElement;
        const email = target.dataset.email;
        if (!email) return;

        if (target.classList.contains('user-status-select')) {
            updateUser(email, 'status', target.value);
        } else if (target.classList.contains('user-role-select')) {
            updateUser(email, 'role', target.value);
        }
    });
     allElements.usersTableBody.addEventListener('click', e => {
        const target = e.target as HTMLButtonElement;
        if (target.classList.contains('delete-user-btn')) {
            const email = target.dataset.email;
            if (email) deleteUser(email);
        }
    });
    allElements.existingQuestionsList.addEventListener('click', e => {
        const deleteBtn = (e.target as HTMLElement).closest('.delete-question-btn');
        if (deleteBtn instanceof HTMLElement && deleteBtn.dataset.topicKey && deleteBtn.dataset.index) {
            if (confirm('Tem certeza que deseja apagar esta questão?')) {
                handleDeleteQuestion(deleteBtn.dataset.topicKey, parseInt(deleteBtn.dataset.index));
            }
        }
    });

    // App
    allElements.periodsContainer.addEventListener('click', e => {
        const topicButton = (e.target as HTMLElement).closest('.topic-btn');
        if (topicButton instanceof HTMLElement && topicButton.dataset.topicKey && topicButton.dataset.topicFullName) {
            setTopic(topicButton.dataset.topicKey, topicButton.dataset.topicFullName);
        }
    });
    allElements.questionsModeBtn.addEventListener('click', () => handleModeChange('questions'));
    allElements.materialModeBtn.addEventListener('click', () => handleModeChange('material'));
    allElements.fetchQuestionBtn.addEventListener('click', fetchQuestion);
    allElements.checkBtn.addEventListener('click', checkAnswer);
    allElements.editMaterialBtn.addEventListener('click', handleEditMaterialClick);
    allElements.cancelEditMaterialBtn.addEventListener('click', handleCancelEditMaterialClick);
    
    initializeApp();
});