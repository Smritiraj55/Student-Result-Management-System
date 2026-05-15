// Dummy Data Initialization
const dummyStudents = [
    { id: 1, name: "Smriti Raj", rollNumber: "CS001", course: "Computer Science", marks: { math: 85, physics: 78, chemistry: 92, english: 88, cs: 95 } },
    { id: 2, name: "Rahul Sharma", rollNumber: "CS002", course: "Computer Science", marks: { math: 45, physics: 52, chemistry: 60, english: 65, cs: 58 } },
    { id: 3, name: "Priya Sharma", rollNumber: "IT001", course: "Information Technology", marks: { math: 90, physics: 92, chemistry: 88, english: 95, cs: 98 } },
    { id: 4, name: "Aarav Patel", rollNumber: "IT002", course: "Information Technology", marks: { math: 70, physics: 65, chemistry: 80, english: 75, cs: 85 } },
    { id: 5, name: "Ananya Singh", rollNumber: "EE001", course: "Electrical Engineering", marks: { math: 95, physics: 88, chemistry: 90, english: 82, cs: 80 } },
    { id: 6, name: "Rohan Gupta", rollNumber: "EE002", course: "Electrical Engineering", marks: { math: 55, physics: 60, chemistry: 58, english: 62, cs: 50 } },
    { id: 7, name: "Neha Verma", rollNumber: "ME001", course: "Mechanical Engineering", marks: { math: 88, physics: 85, chemistry: 80, english: 90, cs: 75 } },
    { id: 8, name: "Kabir Das", rollNumber: "ME002", course: "Mechanical Engineering", marks: { math: 65, physics: 70, chemistry: 68, english: 72, cs: 60 } },
    { id: 9, name: "Kavya Reddy", rollNumber: "CE001", course: "Civil Engineering", marks: { math: 82, physics: 78, chemistry: 85, english: 88, cs: 70 } },
    { id: 10, name: "Aryan Kumar", rollNumber: "CE002", course: "Civil Engineering", marks: { math: 40, physics: 45, chemistry: 38, english: 50, cs: 42 } },
    { id: 11, name: "Aditi Joshi", rollNumber: "CS003", course: "Computer Science", marks: { math: 92, physics: 90, chemistry: 95, english: 85, cs: 98 } },
    { id: 12, name: "Vihaan Mishra", rollNumber: "CS004", course: "Computer Science", marks: { math: 75, physics: 80, chemistry: 78, english: 82, cs: 85 } },
    { id: 13, name: "Riya Singh", rollNumber: "IT003", course: "Information Technology", marks: { math: 60, physics: 55, chemistry: 65, english: 70, cs: 75 } },
    { id: 14, name: "Krishna Iyer", rollNumber: "IT004", course: "Information Technology", marks: { math: 85, physics: 88, chemistry: 90, english: 85, cs: 82 } },
    { id: 15, name: "Meera Nair", rollNumber: "EE003", course: "Electrical Engineering", marks: { math: 98, physics: 95, chemistry: 92, english: 90, cs: 88 } },
    { id: 16, name: "Dev Agarwal", rollNumber: "EE004", course: "Electrical Engineering", marks: { math: 48, physics: 50, chemistry: 45, english: 55, cs: 60 } },
    { id: 17, name: "Ishita Kapoor", rollNumber: "ME003", course: "Mechanical Engineering", marks: { math: 80, physics: 82, chemistry: 75, english: 85, cs: 70 } },
    { id: 18, name: "Shaurya Singh", rollNumber: "ME004", course: "Mechanical Engineering", marks: { math: 72, physics: 68, chemistry: 70, english: 75, cs: 65 } },
    { id: 19, name: "Sanya Gupta", rollNumber: "CE003", course: "Civil Engineering", marks: { math: 88, physics: 85, chemistry: 90, english: 92, cs: 80 } },
    { id: 20, name: "Aarush Jain", rollNumber: "CE004", course: "Civil Engineering", marks: { math: 58, physics: 62, chemistry: 60, english: 55, cs: 50 } },
    { id: 21, name: "Tanya Bhatia", rollNumber: "CS005", course: "Computer Science", marks: { math: 95, physics: 92, chemistry: 98, english: 90, cs: 100 } },
    { id: 22, name: "Pranav Desai", rollNumber: "CS006", course: "Computer Science", marks: { math: 68, physics: 72, chemistry: 65, english: 70, cs: 75 } },
    { id: 23, name: "Sneha Rao", rollNumber: "IT005", course: "Information Technology", marks: { math: 82, physics: 80, chemistry: 85, english: 88, cs: 90 } },
    { id: 24, name: "Yash Thakur", rollNumber: "IT006", course: "Information Technology", marks: { math: 45, physics: 40, chemistry: 50, english: 55, cs: 48 } },
    { id: 25, name: "Shruti Sharma", rollNumber: "EE005", course: "Electrical Engineering", marks: { math: 90, physics: 88, chemistry: 92, english: 95, cs: 85 } }
];

