// Small client-side interactions and form handlers
// Populate any footer year placeholders (ids starting with "year")
document.querySelectorAll('[id^="year"]').forEach(el => el.textContent = new Date().getFullYear());

function openWhatsApp(button) {
    const businessNumber = '919511718139'; 
    const message = `Hello Harsh Academy, I am interested in your courses.`;
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${businessNumber}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
}

// Vehicle models map for dynamic model dropdowns
const MODEL_MAP = {
  sedan: ["Maruti Suzuki Dzire", "Maruti Suzuki Ciaz", "Honda City", "Honda Amaze", "Toyota Altis"],
  hatch: ["Maruti WagonR", "Maruti Swift", "Maruti Baleno", "Maruti Celerio"],
  suv: ["Hyundai Creta", "Tata Nexon", "Mahindra XUV700", "Mahindra Scorpio", "Toyota Fortuner", "Kia Carens", "Maruti Ertiga"],
  mpv: ["Toyota Innova", "Innova Crysta", "Innova Hycross", "Maruti Ertiga"],
  tempo: ["Tempo Traveller (12 seater)", "Tempo Traveller (15 seater)", "Tempo Traveller (17 seater)", "Tempo Traveller (20 seater)", "Tempo Traveller (26 seater)"],
  coach: ["27 Seater", "35 Seater", "45 Seater", "52 Seater", "65 Seater"]
};

function populateModels(modelSelect, category){
  if(!modelSelect) return;
  modelSelect.innerHTML = '<option value="">-- Select model --</option>';
  const list = MODEL_MAP[category] || [];
  list.forEach(m=>{
    const opt = document.createElement('option');
    opt.value = m; opt.textContent = m; modelSelect.appendChild(opt);
  });
}

function escapeHtml(str){
  return String(str).replace(/[&<>"']/g, function(m){
    return {"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[m];
  });
}

// Wire up category -> model on page load for any model select present
document.addEventListener('DOMContentLoaded', ()=>{
  document.querySelectorAll('select[id="category"]').forEach(catSel=>{
    const modelSel = document.getElementById('model');
    // Populate initial if value present
    if(catSel.value) populateModels(modelSel, catSel.value);
    catSel.addEventListener('change', e=> populateModels(modelSel, e.target.value));
  });
});

// Helper: open console and run:
// JSON.parse(localStorage.getItem('bookings')) to view demo bookings

const navToggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.nav');

if (navToggle) {
  navToggle.addEventListener('click', () => {
    nav.classList.toggle('nav-open');
    navToggle.classList.toggle('nav-open');
  });

  // Close nav when a link is clicked (Mobile UX)
  document.querySelectorAll('.nav a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('nav-open');
      navToggle.classList.remove('nav-open');
    });
  });
}

// Theme Switcher Logic
document.addEventListener('DOMContentLoaded', () => {
  const themeBtn = document.getElementById('theme-toggle');
  const body = document.body;
  // Available themes: 'theme-professional' (default in HTML), '' (Light/Root), 'theme-elegant'
  const themes = ['theme-professional', '', 'theme-elegant'];

  // Apply saved theme on load
  const savedTheme = localStorage.getItem('site_theme');
  if (savedTheme !== null) {
    body.classList.remove('theme-professional', 'theme-elegant');
    if (savedTheme) body.classList.add(savedTheme);
  }

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      let currentTheme = '';
      if (body.classList.contains('theme-professional')) currentTheme = 'theme-professional';
      else if (body.classList.contains('theme-elegant')) currentTheme = 'theme-elegant';

      const nextIndex = (themes.indexOf(currentTheme) + 1) % themes.length;
      const nextTheme = themes[nextIndex];

      body.classList.remove('theme-professional', 'theme-elegant');
      if (nextTheme) body.classList.add(nextTheme);

      localStorage.setItem('site_theme', nextTheme);
    });
  }
});

// Login/Register Tab Switcher
function switchTab(tabName) {
  // Hide all forms
  document.querySelectorAll('.auth-form').forEach(form => form.classList.remove('active'));
  // Deactivate all tabs
  document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
  
  // Show selected form
  document.getElementById(tabName + '-form').classList.add('active');
  // Activate selected tab
  const activeBtn = Array.from(document.querySelectorAll('.tab-btn')).find(btn => btn.textContent.toLowerCase().includes(tabName.replace('register', 'new student')));
  if(activeBtn) activeBtn.classList.add('active');
}

// Expert Slider Logic
let currentExpertSlide = 0;
function moveExpertSlide(direction) {
  const slides = document.querySelectorAll('.expert-slide');
  if (slides.length === 0) return;

  // Hide current
  slides[currentExpertSlide].classList.remove('active');

  // Calculate next index
  currentExpertSlide = (currentExpertSlide + direction + slides.length) % slides.length;

  // Show next
  slides[currentExpertSlide].classList.add('active');
}

/* --- ADMIN PANEL LOGIC --- */

// Initial Data Seeding (if empty)
const defaultCourses = [
    { id: 1, name: 'ADCA', duration: '12 Months', fees: 12000 },
    { id: 2, name: 'CCC', duration: '3 Months', fees: 3500 },
    { id: 3, name: 'Tally Prime', duration: '3 Months', fees: 4500 }
];

const defaultStudents = [
    { id: 101, email: 'rup101@example.com', password: '123', name: 'Rupendra Singh', mobile: '7020815695', course: 'ADCA', batch: 'Morning', totalFees: 12000, paidFees: 5000, status: 'Active', franchiseId: 'FR-NGP-01' },
    { id: 102, email: 'amit102@example.com', password: '123', name: 'Amit Sharma', mobile: '9876543210', course: 'CCC', batch: 'Evening', totalFees: 3500, paidFees: 3500, status: 'Active', franchiseId: 'FR-NGP-01' }
];

const defaultMaterials = [
    { id: 1, title: 'Computer Basics PDF', type: 'PDF', course: 'ADCA', date: '2026-01-20' }
];

const defaultFranchises = [
    { id: 1, centerName: 'Harsh Academy - Nagpur', ownerName: 'Rupendra Singh', mobile: '9511718139', location: 'Nagpur', status: 'Active' },
    { id: 2, centerName: 'Tech Institute - Pune', ownerName: 'Amit Kumar', mobile: '9876543210', location: 'Pune', status: 'Pending' }
];

const defaultAttendance = [
    { studentId: 101, date: new Date().toISOString().split('T')[0], status: 'Present' }
];

const defaultExams = [];
const defaultSubmissions = [];
const defaultTickets = [];
const defaultCertificates = [];
const defaultTranscripts = [
    // Demo Transcript
    { 
        id: 1, studentId: 101, course: 'ADCA', 
        subjects: { theory: 85, practical: 90, viva: 45 },
        totalMarks: 220, maxMarks: 250, percentage: 88,
        grade: 'A+', remarks: 'Excellent Performance', 
        status: 'Published', date: '2026-02-01' 
    }
];
const defaultIdCards = [
    // Demo ID Card
    { id: 1, studentId: 101, validTill: '2026-12-31', status: 'Active', photo: 'https://via.placeholder.com/150' }
];

