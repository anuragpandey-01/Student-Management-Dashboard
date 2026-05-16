// Student Management System
class StudentManagement {
    constructor() {
        this.students = [
            { id: 1, name: 'Prince Kumar', course: 'B.Tech', status: 'Active', email: 'princecse2024@ritroorkee.com' },
            { id: 2, name: 'Prashant', course: 'B.Tech', status: 'Graduated', email: 'prashant.cse2020@ritroorkee.com' },
            { id: 3, name: 'Abhishek', course: 'B.Tech', status: 'Inactive', email: 'Abhishek.cse2022@ritroorkee.com' }
        ];
        
        this.courses = [
            'B.Tech', 'M.Tech', 'MBA', 'BCA', 'MCA', 
            'B.Sc', 'M.Sc', 'BBA', 'Ph.D', 'Diploma'
        ];

        // Attendance records structure: [{ id, studentId, studentName, course, date, status, markedBy, timestamp }]
        this.attendanceRecords = [
            { id: 1, studentId: 1, studentName: 'Prince Kumar', course: 'B.Tech', date: '2025-07-28', status: 'present', markedBy: 'Admin', timestamp: new Date().toISOString() },
            { id: 2, studentId: 2, studentName: 'Prashant', course: 'B.Tech', date: '2025-07-28', status: 'present', markedBy: 'Admin', timestamp: new Date().toISOString() },
            { id: 3, studentId: 3, studentName: 'Abhishek', course: 'B.Tech', date: '2025-07-28', status: 'absent', markedBy: 'Admin', timestamp: new Date().toISOString() },
            { id: 4, studentId: 1, studentName: 'Prince Kumar', course: 'B.Tech', date: '2025-07-27', status: 'present', markedBy: 'Admin', timestamp: new Date().toISOString() },
            { id: 5, studentId: 2, studentName: 'Prashant', course: 'B.Tech', date: '2025-07-27', status: 'absent', markedBy: 'Admin', timestamp: new Date().toISOString() },
            { id: 6, studentId: 3, studentName: 'Abhishek', course: 'B.Tech', date: '2025-07-27', status: 'present', markedBy: 'Admin', timestamp: new Date().toISOString() }
        ];

        this.selectedIndividualStatus = null;
        this.tempBulkAttendance = {};
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.renderDashboard();
        this.renderStudents();
        this.renderCourses();
        this.renderAttendanceRecords();
        this.renderAttendanceSummary();
        this.updateStatistics();
        this.setTodayDate();
        this.populateStudentDropdown();
    }

    setTodayDate() {
        const today = new Date().toISOString().split('T')[0];
        document.getElementById('individual-attendance-date').value = today;
        document.getElementById('bulk-attendance-date').value = today;
    }

    populateStudentDropdown() {
        const select = document.getElementById('individual-student-select');
        select.innerHTML = '<option value="">Choose a student...</option>';
        
        const activeStudents = this.students.filter(s => s.status === 'Active');
        activeStudents.forEach(student => {
            const option = document.createElement('option');
            option.value = student.id;
            option.textContent = `${student.name} (${student.course})`;
            select.appendChild(option);
        });
    }

