// -- 1. JOB DATA STRUCTURE (Total 21 Jobs in a single array) --
const jobData = [
    {
        id: 1,
        title: "Graduate Engineer Trainee (GET)",
        company: "Innovate Motors Ltd.",
        location: "Chennai, India",
        category: "office",
        salary: "₹4.5 LPA",
        image: "get.png", // NOTE: Ensure this image file exists in your folder
        details: "Training program focused on automotive R&D and manufacturing."
    },
    {
        id: 2,
        title: "Junior Data Analyst",
        company: "Statix Consulting",
        location: "Bengaluru, India",
        category: "office",
        salary: "₹3.8 LPA",
        image: "data.png",
        details: "Analyze large datasets and present key business insights. Requires Excel/SQL."
    },
    {
        id: 3,
        title: "Technical Content Writer",
        company: "WriteStream Technologies",
        location: "Remote",
        category: "wfh",
        salary: "₹3.2 LPA",
        image: "techni.png",
        details: "Create documentation, tutorials, and blog posts for tech products."
    },
    {
        id: 4,
        title: "Frontend Developer Intern",
        company: "WebCrafters Studio",
        location: "Work From Home",
        category: "wfh",
        salary: "₹20,000/mo Stipend",
        image: "frontend.png",
        details: "Contribute to live web projects using React and basic HTML/CSS/JS."
    },
    {
        id: 5,
        title: "Customer Support Executive",
        company: "Global Services Hub",
        location: "Pune, India",
        category: "office",
        salary: "₹2.5 LPA",
        image: "customer.png",
        details: "Handle customer queries via phone and email. Excellent communication required."
    },
    {
        id: 6,
        title: "Social Media Marketing Fresher",
        company: "TrendSetter Agency",
        location: "Remote",
        category: "wfh",
        salary: "₹2.8 LPA",
        image: "social.png",
        details: "Manage and grow client social media presence (Instagram, LinkedIn)."
    },
    {
        id: 7,
        title: "UI/UX Designer Trainee",
        company: "DesignFlow Labs",
        location: "Hyderabad, India",
        category: "office",
        salary: "₹3.5 LPA",
        image: "ui.png",
        details: "Assist in designing user interfaces and creating wireframes in Figma."
    },
    {
        id: 8,
        title: "Data Entry Operator (Night Shift)",
        company: "Speedy Data Inc.",
        location: "Remote",
        category: "wfh",
        salary: "₹2.0 LPA",
        image: "data entry.png",
        details: "Fast and accurate data input. Must be comfortable with night shift hours."
    },
    {
        id: 9,
        title: "Junior HR Recruiter",
        company: "PeopleConnect Group",
        location: "Mumbai, India",
        category: "office",
        salary: "₹3.0 LPA",
        image: "jr hr.png",
        details: "Source, screen, and schedule candidates for various technical roles."
    },
    {
        id: 10,
        title: "Remote Sales Development Rep",
        company: "GrowFast Solutions",
        location: "Work From Home",
        category: "wfh",
        salary: "₹4.0 LPA + Commission",
        image: "remote sales.png",
        details: "Lead generation and qualification via email and cold calling."
    },
    {
        id: 11,
        title: "Full-Stack Developer Intern",
        company: "Nexus Software",
        location: "Bengaluru, India",
        category: "office",
        salary: "₹25,000/mo Stipend",
        image: "full stack.png",
        details: "Work on both frontend and backend development (MERN stack). High learning curve."
    },
    {
        id: 12,
        title: "Executive Assistant",
        company: "Corporate Central",
        location: "New Delhi, India",
        category: "office",
        salary: "₹3.0 LPA",
        image: "executive.png",
        details: "Manage scheduling, travel, and administrative tasks for senior management."
    },
    {
        id: 13,
        title: "Python Development Trainee",
        company: "CodeCore India",
        location: "Remote",
        category: "wfh",
        salary: "₹3.6 LPA",
        image: "python.png",
        details: "Focus on learning Django/Flask and building API services."
    },
    {
        id: 14,
        title: "Financial Planning Associate",
        company: "Wealth Builders",
        location: "Mumbai, India",
        category: "office",
        salary: "₹4.2 LPA",
        image: "finance.png",
        details: "Assist clients with budgeting and investment portfolio management."
    },
    {
        id: 15,
        title: "BPO/Call Center Agent",
        company: "TeleCom Connect",
        location: "Work From Home",
        category: "wfh",
        salary: "₹2.2 LPA",
        image: "customerservice.png",
        details: "Inbound and outbound customer service calls. Hindi and English required."
    },
    // -- NON-TECH ROLES (category: nontech) --
    {
        id: 16,
        title: "Accounts Executive Trainee",
        company: "QuickBooks Finance",
        location: "Pune, India",
        category: "nontech",
        salary: "₹3.5 LPA",
        image: "acc.png",
        details: "Handle daily bookkeeping, ledger maintenance, and GST compliance. Commerce background preferred."
    },
    {
        id: 17,
        title: "Social Media Marketing Intern",
        company: "BrandSphere Digital",
        location: "Work From Home",
        category: "nontech",
        salary: "₹15,000/mo Stipend",
        image: "social media.png",
        details: "Assist in content scheduling, campaign execution, and performance tracking across platforms."
    },
    {
        id: 18,
        title: "HR Talent Acquisition Assistant",
        company: "HirePro Consultants",
        location: "Mumbai, India",
        category: "nontech",
        salary: "₹2.8 LPA",
        image: "hr.png",
        details: "Screening resumes, coordinating interviews, and maintaining candidate database."
    },
    // -- GOVERNMENT/PSU ROLES (category: gov) --
    {
        id: 19,
        title: "PSU Management Trainee (Finance)",
        company: "PowerGrid Corporation (PGCIL)",
        location: "New Delhi, India",
        category: "gov",
        salary: "₹5.0 LPA",
        image: "psu.png",
        details: "Entry-level executive role focusing on financial reporting and budget control. Requires CA/MBA (Fin)."
    },
    {
        id: 20,
        title: "IBPS Clerk - Exam Notification",
        company: "Public Sector Banks",
        location: "All India",
        category: "gov",
        salary: "₹3.8 LPA (Approx.)",
        image: "ibps.png",
        details: "Latest notification for Clerk Common Recruitment Process (CRP) Exam for various banks."
    },
    {
        id: 21,
        title: "Junior Secretariat Assistant (JSA)",
        company: "Staff Selection Commission (SSC)",
        location: "Various Ministries",
        category: "gov",
        salary: "₹3.2 LPA (Approx.)",
        image: "acc.png",
        details: "Central government clerical post recruitment via SSC CHSL exam. Any graduate is eligible."
    }
];