// Load Data
function getAdminData() {
    return {
        students: JSON.parse(localStorage.getItem('admin_students')) || defaultStudents,
        courses: JSON.parse(localStorage.getItem('admin_courses')) || defaultCourses,
        materials: JSON.parse(localStorage.getItem('admin_materials')) || defaultMaterials,
        franchises: JSON.parse(localStorage.getItem('admin_franchises')) || defaultFranchises,
        attendance: JSON.parse(localStorage.getItem('admin_attendance')) || defaultAttendance,
        exams: JSON.parse(localStorage.getItem('admin_exams')) || defaultExams,
        submissions: JSON.parse(localStorage.getItem('admin_submissions')) || defaultSubmissions,
        tickets: JSON.parse(localStorage.getItem('admin_tickets')) || defaultTickets,
        certificates: JSON.parse(localStorage.getItem('admin_certificates')) || defaultCertificates,
        transcripts: JSON.parse(localStorage.getItem('admin_transcripts')) || defaultTranscripts,
        idCards: JSON.parse(localStorage.getItem('admin_idcards')) || defaultIdCards
    };
}

function saveAdminData(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
    renderAdminUI(); // Refresh UI
}

// Render UI
function renderAdminUI() {
    const data = getAdminData();
    
    // 1. Update Stats
    const totalFees = data.students.reduce((acc, curr) => acc + parseInt(curr.paidFees || 0), 0);
    if(document.getElementById('stat-total-students')) {
        document.getElementById('stat-total-students').textContent = data.students.length;
        document.getElementById('stat-active-courses').textContent = data.courses.length;
        document.getElementById('stat-total-fees').textContent = '₹' + totalFees.toLocaleString();
    }

    // 2. Render Students Table
    const studentTable = document.getElementById('students-table-body');
    if(studentTable) {
        studentTable.innerHTML = '';
        data.students.forEach(s => {
            const row = `
                <tr>
                    <td><strong>#${s.id}</strong></td>
                    <td><div style="font-weight:600;">${s.name}</div><small style="color:var(--text-muted)">${s.mobile}</small></td>
                    <td>${s.course}<br><small style="color:var(--text-muted)">${s.batch}</small></td>
                    <td>
                        <span style="color: #2ecc71">₹${s.paidFees}</span> / ₹${s.totalFees}
                    </td>
                    <td><span style="padding: 0.35rem 0.8rem; border-radius: 50px; font-size: 0.85rem; font-weight: 600; background: ${s.status === 'Active' ? 'rgba(46, 204, 113, 0.15)' : 'rgba(241, 196, 15, 0.15)'}; color: ${s.status === 'Active' ? '#2ecc71' : '#f1c40f'};">${s.status}</span></td>
                    <td>
                        <button class="btn-secondary" onclick="deleteStudent(${s.id})" style="padding: 0.2rem 0.5rem; font-size: 0.8rem; color: #e74c3c; border-color: #e74c3c;">Delete</button>
                    </td>
                </tr>
            `;
            studentTable.innerHTML += row;
        });
    }

    // 2.5 Render Franchise Table
    const franchiseTable = document.getElementById('franchise-table-body');
    if(franchiseTable) {
        franchiseTable.innerHTML = '';
        data.franchises.forEach(f => {
            let statusColor = '#2ecc71'; // Active
            let statusBg = 'rgba(46, 204, 113, 0.15)';
            if(f.status === 'Inactive') { statusColor = '#95a5a6'; statusBg = 'rgba(149, 165, 166, 0.15)'; }
            if(f.status === 'Pending') { statusColor = '#f1c40f'; statusBg = 'rgba(241, 196, 15, 0.15)'; }
            if(f.status === 'Blocked') { statusColor = '#e74c3c'; statusBg = 'rgba(231, 76, 60, 0.15)'; }

            const row = `
                <tr>
                    <td><strong>#${f.id}</strong></td>
                    <td><div style="font-weight:600;">${f.centerName}</div></td>
                    <td>${f.ownerName}<br><small style="color:var(--text-muted)">${f.mobile}</small></td>
                    <td>${f.location}</td>
                    <td><span style="padding: 0.35rem 0.8rem; border-radius: 50px; font-size: 0.85rem; font-weight: 600; background: ${statusBg}; color: ${statusColor};">${f.status}</span></td>
                    <td>
                        <button class="btn-secondary" onclick="editFranchise(${f.id})" style="padding: 0.2rem 0.5rem; font-size: 0.8rem; margin-right: 0.5rem;">Edit</button>
                        <button class="btn-secondary" onclick="deleteFranchise(${f.id})" style="padding: 0.2rem 0.5rem; font-size: 0.8rem; color: #e74c3c; border-color: #e74c3c;">Delete</button>
                    </td>
                </tr>
            `;
            franchiseTable.innerHTML += row;
        });
    }

    // 3. Render Courses List
    const courseList = document.getElementById('courses-list');
    if(courseList) {
        courseList.innerHTML = '';
        data.courses.forEach(c => {
            courseList.innerHTML += `
                <div class="stat-card" style="display: block;">
                    <h4 style="color: var(--heading); margin-bottom: 0.5rem; font-size: 1.2rem;">${c.name}</h4>
                    <p style="color: var(--text-muted); margin-bottom: 1rem; font-size: 0.95rem;"><i class="far fa-clock"></i> ${c.duration}</p>
                    <div style="font-weight: bold; color: var(--primary); font-size: 1.1rem;">₹${c.fees}</div>
                </div>
            `;
        });
    }

    // 4. Render Materials
    const matList = document.getElementById('materials-list');
    if(matList) {
        matList.innerHTML = '';
        data.materials.forEach(m => {
            let icon = 'fa-file-alt';
            if(m.type === 'Video') icon = 'fa-video';
            matList.innerHTML += `
                <div class="stat-card" style="padding: 1rem; gap: 1rem; justify-content: flex-start;">
                    <div style="width: 45px; height: 45px; background: rgba(212, 175, 55, 0.1); border-radius: 10px; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
                        <i class="fas ${icon}" style="color: var(--primary); font-size: 1.2rem;"></i>
                    </div>
                    <div>
                        <h5 style="margin: 0 0 0.25rem 0; color: var(--heading); font-size: 1rem;">${m.title}</h5>
                        <small style="color: var(--text-muted); display: block;">${m.course} • ${m.date}</small>
                    </div>
                </div>
            `;
        });
    }

    // 5. Populate Select Dropdowns
    const courseSelects = document.querySelectorAll('#sCourse, #mCourse, #attCourse');
    courseSelects.forEach(select => {
        if(select && select.options.length <= 1) {
            select.innerHTML = '<option value="">Select Course</option>';
            data.courses.forEach(c => {
                const opt = document.createElement('option');
                opt.value = c.name;
                opt.textContent = c.name;
                select.appendChild(opt);
            });
        }
    });

    // 6. Set Default Date for Attendance
    const attDate = document.getElementById('attDate');
    if(attDate && !attDate.value) {
        attDate.value = new Date().toISOString().split('T')[0];
    }

    // 7. Populate Student Dropdown on Course Change (Admin Attendance)
    const attCourseSelect = document.getElementById('attCourse');
    const attStudentSelect = document.getElementById('attStudent');
    
    if(attCourseSelect && attStudentSelect) {
        attCourseSelect.addEventListener('change', (e) => {
            const selectedCourse = e.target.value;
            attStudentSelect.innerHTML = '<option value="">All Students</option>';
            
            const students = data.students.filter(s => s.course === selectedCourse && s.status === 'Active');
            students.forEach(s => {
                const opt = document.createElement('option');
                opt.value = s.id;
                opt.textContent = `${s.name} (ID: ${s.id})`;
                attStudentSelect.appendChild(opt);
            });
        });
    }

    // 8. Render MQS Exams (Admin)
    renderMqsExamList('admin');
    renderMqsApprovals();

    // Populate Exam Course Dropdown
    const examCourseSelect = document.getElementById('examCourse');
    if(examCourseSelect) {
        examCourseSelect.innerHTML = '<option value="">Select Course</option>';
        data.courses.forEach(c => { examCourseSelect.innerHTML += `<option value="${c.name}">${c.name}</option>`; });
    }

    // 9. Render Fees Table
    const feesTable = document.getElementById('fees-table-body');
    if(feesTable) {
        feesTable.innerHTML = '';
        data.students.forEach(s => {
            const pending = s.totalFees - s.paidFees;
            const status = pending <= 0 ? 'Paid' : 'Pending';
            const statusColor = pending <= 0 ? '#2ecc71' : '#e74c3c';
            feesTable.innerHTML += `
                <tr>
                    <td>${s.name}</td><td>${s.course}</td><td>₹${s.totalFees}</td>
                    <td style="color: #2ecc71;">₹${s.paidFees}</td><td style="color: #e74c3c;">₹${pending}</td>
                    <td><span style="color: ${statusColor}; font-weight: bold;">${status}</span></td>
                </tr>
            `;
        });
    }

    // 10. Render Support Tickets
    const supportTable = document.getElementById('support-table-body');
    if(supportTable) {
        supportTable.innerHTML = '';
        data.tickets.forEach(t => {
            supportTable.innerHTML += `
                <tr>
                    <td>#${t.id}</td><td>${t.subject}</td><td>${t.from}</td>
                    <td><span class="att-status-badge" style="background: rgba(241, 196, 15, 0.15); color: #f1c40f;">${t.status}</span></td>
                    <td><button class="btn-secondary" style="padding: 0.2rem 0.5rem; font-size: 0.8rem;">Resolve</button></td>
                </tr>
            `;
        });
    }

    // 11. Render Transcripts & ID Cards (Admin)
    renderTranscriptManagement('admin');
    renderIdCardManagement('admin');
}