    setupEventListeners() {
        // Navigation listeners
        document.querySelectorAll('.nav-item').forEach(item => {
            item.addEventListener('click', (e) => {
                const section = e.target.dataset.section;
                this.switchSection(section);
            });
        });

        // Modal close listeners
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('modal')) {
                e.target.classList.remove('show');
            }
        });

        // Form listeners
        document.getElementById('student-name').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.addStudentFromForm();
        });
        
        document.getElementById('student-email').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.addStudentFromForm();
        });
    }

    switchSection(sectionName) {
        // Remove active class from all sections and nav items
        document.querySelectorAll('.content-section').forEach(section => {
            section.classList.remove('active');
        });
        document.querySelectorAll('.nav-item').forEach(nav => {
            nav.classList.remove('active');
        });

        // Add active class to selected section and nav item
        document.getElementById(`${sectionName}-section`).classList.add('active');
        document.querySelector(`[data-section="${sectionName}"]`).classList.add('active');

        // Refresh attendance data when switching to attendance section
        if (sectionName === 'attendances') {
            this.renderAttendanceRecords();
            this.renderAttendanceSummary();
        }
    }

    updateStatistics() {
        const totalStudents = this.students.length;
        const activeStudents = this.students.filter(s => s.status === 'Active').length;
        const graduatedStudents = this.students.filter(s => s.status === 'Graduated').length;
        const totalCourses = this.courses.length;

        document.getElementById('total-students').textContent = totalStudents;
        document.getElementById('active-students').textContent = activeStudents;
        document.getElementById('graduated-students').textContent = graduatedStudents;
        document.getElementById('total-courses').textContent = totalCourses;
    }

    renderDashboard() {
        const tbody = document.getElementById('dashboard-students-tbody');
        tbody.innerHTML = '';

        this.students.forEach((student, index) => {
            const row = this.createStudentRow(student, index + 1, true);
            tbody.appendChild(row);
        });
    }

    renderStudents() {
        const tbody = document.getElementById('students-tbody');
        tbody.innerHTML = '';

        this.students.forEach(student => {
            const row = this.createStudentRow(student, student.id, false);
            tbody.appendChild(row);
        });
    }

    createStudentRow(student, displayId, isDashboard) {
        const row = document.createElement('tr');
        
        const statusClass = student.status === 'Active' ? 'status-active' : 
                           student.status === 'Graduated' ? 'status-graduated' : 'status-inactive';
        
        row.innerHTML = `
            <td>${displayId}</td>
            <td class="font-medium">${student.name}</td>
            <td>${student.course}</td>
            <td><span class="status-badge ${statusClass}">${student.status}</span></td>
            <td class="text-sm">${student.email}</td>
            <td>
                <div class="action-buttons">
                    <button class="btn btn-edit" onclick="studentManager.editStudent(${student.id})">
                        <i class="fas fa-edit"></i>
                        Edit
                    </button>
                    <button class="btn btn-delete" onclick="studentManager.deleteStudent(${student.id})">
                        <i class="fas fa-trash"></i>
                        Delete
                    </button>
                </div>
            </td>
        `;
        
        return row;
    }

    renderCourses() {
        const coursesGrid = document.getElementById('courses-grid');
        coursesGrid.innerHTML = '';

        this.courses.forEach(course => {
            const studentCount = this.students.filter(s => s.course === course).length;
            
            const courseCard = document.createElement('div');
            courseCard.className = 'course-card';
            courseCard.innerHTML = `
                <div class="course-content">
                    <i class="fas fa-book course-icon"></i>
                    <div class="course-info">
                        <h3>${course}</h3>
                        <p>${studentCount} students enrolled</p>
                    </div>
                </div>
            `;
            
            coursesGrid.appendChild(courseCard);
        });
    }

    // Attendance Records Management
    renderAttendanceRecords() {
        const tbody = document.getElementById('attendance-records-tbody');
        tbody.innerHTML = '';

        // Sort records by date (newest first)
        const sortedRecords = [...this.attendanceRecords].sort((a, b) => new Date(b.date) - new Date(a.date));

        sortedRecords.forEach(record => {
            const row = this.createAttendanceRecordRow(record);
            tbody.appendChild(row);
        });

        if (sortedRecords.length === 0) {
            tbody.innerHTML = '<tr><td colspan="6" style="text-align: center; padding: 2rem;">No attendance records found.</td></tr>';
        }
    }

    createAttendanceRecordRow(record) {
        const row = document.createElement('tr');
        const statusClass = record.status === 'present' ? 'status-good' : 'status-poor';
        const date = new Date(record.date).toLocaleDateString();
        
        row.innerHTML = `
            <td>${date}</td>
            <td class="font-medium">${record.studentName}</td>
            <td>${record.course}</td>
            <td><span class="status-badge ${statusClass}">${record.status.charAt(0).toUpperCase() + record.status.slice(1)}</span></td>
            <td>${record.markedBy}</td>
            <td>
                <button class="btn btn-delete btn-small" onclick="studentManager.deleteAttendanceRecord(${record.id})" title="Delete Record">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        `;
        
        return row;
    }

    renderAttendanceSummary() {
        const tbody = document.getElementById('attendance-summary-tbody');
        tbody.innerHTML = '';

        const activeStudents = this.students.filter(s => s.status === 'Active');
        
        activeStudents.forEach(student => {
            const attendanceData = this.calculateStudentAttendance(student.id);
            const row = this.createAttendanceSummaryRow(student, attendanceData);
            tbody.appendChild(row);
        });

        if (activeStudents.length === 0) {
            tbody.innerHTML = '<tr><td colspan="7" style="text-align: center; padding: 2rem;">No active students found.</td></tr>';
        }
    }

    calculateStudentAttendance(studentId) {
        const studentRecords = this.attendanceRecords.filter(r => r.studentId === studentId);
        const totalDays = studentRecords.length;
        const presentDays = studentRecords.filter(r => r.status === 'present').length;
        const percentage = totalDays > 0 ? ((presentDays / totalDays) * 100).toFixed(1) : 0;
        
        return { presentDays, totalDays, percentage };
    }

    createAttendanceSummaryRow(student, attendanceData) {
        const row = document.createElement('tr');
        const { presentDays, totalDays, percentage } = attendanceData;
        
        const statusClass = percentage >= 75 ? 'status-good' : 
                           percentage >= 60 ? 'status-average' : 'status-poor';
        const statusText = percentage >= 75 ? 'Good' : 
                          percentage >= 60 ? 'Average' : 'Poor';
        
        row.innerHTML = `
            <td class="font-medium">${student.name}</td>
            <td>${student.course}</td>
            <td>${presentDays}</td>
            <td>${totalDays}</td>
            <td>${percentage}%</td>
            <td><span class="status-badge ${statusClass}">${statusText}</span></td>
            <td>
                <button class="btn btn-view-details" onclick="studentManager.viewAttendanceDetails(${student.id})">
                    <i class="fas fa-eye"></i>
                    View Details
                </button>
            </td>
        `;
        
        return row;
    }

    // Individual Attendance Management
    selectIndividualAttendance(status) {
        // Reset buttons
        document.getElementById('individual-present-btn').classList.remove('active');
        document.getElementById('individual-present-btn').classList.add('inactive');
        document.getElementById('individual-absent-btn').classList.remove('active');
        document.getElementById('individual-absent-btn').classList.add('inactive');

        // Set active button
        const activeBtn = document.getElementById(`individual-${status}-btn`);
        activeBtn.classList.remove('inactive');
        activeBtn.classList.add('active');

        this.selectedIndividualStatus = status;
    }

    saveIndividualAttendance() {
        const date = document.getElementById('individual-attendance-date').value;
        const studentId = parseInt(document.getElementById('individual-student-select').value);
        const status = this.selectedIndividualStatus;

        if (!date) {
            alert('Please select a date.');
            return;
        }

        if (!studentId) {
            alert('Please select a student.');
            return;
        }

        if (!status) {
            alert('Please select attendance status (Present/Absent).');
            return;
        }

        const student = this.students.find(s => s.id === studentId);
        if (!student) {
            alert('Student not found.');
            return;
        }

        // Check if attendance already exists for this student and date
        const existingRecord = this.attendanceRecords.find(r => 
            r.studentId === studentId && r.date === date
        );

        if (existingRecord) {
            if (confirm(`Attendance for ${student.name} on ${date} already exists. Do you want to update it?`)) {
                existingRecord.status = status;
                existingRecord.markedBy = 'Admin';
                existingRecord.timestamp = new Date().toISOString();
            } else {
                return;
            }
        } else {
            // Create new attendance record
            const newRecord = {
                id: Math.max(...this.attendanceRecords.map(r => r.id), 0) + 1,
                studentId: studentId,
                studentName: student.name,
                course: student.course,
                date: date,
                status: status,
                markedBy: 'Admin',
                timestamp: new Date().toISOString()
            };

            this.attendanceRecords.push(newRecord);
        }

        alert(`Attendance marked successfully for ${student.name}!`);
        this.closeIndividualAttendanceModal();
        this.renderAttendanceRecords();
        this.renderAttendanceSummary();
    }

    // Bulk Attendance Management
    loadStudentsForBulkAttendance() {
        const course = document.getElementById('bulk-attendance-course').value;
        const date = document.getElementById('bulk-attendance-date').value;
        const container = document.getElementById('bulk-attendance-students-list');
        
        if (!course || !date) {
            container.innerHTML = '<p>Please select both course and date.</p>';
            return;
        }

        const courseStudents = this.students.filter(s => s.course === course && s.status === 'Active');
        
        if (courseStudents.length === 0) {
            container.innerHTML = '<p>No active students found for this course.</p>';
            return;
        }

        container.innerHTML = '';
        courseStudents.forEach(student => {
            // Check if attendance already exists
            const existingRecord = this.attendanceRecords.find(r => 
                r.studentId === student.id && r.date === date
            );
            const currentStatus = existingRecord ? existingRecord.status : null;
            
            const studentDiv = document.createElement('div');
            studentDiv.className = 'attendance-item';
            studentDiv.innerHTML = `
                <div class="student-info">
                    <div class="student-name">${student.name}</div>
                    <div class="student-id">ID: ${student.id}</div>
                    ${existingRecord ? '<small style="color: #f59e0b;">⚠️ Already marked</small>' : ''}
                </div>
                <div class="attendance-toggle">
                    <button class="attendance-btn present ${currentStatus === 'present' ? 'active' : 'inactive'}" 
                            onclick="studentManager.toggleBulkAttendance(${student.id}, '${date}', 'present', this)">
                        <i class="fas fa-check"></i>
                        Present
                    </button>
                    <button class="attendance-btn absent ${currentStatus === 'absent' ? 'active' : 'inactive'}" 
                            onclick="studentManager.toggleBulkAttendance(${student.id}, '${date}', 'absent', this)">
                        <i class="fas fa-times"></i>
                        Absent
                    </button>
                </div>
            `;
            container.appendChild(studentDiv);
        });
    }

    toggleBulkAttendance(studentId, date, status, button) {
        // Remove active class from siblings
        const siblings = button.parentElement.querySelectorAll('.attendance-btn');
        siblings.forEach(btn => {
            btn.classList.remove('active');
            btn.classList.add('inactive');
        });

        // Add active class to clicked button
        button.classList.remove('inactive');
        button.classList.add('active');

        // Store the attendance status temporarily
        if (!this.tempBulkAttendance[date]) this.tempBulkAttendance[date] = {};
        this.tempBulkAttendance[date][studentId] = status;
    }

    saveBulkAttendance() {
        const date = document.getElementById('bulk-attendance-date').value;
        
        if (!this.tempBulkAttendance[date] || Object.keys(this.tempBulkAttendance[date]).length === 0) {
            alert('No attendance data to save. Please mark attendance for at least one student.');
            return;
        }

        let updatedCount = 0;
        let newCount = 0;

        Object.keys(this.tempBulkAttendance[date]).forEach(studentId => {
            const status = this.tempBulkAttendance[date][studentId];
            const student = this.students.find(s => s.id === parseInt(studentId));
            
            if (!student) return;

            // Check if attendance already exists
            const existingRecord = this.attendanceRecords.find(r => 
                r.studentId === parseInt(studentId) && r.date === date
            );

            if (existingRecord) {
                existingRecord.status = status;
                existingRecord.markedBy = 'Admin';
                existingRecord.timestamp = new Date().toISOString();
                updatedCount++;
            } else {
                // Create new attendance record
                const newRecord = {
                    id: Math.max(...this.attendanceRecords.map(r => r.id), 0) + 1,
                    studentId: parseInt(studentId),
                    studentName: student.name,
                    course: student.course,
                    date: date,
                    status: status,
                    markedBy: 'Admin',
                    timestamp: new Date().toISOString()
                };

                this.attendanceRecords.push(newRecord);
                newCount++;
            }
        });

        // Clear temporary data
        this.tempBulkAttendance = {};
        
        alert(`Attendance saved successfully! ${newCount} new records created, ${updatedCount} records updated.`);
        this.closeBulkAttendanceModal();
        this.renderAttendanceRecords();
        this.renderAttendanceSummary();
    }

    deleteAttendanceRecord(recordId) {
        if (confirm('Are you sure you want to delete this attendance record?')) {
            this.attendanceRecords = this.attendanceRecords.filter(r => r.id !== recordId);
            this.renderAttendanceRecords();
            this.renderAttendanceSummary();
            alert('Attendance record deleted successfully.');
        }
    }

    viewAttendanceDetails(studentId) {
        const student = this.students.find(s => s.id === studentId);
        const studentRecords = this.attendanceRecords
            .filter(r => r.studentId === studentId)
            .sort((a, b) => new Date(b.date) - new Date(a.date));
        
        let detailsHTML = `
            <h4><i class="fas fa-user"></i> ${student.name} - Attendance Details</h4>
            <div style="margin: 1rem 0; padding: 1rem; background: #f8f9fa; border-radius: 6px;">
                <strong>Course:</strong> ${student.course}<br>
                <strong>Total Records:</strong> ${studentRecords.length}<br>
                <strong>Present Days:</strong> ${studentRecords.filter(r => r.status === 'present').length}<br>
                <strong>Absent Days:</strong> ${studentRecords.filter(r => r.status === 'absent').length}
            </div>
        `;

        if (studentRecords.length === 0) {
            detailsHTML += '<p>No attendance records found for this student.</p>';
        } else {
            detailsHTML += `
                <div style="max-height: 300px; overflow-y: auto; border: 1px solid #dee2e6; border-radius: 6px;">
                    <table style="width: 100%; border-collapse: collapse;">
                        <thead style="background: #f8f9fa; position: sticky; top: 0;">
                            <tr>
                                <th style="padding: 0.5rem; text-align: left; border-bottom: 1px solid #dee2e6;">Date</th>
                                <th style="padding: 0.5rem; text-align: center; border-bottom: 1px solid #dee2e6;">Status</th>
                                <th style="padding: 0.5rem; text-align: left; border-bottom: 1px solid #dee2e6;">Marked By</th>
                            </tr>
                        </thead>
                        <tbody>
            `;
            
            studentRecords.forEach(record => {
                const statusClass = record.status === 'present' ? 'status-good' : 'status-poor';
                const date = new Date(record.date).toLocaleDateString();
                detailsHTML += `
                    <tr style="border-bottom: 1px solid #f1f3f4;">
                        <td style="padding: 0.5rem;">${date}</td>
                        <td style="padding: 0.5rem; text-align: center;">
                            <span class="status-badge ${statusClass}">
                                ${record.status.charAt(0).toUpperCase() + record.status.slice(1)}
                            </span>
                        </td>
                        <td style="padding: 0.5rem;">${record.markedBy}</td>
                    </tr>
                `;
            });
            
            detailsHTML += '</tbody></table></div>';
        }

        document.getElementById('attendance-details-content').innerHTML = detailsHTML;
        document.getElementById('attendance-details-modal').classList.add('show');
    }

    // Filtering Functions
    filterAttendanceByDate() {
        const selectedDate = document.getElementById('attendance-date-filter').value;
        const tbody = document.getElementById('attendance-records-tbody');
        
        if (!selectedDate) {
            this.renderAttendanceRecords();
            return;
        }

        const filteredRecords = this.attendanceRecords.filter(r => r.date === selectedDate);
        tbody.innerHTML = '';

        if (filteredRecords.length === 0) {
            tbody.innerHTML = '<tr><td colspan="6" style="text-align: center; padding: 2rem;">No attendance records found for this date.</td></tr>';
            return;
        }

        filteredRecords.forEach(record => {
            const row = this.createAttendanceRecordRow(record);
            tbody.appendChild(row);
        });
    }

    filterAttendanceByCourse() {
        const selectedCourse = document.getElementById('attendance-course-filter').value;
        const tbody = document.getElementById('attendance-records-tbody');
        
        if (!selectedCourse) {
            this.renderAttendanceRecords();
            return;
        }

        const filteredRecords = this.attendanceRecords.filter(r => r.course === selectedCourse);
        tbody.innerHTML = '';

        if (filteredRecords.length === 0) {
            tbody.innerHTML = '<tr><td colspan="6" style="text-align: center; padding: 2rem;">No attendance records found for this course.</td></tr>';
            return;
        }

        filteredRecords.forEach(record => {
            const row = this.createAttendanceRecordRow(record);
            tbody.appendChild(row);
        });
    }

    clearDateFilter() {
        document.getElementById('attendance-date-filter').value = '';
        this.renderAttendanceRecords();
    }

    // Student CRUD Operations
    addStudentFromForm() {
        const name = document.getElementById('student-name').value.trim();
        const course = document.getElementById('student-course').value;
        const status = document.getElementById('student-status').value;
        const email = document.getElementById('student-email').value.trim();

        if (this.validateStudent(name, email)) {
            this.addStudent(name, course, status, email);
            this.clearForm();
        }
    }

    addStudentFromModal() {
        const name = document.getElementById('modal-student-name').value.trim();
        const course = document.getElementById('modal-student-course').value;
        const status = document.getElementById('modal-student-status').value;
        const email = document.getElementById('modal-student-email').value.trim();

        if (this.validateStudent(name, email)) {
            this.addStudent(name, course, status, email);
            this.closeAddModal();
        }
    }

    addStudent(name, course, status, email) {
        const newId = Math.max(...this.students.map(s => s.id), 0) + 1;
        const newStudent = { id: newId, name, course, status, email };
        
        this.students.push(newStudent);
        this.populateStudentDropdown();
        this.refreshAllViews();
    }

    editStudent(id) {
        const student = this.students.find(s => s.id === id);
        if (student) {
            document.getElementById('edit-student-id').value = student.id;
            document.getElementById('edit-student-name').value = student.name;
            document.getElementById('edit-student-course').value = student.course;
            document.getElementById('edit-student-status').value = student.status;
            document.getElementById('edit-student-email').value = student.email;
            
            document.getElementById('edit-modal').classList.add('show');
        }
    }

    updateStudent() {
        const id = parseInt(document.getElementById('edit-student-id').value);
        const name = document.getElementById('edit-student-name').value.trim();
        const course = document.getElementById('edit-student-course').value;
        const status = document.getElementById('edit-student-status').value;
        const email = document.getElementById('edit-student-email').value.trim();

        if (this.validateStudent(name, email)) {
            const studentIndex = this.students.findIndex(s => s.id === id);
            if (studentIndex !== -1) {
                this.students[studentIndex] = { id, name, course, status, email };
                
                // Update attendance records with new student info
                this.attendanceRecords.forEach(record => {
                    if (record.studentId === id) {
                        record.studentName = name;
                        record.course = course;
                    }
                });
                
                this.populateStudentDropdown();
                this.refreshAllViews();
                this.closeEditModal();
            }
        }
    }

    deleteStudent(id) {
        if (confirm('Are you sure you want to delete this student? This will also delete all their attendance records.')) {
            this.students = this.students.filter(s => s.id !== id);
            this.attendanceRecords = this.attendanceRecords.filter(r => r.studentId !== id);
            this.populateStudentDropdown();
            this.refreshAllViews();
        }
    }

    validateStudent(name, email) {
        if (!name) {
            alert('Please enter student name');
            return false;
        }
        if (!email) {
            alert('Please enter email address');
            return false;
        }
        if (!this.isValidEmail(email)) {
            alert('Please enter a valid email address');
            return false;
        }
        return true;
    }

    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    clearForm() {
        document.getElementById('student-name').value = '';
        document.getElementById('student-course').value = 'B.Tech';
        document.getElementById('student-status').value = 'Active';
        document.getElementById('student-email').value = '';
    }

    refreshAllViews() {
        this.renderDashboard();
        this.renderStudents();
        this.renderCourses();
        this.renderAttendanceRecords();
        this.renderAttendanceSummary();
        this.updateStatistics();
    }

    // Modal Management
    openAddModal() {
        document.getElementById('modal-student-name').value = '';
        document.getElementById('modal-student-course').value = 'B.Tech';
        document.getElementById('modal-student-status').value = 'Active';
        document.getElementById('modal-student-email').value = '';
        document.getElementById('add-modal').classList.add('show');
    }

    closeAddModal() {
        document.getElementById('add-modal').classList.remove('show');
    }

    closeEditModal() {
        document.getElementById('edit-modal').classList.remove('show');
    }

    openIndividualAttendanceModal() {
        // Reset form
        document.getElementById('individual-attendance-date').value = new Date().toISOString().split('T')[0];
        document.getElementById('individual-student-select').value = '';
        
        // Reset attendance buttons
        document.getElementById('individual-present-btn').classList.remove('active');
        document.getElementById('individual-present-btn').classList.add('inactive');
        document.getElementById('individual-absent-btn').classList.remove('active');
        document.getElementById('individual-absent-btn').classList.add('inactive');
        
        this.selectedIndividualStatus = null;
        document.getElementById('individual-attendance-modal').classList.add('show');
    }

    closeIndividualAttendanceModal() {
        document.getElementById('individual-attendance-modal').classList.remove('show');
    }

    openBulkAttendanceModal() {
        document.getElementById('bulk-attendance-date').value = new Date().toISOString().split('T')[0];
        document.getElementById('bulk-attendance-course').value = '';
        document.getElementById('bulk-attendance-students-list').innerHTML = '<p>Please select a course to load students.</p>';
        document.getElementById('bulk-attendance-modal').classList.add('show');
    }

    closeBulkAttendanceModal() {
        document.getElementById('bulk-attendance-modal').classList.remove('show');
        this.tempBulkAttendance = {};
    }

    closeAttendanceDetailsModal() {
        document.getElementById('attendance-details-modal').classList.remove('show');
    }
}