// Initialize Local Storage
const storedData = localStorage.getItem('studentsData');
if (!storedData || JSON.parse(storedData).length < 20 || storedData.includes("Virat Kohli")) {
    localStorage.setItem('studentsData', JSON.stringify(dummyStudents));
}

// Utility function to calculate results
function calculateResult(marks) {
    const subjects = Object.values(marks);
    const totalMarks = subjects.reduce((a, b) => a + Number(b), 0);
    const percentage = (totalMarks / (subjects.length * 100)) * 100;
    
    let grade = 'F';
    if (percentage >= 90) grade = 'A+';
    else if (percentage >= 75) grade = 'A';
    else if (percentage >= 60) grade = 'B';
    else if (percentage >= 40) grade = 'C';
    
    // Check if passed in all subjects (minimum 40 required per subject)
    const passedAllSubjects = subjects.every(m => Number(m) >= 40);
    const status = (percentage >= 40 && passedAllSubjects) ? 'Pass' : 'Fail';
    
    return {
        total: totalMarks,
        maxMarks: subjects.length * 100,
        percentage: percentage.toFixed(2),
        grade,
        status
    };
}

// Get all students
function getStudents() {
    return JSON.parse(localStorage.getItem('studentsData')) || [];
}

// Save all students
function saveStudents(students) {
    localStorage.setItem('studentsData', JSON.stringify(students));
}

// Auth Handlers
function adminLogin(e) {
    e.preventDefault();
    const user = document.getElementById('username').value;
    const pass = document.getElementById('password').value;
    
    if (user === 'admin' && pass === 'admin123') {
        sessionStorage.setItem('adminLoggedIn', 'true');
        window.location.href = 'admin-dashboard.html';
    } else {
        alert('Invalid Admin Credentials! Try admin / admin123');
    }
}

function studentLogin(e) {
    e.preventDefault();
    const roll = document.getElementById('rollNumber').value.trim();
    const students = getStudents();
    
    const student = students.find(s => s.rollNumber.toLowerCase() === roll.toLowerCase());
    
    if (student) {
        sessionStorage.setItem('currentStudent', JSON.stringify(student));
        window.location.href = 'result.html';
    } else {
        alert('Student not found! Please check your Roll Number.');
    }
}

function logout() {
    sessionStorage.removeItem('adminLoggedIn');
    sessionStorage.removeItem('currentStudent');
    window.location.href = 'index.html';
}

// Dashboard Functions
function loadDashboardData() {
    if (!sessionStorage.getItem('adminLoggedIn')) {
        window.location.href = 'admin-login.html';
        return;
    }
    
    const students = getStudents();
    document.getElementById('totalStudents').innerText = students.length;
    
    let passed = 0;
    let failed = 0;
    
    students.forEach(s => {
        const result = calculateResult(s.marks);
        if (result.status === 'Pass') passed++;
        else failed++;
    });
    
    document.getElementById('passedStudents').innerText = passed;
    document.getElementById('failedStudents').innerText = failed;
    
    renderStudentsTable(students);
    renderResultsTable(students);
}