// Login Logic (Handles Student, Franchise, Admin logins)
document.addEventListener('DOMContentLoaded', () => {
    const loginForms = {
        student: document.getElementById('student-form'),
        franchise: document.getElementById('franchise-form'),
        admin: document.getElementById('admin-form')
    };

    // Student Login
    if(loginForms.student) {
        loginForms.student.addEventListener('submit', (e) => {
            e.preventDefault();
            const inputs = e.target.querySelectorAll('input');
            const user = inputs[0].value;
            const pass = inputs[1].value;
            
            const data = getAdminData();
            // Check email or mobile
            const student = data.students.find(s => (s.email === user || s.mobile === user) && s.password === pass);
            
            if(student) {
                localStorage.setItem('currentUser', JSON.stringify(student));
                window.location.href = 'dashboard.html';
            } else {
                alert('Invalid Credentials. Please contact your center admin.');
            }
        });
    }

    // Franchise Login (Demo)
    if(loginForms.franchise) {
        loginForms.franchise.addEventListener('submit', (e) => {
            e.preventDefault();
            window.location.href = 'franchise.html';
        });
    }

    // Admin Login (Demo)
    if(loginForms.admin) {
        loginForms.admin.addEventListener('submit', (e) => {
            e.preventDefault();
            window.location.href = 'admin.html';
        });
    }
});

// Admin Navigation Logic
document.addEventListener('DOMContentLoaded', () => {
    // Initialize Admin UI if on admin page
    if(document.querySelector('.admin-section')) {
        renderAdminUI();

        // Navigation Tabs
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                // Remove active class from all links and sections
                document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
                document.querySelectorAll('.admin-section').forEach(s => s.classList.remove('active'));

                // Add active to clicked
                e.currentTarget.classList.add('active');
                const targetId = e.currentTarget.getAttribute('data-target');
                document.getElementById(targetId).classList.add('active');
            });
        });

        // Form Submissions
        document.getElementById('addStudentForm')?.addEventListener('submit', (e) => {
            e.preventDefault();

            const newStudent = {
                id: Date.now(),
                name: document.getElementById('sName').value,
                mobile: document.getElementById('sMobile').value,
                email: document.getElementById('sEmail').value,
                password: document.getElementById('sPassword').value,
                course: document.getElementById('sCourse').value,
                batch: document.getElementById('sBatch').value,
                totalFees: document.getElementById('sTotalFees').value,
                paidFees: document.getElementById('sPaidFees').value,
                status: document.getElementById('sStatus').value,
                createdBy: 'Admin'
            };
            const data = getAdminData();
            data.students.push(newStudent);
            saveAdminData('admin_students', data.students);
            closeModal('studentModal');
            e.target.reset();
            alert(`Student Created Successfully!`);
        });

        document.getElementById('addFranchiseForm')?.addEventListener('submit', (e) => {
            e.preventDefault();
            const data = getAdminData();
            const id = document.getElementById('franchiseId').value;
            
            const franchiseData = {
                id: id ? parseInt(id) : Date.now(),
                centerName: document.getElementById('fCenterName').value,
                ownerName: document.getElementById('fOwnerName').value,
                mobile: document.getElementById('fMobile').value,
                location: document.getElementById('fLocation').value,
                status: document.getElementById('fStatus').value
            };

            if(id) {
                // Edit existing
                const index = data.franchises.findIndex(f => f.id == id);
                if(index !== -1) data.franchises[index] = franchiseData;
            } else {
                // Add new
                data.franchises.push(franchiseData);
            }
            saveAdminData('admin_franchises', data.franchises);
            closeModal('franchiseModal');
            e.target.reset();
        });

        document.getElementById('addCourseForm')?.addEventListener('submit', (e) => {
            e.preventDefault();
            const data = getAdminData();
            data.courses.push({
                id: Date.now(),
                name: document.getElementById('cName').value,
                duration: document.getElementById('cDuration').value,
                fees: document.getElementById('cFees').value
            });
            saveAdminData('admin_courses', data.courses);
            closeModal('courseModal');
            e.target.reset();
        });

        // MQS Exam Creation
        document.getElementById('createExamForm')?.addEventListener('submit', (e) => {
            e.preventDefault();
            saveMqsExam();
        });

        // Transcript & ID Card Generation (Admin)
        document.getElementById('generateTranscriptForm')?.addEventListener('submit', (e) => {
            e.preventDefault();
            saveTranscript('admin');
        });
        document.getElementById('issueIdCardForm')?.addEventListener('submit', (e) => {
            e.preventDefault();
            saveIdCard('admin');
        });
    }
});

// Helper Functions
function openModal(id) {
    document.getElementById(id).style.display = 'block';
    if(id === 'franchiseModal') document.getElementById('addFranchiseForm').reset(); // Reset form on open
}
function closeModal(id) {
    document.getElementById(id).style.display = 'none';
}
function deleteStudent(id) {
    if(confirm('Are you sure you want to delete this student?')) {
        const data = getAdminData();
        const updatedStudents = data.students.filter(s => s.id !== id);
        saveAdminData('admin_students', updatedStudents);
    }
}

function deleteFranchise(id) {
    if(confirm('Are you sure you want to delete this franchise?')) {
        const data = getAdminData();
        const updatedFranchises = data.franchises.filter(f => f.id !== id);
        saveAdminData('admin_franchises', updatedFranchises);
    }
}