// Global functions for HTML onclick events
let studentManager;

function openAddModal() {
    studentManager.openAddModal();
}

function closeAddModal() {
    studentManager.closeAddModal();
}

function closeEditModal() {
    studentManager.closeEditModal();
}

function openIndividualAttendanceModal() {
    studentManager.openIndividualAttendanceModal();
}

function closeIndividualAttendanceModal() {
    studentManager.closeIndividualAttendanceModal();
}

function openBulkAttendanceModal() {
    studentManager.openBulkAttendanceModal();
}

function closeBulkAttendanceModal() {
    studentManager.closeBulkAttendanceModal();
}

function closeAttendanceDetailsModal() {
    studentManager.closeAttendanceDetailsModal();
}

function addStudentFromForm() {
    studentManager.addStudentFromForm();
}

function addStudentFromModal() {
    studentManager.addStudentFromModal();
}

function updateStudent() {
    studentManager.updateStudent();
}

function selectIndividualAttendance(status) {
    studentManager.selectIndividualAttendance(status);
}

function saveIndividualAttendance() {
    studentManager.saveIndividualAttendance();
}

function loadStudentsForBulkAttendance() {
    studentManager.loadStudentsForBulkAttendance();
}

function saveBulkAttendance() {
    studentManager.saveBulkAttendance();
}

function filterAttendanceByDate() {
    studentManager.filterAttendanceByDate();
}

function filterAttendanceByCourse() {
    studentManager.filterAttendanceByCourse();
}

function clearDateFilter() {
    studentManager.clearDateFilter();
}

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    studentManager = new StudentManagement();
});