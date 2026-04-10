document.addEventListener('DOMContentLoaded', () => {
    // State Management
    const state = {
        activeSection: 'hero',
        isLoggedIn: false,
        currentUser: null
    };

    // UI Elements
    const navLinks = document.querySelectorAll('.nav-links a');
    const appContent = document.getElementById('app-content');
    const loginBtn = document.getElementById('login-btn');
    const signupBtn = document.getElementById('signup-btn');
    const authModal = document.getElementById('auth-modal');
    const closeModal = document.querySelector('.close-modal');
    const switchToSignup = document.getElementById('switch-to-signup');
    const switchToLogin = document.getElementById('switch-to-login');
    const loginFormContainer = document.getElementById('login-form-container');
    const signupFormContainer = document.getElementById('signup-form-container');

    // Data Store
    const JOBS_DATA = [
        { id: 1, title: 'Software Engineer', company: 'Google', location: 'Mountain View, CA', type: 'Full-time', salary: '$150k - $200k', tags: ['React', 'Node.js', 'Distributed Systems'] },
        { id: 2, title: 'Frontend Developer', company: 'Meta', location: 'Remote', type: 'Contract', salary: '$80 - $120 /hr', tags: ['TypeScript', 'GraphQL', 'A/B Testing'] },
        { id: 3, title: 'Backend Developer', company: 'Amazon', location: 'Seattle, WA', type: 'Full-time', salary: '$140k - $180k', tags: ['Java', 'AWS', 'DynamoDB'] },
        { id: 4, title: 'Data Scientist', company: 'Netflix', location: 'Los Gatos, CA', type: 'Full-time', salary: '$160k - $220k', tags: ['Python', 'PyTorch', 'Big Data'] },
        { id: 5, title: 'SRE', company: 'Uber', location: 'San Francisco, CA', type: 'Full-time', salary: '$130k - $170k', tags: ['Kubernetes', 'Go', 'Infrastructure'] },
        { id: 6, title: 'Product Designer', company: 'Airbnb', location: 'Remote', type: 'Full-time', salary: '$120k - $160k', tags: ['Figma', 'UX Research', 'Prototyping'] }
    ];

    const PREP_CATEGORIES = [
        { id: 'aptitude', title: 'Aptitude', Icon: '📊', items: ['Quantitative', 'Logical Reasoning', 'Verbal Ability'] },
        { id: 'dsa', title: 'DSA', Icon: '💻', items: ['Arrays & Strings', 'LinkedLists', 'Trees & Graphs', 'DP'] },
        { id: 'technical', title: 'Technical', Icon: '⚙️', items: ['Operating Systems', 'DBMS', 'Computer Networks', 'OOPS'] },
        { id: 'hr', title: 'HR Prep', Icon: '🤝', items: ['Behavioral Questions', 'Mock Interviews', 'Salary Negotiation'] }
    ];

    const COMPANIES_DATA = [
        { name: 'Google', pattern: 'Aptitude + DS/ALGO + System Design', rounds: 5, difficulty: 'High' },
        { name: 'Microsoft', pattern: 'Coding + Technical + Design Round', rounds: 4, difficulty: 'High' },
        { name: 'Amazon', pattern: 'Online Test + Multiple Technical', rounds: 4, difficulty: 'Medium-High' },
        { name: 'Goldman Sachs', pattern: 'Maths + Coding + Puzzles', rounds: 3, difficulty: 'High' }
    ];

    const DSA_SHEET = [
        { topic: 'Arrays', problem: 'Two Sum', difficulty: 'Easy', link: '#' },
        { topic: 'Arrays', problem: 'Best Time to Buy and Sell Stock', difficulty: 'Easy', link: '#' },
        { topic: 'LinkedList', problem: 'Reverse LinkedList', difficulty: 'Easy', link: '#' },
        { topic: 'Trees', problem: 'Max Depth of Binary Tree', difficulty: 'Easy', link: '#' },
        { topic: 'DP', problem: 'Climbing Stairs', difficulty: 'Easy', link: '#' },
        { topic: 'Graphs', problem: 'Number of Islands', difficulty: 'Medium', link: '#' }
    ];

    // Navigation Logic
    function navigate(sectionId) {
        state.activeSection = sectionId;
        
        // Update active link
        navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === `#${sectionId}`);
        });

        // Clear and Load content
        const heroSection = document.getElementById('hero');
        if (sectionId === 'hero') {
            heroSection.style.display = 'flex';
            appContent.innerHTML = '';
        } else {
            heroSection.style.display = 'none';
            renderSection(sectionId);
        }

        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function renderSection(id) {
        let content = '';
        switch (id) {
            case 'jobs':
                content = `
                    <section class="section-container">
                        <div class="section-header">
                            <h2>Active Job Opportunities</h2>
                            <p>Handpicked roles from top tech companies.</p>
                        </div>
                        <div class="grid-3">
                            ${JOBS_DATA.map(job => `
                                <div class="card job-card">
                                    <div class="job-header">
                                        <div class="company-info">
                                            <h3>${job.title}</h3>
                                            <p>${job.company} • ${job.location}</p>
                                        </div>
                                        <div class="company-logo-placeholder">${job.company[0]}</div>
                                    </div>
                                    <div class="job-tags">
                                        <span class="tag">${job.type}</span>
                                        ${job.tags.map(t => `<span class="tag">${t}</span>`).join('')}
                                    </div>
                                    <p class="salary">${job.salary}</p>
                                    <button class="btn btn-primary btn-block">Apply Now</button>
                                </div>
                            `).join('')}
                        </div>
                    </section>
                `;
                break;
            case 'prep':
                content = `
                    <section class="section-container">
                        <div class="section-header">
                            <h2>Interview Preparation</h2>
                            <p>Master every aspect of the hiring process.</p>
                        </div>
                        <div class="grid-3">
                            ${PREP_CATEGORIES.map(cat => `
                                <div class="card">
                                    <div style="font-size: 2.5rem; margin-bottom: 1rem;">${cat.Icon}</div>
                                    <h3>${cat.title}</h3>
                                    <ul style="margin: 1rem 0; color: var(--text-muted);">
                                        ${cat.items.map(item => `<li>• ${item}</li>`).join('')}
                                    </ul>
                                    <button class="btn btn-outline btn-block">View Notes</button>
                                </div>
                            `).join('')}
                        </div>
                    </section>
                `;
                break;
            case 'companies':
                content = `
                    <section class="section-container">
                        <div class="section-header">
                            <h2>Company Hiring Guides</h2>
                            <p>Detailed breakdown of recruitment patterns.</p>
                        </div>
                        <div class="grid-3">
                            ${COMPANIES_DATA.map(company => `
                                <div class="card">
                                    <h3>${company.name}</h3>
                                    <div style="margin: 1rem 0;">
                                        <p><strong style="color: var(--primary-light);">Pattern:</strong> ${company.pattern}</p>
                                        <p><strong>Rounds:</strong> ${company.rounds}</p>
                                        <p><strong>Difficulty:</strong> ${company.difficulty}</p>
                                    </div>
                                    <button class="btn btn-secondary btn-block">Read Guide</button>
                                </div>
                            `).join('')}
                        </div>
                    </section>
                `;
                break;
            case 'dsa-sheet':
                content = `
                    <section class="section-container">
                        <div class="section-header">
                            <h2>Ultimate DSA Topic-wise Sheet</h2>
                            <p>Master Data Structures and Algorithms step-by-step.</p>
                        </div>
                        <div class="table-container">
                            <table>
                                <thead>
                                    <tr>
                                        <th>Status</th>
                                        <th>Topic</th>
                                        <th>Problem</th>
                                        <th>Difficulty</th>
                                        <th>Solution</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${DSA_SHEET.map(p => `
                                        <tr>
                                            <td><input type="checkbox"></td>
                                            <td>${p.topic}</td>
                                            <td><a href="${p.link}" style="color: var(--primary-light);">${p.problem}</a></td>
                                            <td><span class="tag" style="${p.difficulty === 'Easy' ? 'background: rgba(16, 185, 129, 0.1); color: #10b981;' : ''}">${p.difficulty}</span></td>
                                            <td><button class="btn btn-secondary" style="padding: 0.3rem 0.8rem; font-size: 0.8rem;">Watch</button></td>
                                        </tr>
                                    `).join('')}
                                </tbody>
                            </table>
                        </div>
                    </section>
                `;
                break;
        }
        appContent.innerHTML = content;
    }

    // Event Listeners
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const target = link.getAttribute('href').substring(1);
            navigate(target);
        });
    });

    // Logo click to home
    document.querySelector('.logo').addEventListener('click', (e) => {
        e.preventDefault();
        navigate('hero');
    });

    // Auth Modal handling
    loginBtn.addEventListener('click', () => {
        authModal.classList.add('active');
        loginFormContainer.classList.remove('hidden');
        signupFormContainer.classList.add('hidden');
    });

    signupBtn.addEventListener('click', () => {
        authModal.classList.add('active');
        signupFormContainer.classList.remove('hidden');
        loginFormContainer.classList.add('hidden');
    });

    closeModal.addEventListener('click', () => {
        authModal.classList.remove('active');
    });

    window.addEventListener('click', (e) => {
        if (e.target === authModal) {
            authModal.classList.remove('active');
        }
    });

    switchToSignup.addEventListener('click', (e) => {
        e.preventDefault();
        loginFormContainer.classList.add('hidden');
        signupFormContainer.classList.remove('hidden');
    });

    switchToLogin.addEventListener('click', (e) => {
        e.preventDefault();
        signupFormContainer.classList.add('hidden');
        loginFormContainer.classList.remove('hidden');
    });

    // Form Submissions (Mock)
    document.getElementById('login-form').addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Logged in successfully!');
        authModal.classList.remove('active');
        loginBtn.textContent = 'Profile';
        signupBtn.style.display = 'none';
    });

    document.getElementById('signup-form').addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Account created! Please log in.');
        switchToLogin.click();
    });

    // Hero buttons handling
    document.querySelector('.hero-actions .btn-primary').addEventListener('click', (e) => {
        e.preventDefault();
        navigate('jobs');
    });

    document.querySelector('.hero-actions .btn-outline').addEventListener('click', (e) => {
        e.preventDefault();
        navigate('dsa-sheet');
    });
});