function editFranchise(id) {
    const data = getAdminData();
    const franchise = data.franchises.find(f => f.id === id);
    if(franchise) {
        document.getElementById('franchiseId').value = franchise.id;
        document.getElementById('fCenterName').value = franchise.centerName;
        document.getElementById('fOwnerName').value = franchise.ownerName;
        document.getElementById('fMobile').value = franchise.mobile;
        document.getElementById('fLocation').value = franchise.location;
        document.getElementById('fStatus').value = franchise.status;
        openModal('franchiseModal');
    }
}

/* --- ATTENDANCE LOGIC --- */

function loadAttendanceSheet(context) {
    const dateInput = document.getElementById(context === 'admin' ? 'attDate' : 'franAttDate');
    const courseInput = document.getElementById(context === 'admin' ? 'attCourse' : 'franAttCourse');
    const studentInput = document.getElementById(context === 'admin' ? 'attStudent' : 'franAttStudent');
    const container = document.getElementById(context === 'admin' ? 'attendance-sheet-container' : 'fran-attendance-sheet-container');
    const tbody = document.getElementById(context === 'admin' ? 'attendance-table-body' : 'fran-attendance-table-body');

    if(!dateInput.value || !courseInput.value) {
        alert("Please select Date and Course");
        return;
    }

    const data = getAdminData();
    // Filter students by course
    let students = data.students.filter(s => s.course === courseInput.value && s.status === 'Active');
    
    // Filter by specific student if selected
    if(studentInput && studentInput.value) {
        students = students.filter(s => s.id == studentInput.value);
    }
    
    if(students.length === 0) {
        alert("No active students found for this course.");
        container.style.display = 'none';
        return;
    }

    container.style.display = 'block';
    tbody.innerHTML = '';

    students.forEach(s => {
        // Check if record exists
        const record = data.attendance.find(a => a.studentId == s.id && a.date === dateInput.value);
        const status = record ? record.status : 'Present'; // Default to Present

        const row = `
            <tr>
                <td>${s.id}</td>
                <td>${s.name}</td>
                <td>
                    <div class="attendance-radio-group">
                        <label class="attendance-radio-label present"><input type="radio" name="att_${s.id}" value="Present" ${status === 'Present' ? 'checked' : ''}> <i class="fas fa-check"></i> Present</label>
                        <label class="attendance-radio-label absent"><input type="radio" name="att_${s.id}" value="Absent" ${status === 'Absent' ? 'checked' : ''}> <i class="fas fa-times"></i> Absent</label>
                        <label class="attendance-radio-label leave"><input type="radio" name="att_${s.id}" value="Leave" ${status === 'Leave' ? 'checked' : ''}> <i class="fas fa-clock"></i> Leave</label>
                    </div>
                </td>
            </tr>
        `;
        tbody.innerHTML += row;
    });
}

function saveAttendance(context) {
    const dateInput = document.getElementById(context === 'admin' ? 'attDate' : 'franAttDate');
    const courseInput = document.getElementById(context === 'admin' ? 'attCourse' : 'franAttCourse');
    const date = dateInput.value;
    
    const studentInput = document.getElementById(context === 'admin' ? 'attStudent' : 'franAttStudent');
    const data = getAdminData();
    let students = data.students.filter(s => s.course === courseInput.value && s.status === 'Active');

    if(studentInput && studentInput.value) {
        students = students.filter(s => s.id == studentInput.value);
    }

    students.forEach(s => {
        const radios = document.getElementsByName(`att_${s.id}`);
        let status = 'Present';
        for(const r of radios) {
            if(r.checked) status = r.value;
        }

        // Remove existing record if any
        const existingIndex = data.attendance.findIndex(a => a.studentId == s.id && a.date === date);
        if(existingIndex > -1) {
            data.attendance[existingIndex].status = status;
        } else {
            data.attendance.push({ studentId: s.id, date: date, status: status });
        }
    });

    saveAdminData('admin_attendance', data.attendance);
    alert("Attendance Saved Successfully!");
}

/* --- MQS EXAM SYSTEM LOGIC --- */

let questionCounter = 0;

function openExamModal() {
    const container = document.getElementById('questions-container');
    container.innerHTML = '';
    questionCounter = 0;
    // Generate initial 4 Question Blocks
    for(let i=0; i<4; i++) {
        addQuestion();
    }
    openModal('examModal');
}

function addQuestion() {
    questionCounter++;
    const container = document.getElementById('questions-container');
    const block = document.createElement('div');
    block.className = 'question-block';
    block.innerHTML = `
        <h4>Question ${questionCounter}</h4>
        <div class="form-group">
            <input type="text" class="q-text" placeholder="Enter Question Text" required>
        </div>
        <div class="option-grid">
            <input type="text" class="opt-a" placeholder="Option A" required>
            <input type="text" class="opt-b" placeholder="Option B" required>
            <input type="text" class="opt-c" placeholder="Option C" required>
            <input type="text" class="opt-d" placeholder="Option D" required>
        </div>
        <div class="form-group" style="margin-top: 1rem;">
            <label>Correct Answer</label>
            <select class="correct-ans">
                <option value="A">Option A</option>
                <option value="B">Option B</option>
                <option value="C">Option C</option>
                <option value="D">Option D</option>
            </select>
        </div>
    `;
    container.appendChild(block);
}

function saveMqsExam() {
    const data = getAdminData();
    const title = document.getElementById('examTitle').value;
    const course = document.getElementById('examCourse').value;
    
    const questions = [];
    const qBlocks = document.querySelectorAll('.question-block');
    qBlocks.forEach(block => {
        questions.push({
            text: block.querySelector('.q-text').value,
            options: {
                A: block.querySelector('.opt-a').value,
                B: block.querySelector('.opt-b').value,
                C: block.querySelector('.opt-c').value,
                D: block.querySelector('.opt-d').value
            },
            correct: block.querySelector('.correct-ans').value
        });
    });

    const newExam = {
        id: Date.now(),
        title: title,
        course: course,
        questions: questions,
        status: 'Published', // Auto publish for simplicity in this demo
        date: new Date().toISOString().split('T')[0]
    };

    data.exams.push(newExam);
    saveAdminData('admin_exams', data.exams);
    closeModal('examModal');
    alert('Exam Created Successfully!');
    
    // Refresh lists
    if(document.getElementById('admin-mqs-exams-list')) renderMqsExamList('admin');
    if(document.getElementById('fran-mqs-exams-list')) renderMqsExamList('franchise');
}

function renderMqsExamList(context) {
    const data = getAdminData();
    const containerId = context === 'admin' ? 'admin-mqs-exams-list' : 'fran-mqs-exams-list';
    const container = document.getElementById(containerId);
    
    if(container) {
        container.innerHTML = '';
        data.exams.forEach(exam => {
            container.innerHTML += `
                <div class="exam-card">
                    <div class="exam-header">
                        <h4 style="margin:0; color: var(--heading);">${exam.title}</h4>
                        <span class="exam-status status-published">${exam.status}</span>
                    </div>
                    <p style="color: var(--text-muted); font-size: 0.9rem;">Course: ${exam.course} • Questions: 4</p>
                </div>
            `;
        });
    }
}