function renderResultsTable(students) {
    const tbody = document.getElementById('resultsTableBody');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    
    students.forEach((student) => {
        const res = calculateResult(student.marks);
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td class="ps-4">${student.rollNumber}</td>
            <td class="fw-medium">${student.name}</td>
            <td>${res.total} / ${res.maxMarks}</td>
            <td>${res.percentage}%</td>
            <td class="fw-bold">${res.grade}</td>
            <td><span class="badge ${res.status === 'Pass' ? 'bg-success' : 'bg-danger'}">${res.status}</span></td>
        `;
        tbody.appendChild(tr);
    });
}

function renderStudentsTable(students) {
    const tbody = document.getElementById('studentsTableBody');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    
    students.forEach((student, index) => {
        const res = calculateResult(student.marks);
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${index + 1}</td>
            <td>${student.rollNumber}</td>
            <td>${student.name}</td>
            <td>${student.course}</td>
            <td>${res.percentage}%</td>
            <td><span class="badge ${res.status === 'Pass' ? 'bg-success' : 'bg-danger'}">${res.status}</span></td>
            <td>
                <button class="btn btn-sm btn-primary" onclick="editStudent(${student.id})"><i class="fas fa-edit"></i> Edit</button>
                <button class="btn btn-sm btn-danger" onclick="deleteStudent(${student.id})"><i class="fas fa-trash"></i> Delete</button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

function searchStudents() {
    const query = document.getElementById('searchInput').value.toLowerCase();
    const students = getStudents();
    const filtered = students.filter(s => 
        s.name.toLowerCase().includes(query) || 
        s.rollNumber.toLowerCase().includes(query)
    );
    renderStudentsTable(filtered);
}

function searchResults() {
    const query = document.getElementById('searchResultInput').value.toLowerCase();
    const students = getStudents();
    const filtered = students.filter(s => 
        s.name.toLowerCase().includes(query) || 
        s.rollNumber.toLowerCase().includes(query)
    );
    renderResultsTable(filtered);
}

// CRUD Operations
let editingId = null;

function saveStudent(e) {
    e.preventDefault();
    const name = document.getElementById('sName').value;
    const rollNumber = document.getElementById('sRoll').value;
    const course = document.getElementById('sCourse').value;
    const marks = {
        math: document.getElementById('mMath').value,
        physics: document.getElementById('mPhysics').value,
        chemistry: document.getElementById('mChemistry').value,
        english: document.getElementById('mEnglish').value,
        cs: document.getElementById('mCS').value
    };
    
    const students = getStudents();
    
    if (editingId) {
        // Edit existing
        const index = students.findIndex(s => s.id === editingId);
        if (index > -1) {
            students[index] = { id: editingId, name, rollNumber, course, marks };
        }
    } else {
        // Add new
        const newId = students.length > 0 ? Math.max(...students.map(s => s.id)) + 1 : 1;
        students.push({ id: newId, name, rollNumber, course, marks });
    }
    
    saveStudents(students);
    const modal = bootstrap.Modal.getInstance(document.getElementById('studentModal'));
    modal.hide();
    loadDashboardData();
}

function editStudent(id) {
    const students = getStudents();
    const student = students.find(s => s.id === id);
    if (!student) return;
    
    editingId = id;
    document.getElementById('modalTitle').innerText = 'Edit Student';
    
    document.getElementById('sName').value = student.name;
    document.getElementById('sRoll').value = student.rollNumber;
    document.getElementById('sCourse').value = student.course;
    
    document.getElementById('mMath').value = student.marks.math;
    document.getElementById('mPhysics').value = student.marks.physics;
    document.getElementById('mChemistry').value = student.marks.chemistry;
    document.getElementById('mEnglish').value = student.marks.english;
    document.getElementById('mCS').value = student.marks.cs;
    
    const modal = new bootstrap.Modal(document.getElementById('studentModal'));
    modal.show();
}

function openAddModal() {
    editingId = null;
    document.getElementById('modalTitle').innerText = 'Add New Student';
    document.getElementById('studentForm').reset();
    const modal = new bootstrap.Modal(document.getElementById('studentModal'));
    modal.show();
}

function deleteStudent(id) {
    if (confirm('Are you sure you want to delete this student record?')) {
        let students = getStudents();
        students = students.filter(s => s.id !== id);
        saveStudents(students);
        loadDashboardData();
    }
}

// Result Display Logic
function loadResultData() {
    const studentJson = sessionStorage.getItem('currentStudent');
    if (!studentJson) {
        window.location.href = 'student-login.html';
        return;
    }
    
    const student = JSON.parse(studentJson);
    const result = calculateResult(student.marks);
    
    // Fill Student Info
    document.getElementById('rName').innerText = student.name;
    document.getElementById('rRoll').innerText = student.rollNumber;
    document.getElementById('rCourse').innerText = student.course;
    
    // Fill Marks
    document.getElementById('mrMath').innerText = student.marks.math;
    document.getElementById('mrPhysics').innerText = student.marks.physics;
    document.getElementById('mrChemistry').innerText = student.marks.chemistry;
    document.getElementById('mrEnglish').innerText = student.marks.english;
    document.getElementById('mrCS').innerText = student.marks.cs;
    
    // Fill Summary
    document.getElementById('rTotal').innerText = `${result.total} / ${result.maxMarks}`;
    document.getElementById('rPercentage').innerText = `${result.percentage}%`;
    document.getElementById('rGrade').innerText = result.grade;
    
    const statusEl = document.getElementById('rStatus');
    statusEl.innerText = result.status;
    if (result.status === 'Pass') {
        statusEl.className = 'grade-badge pass-status text-center';
    } else {
        statusEl.className = 'grade-badge fail-status text-center';
    }
}

// Sidebar View Switching Logic
function switchView(view) {
    // Hide all views
    document.querySelectorAll('.admin-view').forEach(v => v.style.display = 'none');
    
    // Remove active from links
    document.querySelectorAll('.sidebar-link').forEach(l => l.classList.remove('active'));
    
    // Show requested view based on logic
    if (view === 'dashboard') {
        document.getElementById('view-stats').style.display = 'flex';
        document.getElementById('view-table').style.display = 'block';
        document.getElementById('link-dashboard').classList.add('active');
    } else if (view === 'students') {
        document.getElementById('view-table').style.display = 'block';
        document.getElementById('link-students').classList.add('active');
    } else if (view === 'results') {
        document.getElementById('view-results').style.display = 'block';
        document.getElementById('link-results').classList.add('active');
    }
}