// Get container
const jobContainer = document.getElementById('job-container');

// -- 2. FUNCTION TO RENDER JOB CARDS (UPDATED: Added data-category attribute and approx-salary class) --
function renderJobs(jobsToRender) {
    jobContainer.innerHTML = ''; // Clear previous jobs
    jobsToRender.forEach(job => {
        const jobCard = document.createElement('div');
        jobCard.classList.add('job-card');
        // KEY UPDATE: Add data-category attribute for CSS targeting
        jobCard.setAttribute('data-category', job.category);
        // FIXED: Create salary span and add 'approx-salary' class if needed
        const salaryText = `₹ ${job.salary}`;
        const isApprox = job.salary.includes('Approx.');
        const salarySpan = `<span class="salary-tag ${isApprox ? 'approx-salary' : ''}">${salaryText}</span>`;
        jobCard.innerHTML = `
            <div class="company-info">
                <img src="${job.image}" alt="${job.company} logo" class="company-logo">
                <div>
                    <h3>${job.title}</h3>
                    <p>${job.company}</p>
                </div>
            </div>
            <div class="job-meta">
                <span class="location-tag">${job.location}</span>
                ${salarySpan}
            </div>
            <p class="job-details">${job.details}</p>
            <button class="apply-btn" onclick="goToApplyPage(${job.id})">Apply Now</button>
        `;
        jobContainer.appendChild(jobCard);
    });
}

// -- 3. TAB SWITCHING LOGIC --
function filterJobsByCategory(category) {
    let filteredJobs = [];
    if (category === 'latest') {
        filteredJobs = jobData;
    } else {
        filteredJobs = jobData.filter(job => job.category === category);
    }
    renderJobs(filteredJobs);
}

const tabButtons = document.querySelectorAll('.tab-btn');
tabButtons.forEach(button => {
    button.addEventListener('click', function() {
        tabButtons.forEach(btn => btn.classList.remove('active'));
        this.classList.add('active');
        const category = this.getAttribute('data-category');
        filterJobsByCategory(category);
    });
});

// -- 4. SEARCH FUNCTIONALITY --
const searchInput = document.getElementById('job-search');
searchInput.addEventListener('input', function() {
    const searchTerm = this.value.toLowerCase();
    const activeTab = document.querySelector('.tab-btn.active');
    const activeCategory = activeTab ? activeTab.getAttribute('data-category') : 'latest'; // Fallback fix
    let jobsToSearch = [];
    if (activeCategory === 'latest') {
        jobsToSearch = jobData;
    } else {
        jobsToSearch = jobData.filter(job => job.category === activeCategory);
    }
    const filteredJobs = jobsToSearch.filter(job =>
        job.title.toLowerCase().includes(searchTerm) ||
        job.company.toLowerCase().includes(searchTerm) ||
        job.location.toLowerCase().includes(searchTerm)
    );
    renderJobs(filteredJobs);
});

// -- 5. REDIRECT FOR APPLY NOW --
function goToApplyPage(jobId) {
    window.location.href = `apply.html?jobid=${jobId}`;
}

// -- NEW: LOGOUT FUNCTION --
function logout() {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('currentUser');
    alert('Logged out successfully!');
    window.location.href = 'auth.html';
}

// -- INITIAL LOAD (Login check first, then render if logged in) --
document.addEventListener('DOMContentLoaded', () => {
    // FIXED: Check login status here before rendering
    if (!localStorage.getItem('isLoggedIn')) {
        window.location.href = 'auth.html';
        return; // Prevent further execution
    }
    filterJobsByCategory('latest');
});