function renderMqsApprovals() {
    const data = getAdminData();
    const container = document.getElementById('admin-mqs-approvals-list');
    if(!container) return;

    const pending = data.submissions.filter(s => s.status === 'Pending Approval');
    container.innerHTML = '';
    
    if(pending.length === 0) {
        container.innerHTML = '<p style="color: var(--text-muted);">No pending approvals.</p>';
        return;
    }

    pending.forEach(sub => {
        const exam = data.exams.find(e => e.id == sub.examId);
        const student = data.students.find(s => s.id == sub.studentId);
        container.innerHTML += `
            <div class="exam-card" style="border-left: 4px solid #f1c40f;">
                <h4>${exam ? exam.title : 'Unknown Exam'}</h4>
                <p>Student: ${student ? student.name : sub.studentId} • Score: ${sub.score}/4</p>
                <p>Franchise Remarks: "${sub.remarks}"</p>
                <button class="btn-cta" onclick="openReviewModal(${sub.id})">Review & Publish</button>
            </div>
        `;
    });
}

function openReviewModal(subId) {
    const data = getAdminData();
    const sub = data.submissions.find(s => s.id === subId);
    if(!sub) return;

    document.getElementById('review-content').innerHTML = `
        <p><strong>Score:</strong> ${sub.score} / 4</p>
        <p><strong>Current Remarks:</strong> ${sub.remarks}</p>
    `;
    
    const btn = document.getElementById('btnApproveResult');
    btn.onclick = () => {
        sub.status = 'Published';
        sub.adminRemarks = document.getElementById('adminRemarks').value;
        saveAdminData('admin_submissions', data.submissions);
        closeModal('resultReviewModal');
        renderMqsApprovals();
        alert('Result Published!');
    };
    openModal('resultReviewModal');
}

function switchAdminMqsTab(tab) {
    document.querySelectorAll('#section-mqs .tab-btn').forEach(b => b.classList.remove('active'));
    event.target.classList.add('active');
    
    document.getElementById('admin-mqs-exams-list').style.display = tab === 'exams' ? 'block' : 'none';
    document.getElementById('admin-mqs-approvals-list').style.display = tab === 'approvals' ? 'block' : 'none';
}

/* --- STUDENT EXAM LOGIC --- */

function renderStudentExams(student) {
    const data = getAdminData();
    const container = document.getElementById('std-exam-list');
    if(!container) return;

    // Filter exams for student's course
    const exams = data.exams.filter(e => e.course === student.course && e.status === 'Published');
    
    container.innerHTML = '';
    exams.forEach(exam => {
        // Check if attempted
        const sub = data.submissions.find(s => s.examId == exam.id && s.studentId == student.id);
        
        let actionBtn = `<button class="btn-cta" onclick="takeExam(${exam.id})">Attempt Now</button>`;
        let statusBadge = '';

        if(sub) {
            if(sub.status === 'Published') {
                actionBtn = `<div style="font-weight:bold; color: var(--primary);">Score: ${sub.score}/4 <br> <small>${sub.remarks}</small></div>`;
                statusBadge = `<span class="exam-status status-approved">Result Out</span>`;
            } else {
                actionBtn = `<button class="btn-secondary" disabled>Submitted</button>`;
                statusBadge = `<span class="exam-status status-pending">Pending Result</span>`;
            }
        }

        container.innerHTML += `
            <div class="exam-card">
                <div class="exam-header">
                    <h4 style="margin:0; color: var(--heading);">${exam.title}</h4>
                    ${statusBadge}
                </div>
                <div style="display:flex; justify-content:space-between; align-items:center; margin-top:1rem;">
                    <span style="color: var(--text-muted);">4 Questions • 30 Mins</span>
                    ${actionBtn}
                </div>
            </div>
        `;
    });
}

function takeExam(examId) {
    const data = getAdminData();
    const exam = data.exams.find(e => e.id === examId);
    if(!exam) return;

    document.getElementById('takeExamTitle').textContent = exam.title;
    document.getElementById('attemptExamId').value = exam.id;
    
    const container = document.getElementById('exam-questions-render');
    container.innerHTML = '';

    exam.questions.forEach((q, index) => {
        container.innerHTML += `
            <div class="question-block" style="background: var(--bg-alt);">
                <p style="font-weight:600; margin-bottom:1rem;">Q${index+1}. ${q.text}</p>
                <div style="display:grid; gap:0.5rem;">
                    <label class="attendance-radio-label"><input type="radio" name="q${index}" value="A"> A) ${q.options.A}</label>
                    <label class="attendance-radio-label"><input type="radio" name="q${index}" value="B"> B) ${q.options.B}</label>
                    <label class="attendance-radio-label"><input type="radio" name="q${index}" value="C"> C) ${q.options.C}</label>
                    <label class="attendance-radio-label"><input type="radio" name="q${index}" value="D"> D) ${q.options.D}</label>
                </div>
            </div>
        `;
    });

    openModal('takeExamModal');
}

/* --- STUDENT PANEL LOGIC --- */

function renderStudentUI() {
    // 1. Simulate Login (Get first student or default)
    const adminData = getAdminData();
    // For demo purposes, we pick the first student in the list. 
    // In a real app, this would come from session/auth.
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    const student = currentUser || adminData.students[0] || { name: 'Guest Student', id: '000', course: 'N/A', paidFees: 0 };

    // 2. Populate Sidebar Info
    const nameEl = document.getElementById('std-name');
    const idEl = document.getElementById('std-id');
    if(nameEl) nameEl.textContent = student.name;
    if(idEl) idEl.textContent = `ID: ${student.id}`;

    // 3. Populate Dashboard Stats
    const courseEl = document.getElementById('std-enrolled-course');
    const feesEl = document.getElementById('std-fees-paid');
    if(courseEl) courseEl.textContent = student.course;
    if(feesEl) feesEl.textContent = `₹${student.paidFees}`;

    // 4. Populate "All Available Courses"
    const allCoursesList = document.getElementById('std-all-courses-list');
    if(allCoursesList) {
        allCoursesList.innerHTML = '';
        adminData.courses.forEach(c => {
            allCoursesList.innerHTML += `
                <div class="stat-card" style="display: block; border-left: 4px solid var(--primary);">
                    <h4 style="color: var(--heading); margin-bottom: 0.5rem;">${c.name}</h4>
                    <p style="color: var(--text-muted); margin-bottom: 0.5rem;"><i class="far fa-clock"></i> ${c.duration}</p>
                    <p style="font-weight: bold; color: var(--primary);">Fees: ₹${c.fees}</p>
                </div>
            `;
        });
    }

    // 5. Populate Downloads (Filtered by Student Course + General)
    const downloadsContainer = document.getElementById('std-recent-downloads');
    const fullDownloadsContainer = document.getElementById('std-full-downloads-list');
    
    // Filter materials for this student's course
    const relevantMaterials = adminData.materials.filter(m => m.course === student.course || m.course === 'All');

    const generateMaterialHTML = (m) => {
        let icon = 'fa-file-alt';
        let color = '#3498db';
        if(m.type === 'Video') { icon = 'fa-video'; color = '#e74c3c'; }
        
        return `
            <div style="padding: 1rem; border-bottom: 1px solid var(--border); display: flex; justify-content: space-between; align-items: center; background: var(--bg-alt);">
                <div style="display: flex; align-items: center;">
                    <i class="fas ${icon}" style="color: ${color}; font-size: 1.5rem; margin-right: 1rem;"></i>
                    <div>
                        <strong>${m.title}</strong>
                        <div style="font-size: 0.8rem; color: var(--text-muted);">Type: ${m.type} • Date: ${m.date}</div>
                    </div>
                </div>
                <a href="${m.link || '#'}" class="btn-secondary" target="_blank"><i class="fas fa-download"></i> Open</a>
            </div>
        `;
    };

    if(downloadsContainer) {
        downloadsContainer.innerHTML = relevantMaterials.length ? relevantMaterials.slice(0, 3).map(generateMaterialHTML).join('') : '<div style="padding:1rem; text-align:center;">No recent downloads found.</div>';
    }
    if(fullDownloadsContainer) {
        fullDownloadsContainer.innerHTML = relevantMaterials.length ? relevantMaterials.map(generateMaterialHTML).join('') : '<div style="padding:1rem; text-align:center;">No materials available for your course yet.</div>';
    }

    // 6. Populate Profile Form
    const pName = document.getElementById('pName');
    if(pName) {
        pName.value = student.name;
        document.getElementById('pMobile').value = student.mobile;
        document.getElementById('pCourse').value = student.course;
        document.getElementById('pBatch').value = student.batch || 'N/A';
        
        // Populate Profile Header
        const dispName = document.getElementById('disp-name');
        const dispId = document.getElementById('disp-id');
        if(dispName) dispName.textContent = student.name;
        if(dispId) dispId.textContent = student.id;
    }

    // 7. Populate Attendance Stats & History
    const attHistory = document.getElementById('std-att-history');
    if(attHistory) {
        const myAttendance = adminData.attendance.filter(a => a.studentId == student.id);
        const totalDays = myAttendance.length;
        const presentDays = myAttendance.filter(a => a.status === 'Present').length;
        const percentage = totalDays > 0 ? Math.round((presentDays / totalDays) * 100) : 0;

        document.getElementById('std-att-total').textContent = totalDays;
        document.getElementById('std-att-present').textContent = presentDays;
        document.getElementById('std-att-percentage').textContent = percentage + '%';

        attHistory.innerHTML = '';
        // Sort by date desc
        myAttendance.sort((a, b) => new Date(b.date) - new Date(a.date)).forEach(a => {
            let statusClass = 'rgba(46, 204, 113, 0.15)';
            let statusColor = '#2ecc71';
            if(a.status === 'Absent') { statusClass = 'rgba(231, 76, 60, 0.15)'; statusColor = '#e74c3c'; }
            if(a.status === 'Leave') { statusClass = 'rgba(241, 196, 15, 0.15)'; statusColor = '#f1c40f'; }
            
            attHistory.innerHTML += `
                <tr><td>${a.date}</td><td><span class="att-status-badge" style="background: ${statusClass}; color: ${statusColor};">${a.status}</span></td></tr>
            `;
        });
    }

    // 8. Render Exams
    renderStudentExams(student);

    // Handle Exam Submission
    document.getElementById('submitExamForm')?.addEventListener('submit', (e) => {
        e.preventDefault();
        const examId = document.getElementById('attemptExamId').value;
        const exam = adminData.exams.find(ex => ex.id == examId);
        
        let score = 0;
        const answers = {};

        exam.questions.forEach((q, index) => {
            const selected = document.querySelector(`input[name="q${index}"]:checked`);
            if(selected) {
                answers[index] = selected.value;
                if(selected.value === q.correct) score++;
            }
        });

        adminData.submissions.push({
            id: Date.now(),
            examId: parseInt(examId),
            studentId: student.id,
            score: score,
            answers: answers,
            status: 'Pending Approval', // Direct to Admin for this demo flow
            remarks: score >= 2 ? 'Pass' : 'Needs Improvement'
        });

        saveAdminData('admin_submissions', adminData.submissions);
        closeModal('takeExamModal');
        alert(`Exam Submitted! Your Score: ${score}/4`);
        renderStudentExams(student);
    });

    // 9. Populate Fees
    if(document.getElementById('std-fee-total')) {
        document.getElementById('std-fee-total').textContent = `₹${student.totalFees}`;
        document.getElementById('std-fee-paid').textContent = `₹${student.paidFees}`;
        document.getElementById('std-fee-pending').textContent = `₹${student.totalFees - student.paidFees}`;
    }

    // 10. Populate Certificates
    const certList = document.getElementById('std-cert-list');
    if(certList) {
        const myCerts = adminData.certificates.filter(c => c.studentId == student.id);
        certList.innerHTML = myCerts.length ? '' : '<p style="color: var(--text-muted);">No certificates issued yet.</p>';
        myCerts.forEach(c => {
            certList.innerHTML += `
                <div class="card" style="text-align: left; border-left: 4px solid var(--primary);">
                    <h4>${c.title}</h4><p>Issued: ${c.date}</p>
                    <button class="btn-secondary">Download PDF</button>
                </div>`;
        });
    }

    // 11. Populate Transcript
    const transcript = adminData.transcripts.find(t => t.studentId == student.id && t.status === 'Published');
    const trContent = document.getElementById('std-transcript-content');
    if(trContent) {
        if(transcript) {
            renderTranscriptTemplate(trContent, student, transcript);
        } else {
            trContent.innerHTML = '<div style="text-align:center; padding:2rem; color:var(--text-muted);">Transcript not yet published.</div>';
        }
    }

    // 12. Populate ID Card
    const idCard = adminData.idCards.find(i => i.studentId == student.id && i.status === 'Active');
    const idContent = document.getElementById('std-idcard-content');
    if(idContent) {
        renderIdCardTemplate(idContent, student, idCard);
    }
}

// Initialize Student Panel
document.addEventListener('DOMContentLoaded', () => {
    if(document.querySelector('.std-section')) {
        renderStudentUI();

        // Student Navigation
        document.querySelectorAll('.std-nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                document.querySelectorAll('.std-nav-link').forEach(l => l.classList.remove('active'));
                document.querySelectorAll('.std-section').forEach(s => s.classList.remove('active'));
                
                e.currentTarget.classList.add('active');
                const targetId = e.currentTarget.getAttribute('data-target');
                document.getElementById(targetId).classList.add('active');
            });
        });

        // Profile Form Submission
        document.getElementById('stdProfileForm')?.addEventListener('submit', (e) => {
            e.preventDefault();
            const adminData = getAdminData();
            if(adminData.students.length > 0) {
                // Update the first student (simulated login)
                adminData.students[0].name = document.getElementById('pName').value;
                adminData.students[0].mobile = document.getElementById('pMobile').value;
                saveAdminData('admin_students', adminData.students);
                alert('Profile updated successfully!');
                renderStudentUI();
            }
        });
    }
});

/* --- FRANCHISE PANEL LOGIC --- */

function renderFranchiseUI() {
    const data = getAdminData();
    
    // 1. Update Stats
    if(document.getElementById('fran-total-students')) {
        // Simulate franchise specific students (for now just showing total count)
        document.getElementById('fran-total-students').textContent = data.students.length;
        document.getElementById('fran-active-courses').textContent = data.courses.length;
    }

    // 2. Render Courses List (Same as Student Panel)
    const courseList = document.getElementById('fran-courses-list');
    if(courseList) {
        courseList.innerHTML = '';
        data.courses.forEach(c => {
            courseList.innerHTML += `
                <div class="stat-card" style="display: block; border-left: 4px solid var(--secondary);">
                    <h4 style="color: var(--heading); margin-bottom: 0.5rem;">${c.name}</h4>
                    <p style="color: var(--text-muted); margin-bottom: 0.5rem;"><i class="far fa-clock"></i> ${c.duration}</p>
                    <p style="font-weight: bold; color: var(--primary);">Fees: ₹${c.fees}</p>
                </div>
            `;
        });
    }

    // 3. Render Students Table (Read-only view for Franchise)
    const studentTable = document.getElementById('fran-students-table-body');
    if(studentTable) {
        studentTable.innerHTML = '';
        data.students.forEach(s => {
            const row = `
                <tr>
                    <td><strong>#${s.id}</strong></td>
                    <td><div style="font-weight:600;">${s.name}</div><small style="color:var(--text-muted)">${s.mobile}</small></td>
                    <td>${s.course}</td>
                    <td><span style="padding: 0.35rem 0.8rem; border-radius: 50px; font-size: 0.85rem; font-weight: 600; background: ${s.status === 'Active' ? 'rgba(46, 204, 113, 0.15)' : 'rgba(241, 196, 15, 0.15)'}; color: ${s.status === 'Active' ? '#2ecc71' : '#f1c40f'};">${s.status}</span></td>
                </tr>
            `;
            studentTable.innerHTML += row;
        });
    }

    // 4. Populate Franchise Course Select
    const franCourseSelect = document.getElementById('franAttCourse'); // Used for attendance
    if(franCourseSelect && franCourseSelect.options.length <= 1) {
        franCourseSelect.innerHTML = '<option value="">Select Course</option>';
        data.courses.forEach(c => {
            const opt = document.createElement('option');
            opt.value = c.name;
            opt.textContent = c.name;
            franCourseSelect.appendChild(opt);
        });
    }

    // 4.1 Populate Franchise Add Student Course Select
    const fsCourseSelect = document.getElementById('fsCourse');
    if(fsCourseSelect && fsCourseSelect.options.length <= 1) {
        fsCourseSelect.innerHTML = '<option value="">Select Course</option>';
        data.courses.forEach(c => {
            const opt = document.createElement('option');
            opt.value = c.name;
            opt.textContent = c.name;
            fsCourseSelect.appendChild(opt);
        });
    }

    // 5. Set Default Date for Franchise Attendance
    const franAttDate = document.getElementById('franAttDate');
    if(franAttDate && !franAttDate.value) {
        franAttDate.value = new Date().toISOString().split('T')[0];
    }

    // 6. Render Franchise MQS
    renderMqsExamList('franchise');
    
    // Populate Exam Course Dropdown (Franchise)
    const examCourseSelect = document.getElementById('examCourse');
    if(examCourseSelect && examCourseSelect.options.length <= 1) {
        data.courses.forEach(c => { examCourseSelect.innerHTML += `<option value="${c.name}">${c.name}</option>`; });
    }

    // 7. Render Franchise Fees
    const franFeesTable = document.getElementById('fran-fees-table-body');
    if(franFeesTable) {
        franFeesTable.innerHTML = '';
        data.students.forEach(s => {
            const pending = s.totalFees - s.paidFees;
            franFeesTable.innerHTML += `
                <tr>
                    <td>${s.name}</td><td>${s.course}</td><td>₹${s.paidFees}</td><td>₹${pending}</td>
                    <td>${pending <= 0 ? 'Paid' : 'Pending'}</td>
                </tr>`;
        });
    }

    // 8. Render Franchise Tickets
    const franTicketTable = document.getElementById('fran-support-table-body');
    if(franTicketTable) {
        franTicketTable.innerHTML = '';
        const myTickets = data.tickets.filter(t => t.from === 'Franchise Owner'); // Mock filter
        myTickets.forEach(t => {
            franTicketTable.innerHTML += `<tr><td>#${t.id}</td><td>${t.subject}</td><td>${t.status}</td></tr>`;
        });
    }

    // 9. Render Transcripts & ID Cards (Franchise)
    renderTranscriptManagement('franchise');
    renderIdCardManagement('franchise');
}

function createTicket(subject, desc, from) {
    const data = getAdminData();
    data.tickets.push({ id: Date.now(), subject, desc, from, status: 'Open' });
    saveAdminData('admin_tickets', data.tickets);
    closeModal('ticketModal');
    alert('Ticket Raised Successfully!');
}

// Initialize Franchise Panel
document.addEventListener('DOMContentLoaded', () => {
    if(document.querySelector('.fran-section')) {
        renderFranchiseUI();

        // Franchise Navigation
        document.querySelectorAll('.fran-nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                document.querySelectorAll('.fran-nav-link').forEach(l => l.classList.remove('active'));
                document.querySelectorAll('.fran-section').forEach(s => s.classList.remove('active'));
                
                e.currentTarget.classList.add('active');
                const targetId = e.currentTarget.getAttribute('data-target');
                document.getElementById(targetId).classList.add('active');
            });
        });

        document.getElementById('createExamForm')?.addEventListener('submit', (e) => {
            e.preventDefault();
            saveMqsExam();
        });
    }
    
    // Franchise Add Student Form
    document.getElementById('franAddStudentForm')?.addEventListener('submit', (e) => {
        e.preventDefault();

        const newStudent = {
            id: Date.now(),
            name: document.getElementById('fsName').value,
            mobile: document.getElementById('fsMobile').value,
            email: document.getElementById('fsEmail').value,
            password: document.getElementById('fsPassword').value,
            course: document.getElementById('fsCourse').value,
            batch: document.getElementById('fsBatch').value,
            totalFees: document.getElementById('fsTotalFees').value,
            paidFees: document.getElementById('fsPaidFees').value,
            status: 'Active', // Default active for franchise added students
            franchiseId: 'FR-NGP-01', // Hardcoded for demo
            createdBy: 'Franchise'
        };
        const data = getAdminData();
        data.students.push(newStudent);
        saveAdminData('admin_students', data.students);
        closeModal('franStudentModal');
        e.target.reset();
        alert('Student Registered Successfully!');
    });

    document.getElementById('createTicketForm')?.addEventListener('submit', (e) => {
        e.preventDefault();
        createTicket(document.getElementById('ticketSubject').value, document.getElementById('ticketDesc').value, 'Franchise Owner');
    });

    // Franchise Transcript & ID Card
    document.getElementById('franGenerateTranscriptForm')?.addEventListener('submit', (e) => {
        e.preventDefault();
        saveTranscript('franchise');
    });
    document.getElementById('franIssueIdCardForm')?.addEventListener('submit', (e) => {
        e.preventDefault();
        saveIdCard('franchise');
    });
});

function verifyMock(type) {
    const input = document.querySelector('.verification-input');
    if(input && input.value) {
        alert(`Searching for ${type}: ${input.value}... \n(This is a demo. Backend integration required.)`);
    } else {
        alert('Please enter a valid ID/Number.');
    }
}

/* --- TRANSCRIPT & ID CARD LOGIC --- */

function renderTranscriptManagement(context) {
    const data = getAdminData();
    const tableId = context === 'admin' ? 'admin-transcript-table' : 'fran-transcript-table';
    const tbody = document.getElementById(tableId);
    const selectId = context === 'admin' ? 'trStudent' : 'ftrStudent';
    const select = document.getElementById(selectId);

    if(tbody) {
        tbody.innerHTML = '';
        data.transcripts.forEach(t => {
            const student = data.students.find(s => s.id == t.studentId);
            if(!student) return;
            tbody.innerHTML += `
                <tr>
                    <td>${student.name}</td><td>${t.course}</td><td>${t.grade}</td>
                    <td><span class="att-status-badge" style="background: rgba(46, 204, 113, 0.15); color: #2ecc71;">${t.status}</span></td>
                    <td><button class="btn-secondary" style="font-size:0.8rem;">View</button></td>
                </tr>
            `;
        });
    }

    if(select && select.options.length <= 0) {
        select.innerHTML = '<option value="">Select Student</option>';
        data.students.forEach(s => {
            select.innerHTML += `<option value="${s.id}">${s.name} (${s.course})</option>`;
        });
    }
}

function saveTranscript(context) {
    const data = getAdminData();
    const prefix = context === 'admin' ? 'tr' : 'ftr';
    const studentId = document.getElementById(prefix + 'Student').value;
    
    // Get detailed marks
    const theory = parseInt(document.getElementById(prefix + 'Theory').value) || 0;
    const practical = parseInt(document.getElementById(prefix + 'Practical').value) || 0;
    const viva = parseInt(document.getElementById(prefix + 'Viva').value) || 0;
    
    const totalMarks = theory + practical + viva;
    const maxMarks = 250; // 100 + 100 + 50
    const percentage = ((totalMarks / maxMarks) * 100).toFixed(2);
    
    // Auto-calculate Grade
    let grade = 'F';
    if(percentage >= 85) grade = 'A+';
    else if(percentage >= 70) grade = 'A';
    else if(percentage >= 55) grade = 'B';
    else if(percentage >= 40) grade = 'C';

    const remarks = document.getElementById(prefix + 'Remarks').value;
    
    const student = data.students.find(s => s.id == studentId);
    if(!student) return;

    const newTranscript = {
        id: Date.now(),
        studentId: studentId,
        course: student.course,
        subjects: { theory, practical, viva },
        totalMarks: totalMarks,
        maxMarks: maxMarks,
        percentage: percentage,
        grade: grade,
        remarks: remarks,
        status: 'Published',
        date: new Date().toISOString().split('T')[0]
    };

    // Remove old if exists
    const existingIdx = data.transcripts.findIndex(t => t.studentId == studentId);
    if(existingIdx > -1) data.transcripts.splice(existingIdx, 1);

    data.transcripts.push(newTranscript);
    saveAdminData('admin_transcripts', data.transcripts);
    closeModal(context === 'admin' ? 'transcriptModal' : 'franTranscriptModal');
    alert('Transcript Generated & Published!');
    renderTranscriptManagement(context);
}

function renderIdCardManagement(context) {
    const data = getAdminData();
    const tableId = context === 'admin' ? 'admin-idcard-table' : 'fran-idcard-table';
    const tbody = document.getElementById(tableId);
    const selectId = context === 'admin' ? 'idStudent' : 'fidStudent';
    const select = document.getElementById(selectId);

    if(tbody) {
        tbody.innerHTML = '';
        data.idCards.forEach(c => {
            const student = data.students.find(s => s.id == c.studentId);
            if(!student) return;
            tbody.innerHTML += `
                <tr>
                    <td>${student.name}</td><td>${student.id}</td><td>${c.validTill}</td>
                    <td><span class="att-status-badge" style="background: rgba(46, 204, 113, 0.15); color: #2ecc71;">${c.status}</span></td>
                    <td><button class="btn-secondary" style="font-size:0.8rem;">Revoke</button></td>
                </tr>
            `;
        });
    }

    if(select && select.options.length <= 0) {
        select.innerHTML = '<option value="">Select Student</option>';
        data.students.forEach(s => {
            select.innerHTML += `<option value="${s.id}">${s.name} (${s.course})</option>`;
        });
    }
}

function saveIdCard(context) {
    const data = getAdminData();
    const prefix = context === 'admin' ? 'id' : 'fid';
    const studentId = document.getElementById(prefix + 'Student').value;
    const validity = document.getElementById(prefix + 'Validity').value;
    const photo = document.getElementById(prefix + 'Photo').value;
    
    const newIdCard = {
        id: Date.now(),
        studentId: studentId,
        validTill: validity,
        status: 'Active',
        photo: photo || 'https://via.placeholder.com/150'
    };

    // Remove old
    const existingIdx = data.idCards.findIndex(c => c.studentId == studentId);
    if(existingIdx > -1) data.idCards.splice(existingIdx, 1);

    data.idCards.push(newIdCard);
    saveAdminData('admin_idcards', data.idCards);
    closeModal(context === 'admin' ? 'idCardModal' : 'franIdCardModal');
    alert('ID Card Issued Successfully!');
    renderIdCardManagement(context);
}

function renderTranscriptTemplate(container, student, transcript) {
    container.innerHTML = `
        <div class="transcript-paper printable-area">
            <div class="transcript-header">
                <h2>Harsh Computer Academy</h2>
                <p>Official Academic Transcript</p>
            </div>
            <div style="display:flex; justify-content:space-between; margin-bottom:2rem;">
                <div>
                    <p><strong>Name:</strong> ${student.name}</p>
                    <p><strong>Student ID:</strong> ${student.id}</p>
                </div>
                <div style="text-align:right;">
                    <p><strong>Course:</strong> ${student.course}</p>
                    <p><strong>Date:</strong> ${transcript.date}</p>
                </div>
            </div>
            <table class="transcript-table">
                <thead><tr><th>Subject / Module</th><th>Marks Obtained</th><th>Total Marks</th></tr></thead>
                <tbody>
                    <tr><td>Theory (Core Computing)</td><td>${transcript.subjects.theory}</td><td>100</td></tr>
                    <tr><td>Practical Assessment</td><td>${transcript.subjects.practical}</td><td>100</td></tr>
                    <tr><td>Viva / Project Work</td><td>${transcript.subjects.viva}</td><td>50</td></tr>
                    <tr style="background:#f9f9f9; font-weight:bold;"><td>Grand Total</td><td>${transcript.totalMarks}</td><td>${transcript.maxMarks}</td></tr>
                </tbody>
            </table>
            <p><strong>Percentage:</strong> ${transcript.percentage}% &nbsp;&nbsp;|&nbsp;&nbsp; <strong>Grade:</strong> <span style="color:var(--primary); font-weight:bold;">${transcript.grade}</span></p>
            <p><strong>Remarks:</strong> ${transcript.remarks}</p>
            <div class="transcript-footer">
                <div class="signature-line">Controller of Examinations</div>
                <div class="signature-line">Institute Seal</div>
            </div>
            <div style="text-align:center; margin-top:2rem; font-size:0.8rem; color:#777;">This is a computer-generated document. No signature required.</div>
        </div>
        <button class="btn-cta" onclick="window.print()" style="margin-top:2rem;">Download PDF</button>
    `;
}

function renderIdCardTemplate(container, student, idCard) {
    if(!idCard) {
        container.innerHTML = '<div style="text-align:center; padding:2rem; color:var(--text-muted);">ID Card not yet issued.</div>';
        return;
    }
    container.innerHTML = `
        <div class="id-card-wrapper printable-area">
            <div class="id-card-header">Harsh Academy</div>
            <div class="id-card-photo"><img src="${idCard.photo}" alt="Student"></div>
            <div class="id-card-body">
                <div class="id-card-name">${student.name}</div>
                <div class="id-card-role">Student</div>
                <div class="id-card-details">
                    <strong>ID No:</strong> ${student.id}<br>
                    <strong>Course:</strong> ${student.course}<br>
                    <strong>Valid Till:</strong> ${idCard.validTill}
                </div>
                <div class="id-card-qr">
                    <img src="https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=${student.id}-${student.name}" alt="QR Code">
                </div>
            </div>
            <div class="id-card-footer">Harsh Computer Academy • Nagpur Center</div>
        </div>
        <button class="btn-cta" onclick="window.print()">Download ID Card</button>
    `;
}
