// Hotel Management System JavaScript

// Sample Data
const sampleData = {
    bookings: [
        {
            id: 'BK001',
            guestName: 'John Doe',
            checkIn: '2024-01-15',
            checkOut: '2024-01-18',
            roomType: 'Standard Room',
            roomNumber: '101',
            guests: 2,
            status: 'confirmed',
            totalAmount: 450.00
        },
        {
            id: 'BK002',
            guestName: 'Jane Smith',
            checkIn: '2024-01-16',
            checkOut: '2024-01-20',
            roomType: 'Deluxe Suite',
            roomNumber: '205',
            guests: 1,
            status: 'checked-in',
            totalAmount: 800.00
        },
        {
            id: 'BK003',
            guestName: 'Michael Johnson',
            checkIn: '2024-01-12',
            checkOut: '2024-01-15',
            roomType: 'Executive Suite',
            roomNumber: '301',
            guests: 3,
            status: 'checked-out',
            totalAmount: 1200.00
        }
    ],
    guests: [
        {
            id: 'G001',
            fullName: 'John Doe',
            idPassport: 'US123456789',
            nationality: 'American',
            email: 'john.doe@email.com',
            phone: '+1-555-0123',
            bookingId: 'BK001'
        },
        {
            id: 'G002',
            fullName: 'Jane Smith',
            idPassport: 'UK987654321',
            nationality: 'British',
            email: 'jane.smith@email.com',
            phone: '+44-20-1234-5678',
            bookingId: 'BK002'
        },
        {
            id: 'G003',
            fullName: 'Michael Johnson',
            idPassport: 'CA456789123',
            nationality: 'Canadian',
            email: 'michael.johnson@email.com',
            phone: '+1-416-555-0123',
            bookingId: 'BK003'
        }
    ],
    tasks: [
        {
            id: 'T001',
            roomNumber: '101',
            taskType: 'Standard Cleaning',
            assignedTo: 'Alice Johnson',
            priority: 'Medium',
            status: 'pending',
            created: '2024-01-15',
            notes: 'Guest checkout cleaning'
        },
        {
            id: 'T002',
            roomNumber: '205',
            taskType: 'Deep Cleaning',
            assignedTo: 'Bob Smith',
            priority: 'High',
            status: 'in-progress',
            created: '2024-01-14',
            notes: 'VIP guest arrival preparation'
        },
        {
            id: 'T003',
            roomNumber: '102',
            taskType: 'Maintenance',
            assignedTo: 'Carol Davis',
            priority: 'Urgent',
            status: 'completed',
            created: '2024-01-13',
            notes: 'Air conditioning repair'
        }
    ],
    invoices: [
        {
            id: 'INV001',
            bookingId: 'BK001',
            guestName: 'John Doe',
            roomCharges: 300.00,
            additionalCharges: 120.00,
            tax: 30.00,
            total: 450.00,
            status: 'paid',
            paymentMethod: 'Credit Card'
        },
        {
            id: 'INV002',
            bookingId: 'BK002',
            guestName: 'Jane Smith',
            roomCharges: 600.00,
            additionalCharges: 150.00,
            tax: 50.00,
            total: 800.00,
            status: 'unpaid',
            paymentMethod: 'Cash'
        },
        {
            id: 'INV003',
            bookingId: 'BK003',
            guestName: 'Michael Johnson',
            roomCharges: 900.00,
            additionalCharges: 250.00,
            tax: 50.00,
            total: 1200.00,
            status: 'paid',
            paymentMethod: 'Bank Transfer'
        }
    ]
};

// Global state
let currentData = {
    bookings: [...sampleData.bookings],
    guests: [...sampleData.guests],
    tasks: [...sampleData.tasks],
    invoices: [...sampleData.invoices]
};

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    initializeForms();
    loadTableData();
    showSection('dashboard');
});

// Navigation functionality
function initializeNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    const toggleBtn = document.getElementById('toggle-sidebar');
    const sidebar = document.getElementById('sidebar');

    navItems.forEach(item => {
        item.addEventListener('click', function() {
            const section = this.dataset.section;
            showSection(section);
            
            // Update active state
            navItems.forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');
        });
    });

    toggleBtn.addEventListener('click', function() {
        sidebar.classList.toggle('collapsed');
        const icon = this.querySelector('i');
        icon.className = sidebar.classList.contains('collapsed') ? 'fas fa-bars' : 'fas fa-times';
    });
}

// Show section functionality
function showSection(sectionName) {
    const sections = document.querySelectorAll('.content-section');
    sections.forEach(section => {
        section.classList.remove('active');
    });
    
    const targetSection = document.getElementById(`${sectionName}-section`);
    if (targetSection) {
        targetSection.classList.add('active');
    }
}

// Form initialization
function initializeForms() {
    // Booking form
    const newBookingBtn = document.getElementById('new-booking-btn');
    const bookingForm = document.getElementById('booking-form');
    const cancelBookingBtn = document.getElementById('cancel-booking');
    const bookingFormElement = document.getElementById('booking-form-element');

    newBookingBtn?.addEventListener('click', () => {
        bookingForm.style.display = bookingForm.style.display === 'none' ? 'block' : 'none';
    });

    cancelBookingBtn?.addEventListener('click', () => {
        bookingForm.style.display = 'none';
        bookingFormElement.reset();
    });

    bookingFormElement?.addEventListener('submit', handleBookingSubmit);

    // Guest form
    const guestForm = document.getElementById('guest-form');
    guestForm?.addEventListener('submit', handleGuestSubmit);

    // Task form
    const newTaskBtn = document.getElementById('new-task-btn');
    const taskForm = document.getElementById('task-form');
    const cancelTaskBtn = document.getElementById('cancel-task');
    const taskFormElement = document.getElementById('task-form-element');

    newTaskBtn?.addEventListener('click', () => {
        taskForm.style.display = taskForm.style.display === 'none' ? 'block' : 'none';
    });

    cancelTaskBtn?.addEventListener('click', () => {
        taskForm.style.display = 'none';
        taskFormElement.reset();
    });

    taskFormElement?.addEventListener('submit', handleTaskSubmit);

    // Invoice form
    const newInvoiceBtn = document.getElementById('new-invoice-btn');
    const invoiceForm = document.getElementById('invoice-form');
    const cancelInvoiceBtn = document.getElementById('cancel-invoice');
    const invoiceFormElement = document.getElementById('invoice-form-element');

    newInvoiceBtn?.addEventListener('click', () => {
        invoiceForm.style.display = invoiceForm.style.display === 'none' ? 'block' : 'none';
    });

    cancelInvoiceBtn?.addEventListener('click', () => {
        invoiceForm.style.display = 'none';
        invoiceFormElement.reset();
    });

    invoiceFormElement?.addEventListener('submit', handleInvoiceSubmit);
}

// Form handlers
function handleBookingSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const bookingData = {
        id: `BK${String(currentData.bookings.length + 1).padStart(3, '0')}`,
        guestName: formData.get('guestName'),
        checkIn: formData.get('checkIn'),
        checkOut: formData.get('checkOut'),
        roomType: formData.get('roomType'),
        roomNumber: generateRoomNumber(formData.get('roomType')),
        guests: parseInt(formData.get('guests')),
        status: 'confirmed',
        totalAmount: calculateBookingTotal(formData.get('roomType'), formData.get('checkIn'), formData.get('checkOut'))
    };

    if (!bookingData.guestName || !bookingData.checkIn || !bookingData.checkOut || !bookingData.roomType) {
        showToast('Please fill in all required fields', 'error');
        return;
    }

    currentData.bookings.push(bookingData);
    loadBookingsTable();
    e.target.reset();
    document.getElementById('booking-form').style.display = 'none';
    showToast('Booking created successfully!', 'success');
}

function handleGuestSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const guestData = {
        id: `G${String(currentData.guests.length + 1).padStart(3, '0')}`,
        fullName: formData.get('fullName'),
        idPassport: formData.get('idPassport'),
        nationality: formData.get('nationality'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        bookingId: formData.get('bookingId')
    };

    if (!guestData.fullName || !guestData.idPassport || !guestData.nationality || !guestData.email) {
        showToast('Please fill in all required fields', 'error');
        return;
    }

    // Check if booking ID exists
    if (guestData.bookingId && !currentData.bookings.find(b => b.id === guestData.bookingId)) {
        showToast('Booking ID not found', 'error');
        return;
    }

    currentData.guests.push(guestData);
    loadGuestsTable();
    updateGuestStats();
    e.target.reset();
    showToast('Guest registered successfully!', 'success');
}

function handleTaskSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const taskData = {
        id: `T${String(currentData.tasks.length + 1).padStart(3, '0')}`,
        roomNumber: formData.get('roomNumber'),
        taskType: formData.get('taskType'),
        assignedTo: formData.get('assignedTo'),
        priority: formData.get('priority'),
        status: 'pending',
        created: new Date().toISOString().split('T')[0],
        notes: formData.get('notes')
    };

    if (!taskData.roomNumber || !taskData.taskType || !taskData.assignedTo) {
        showToast('Please fill in all required fields', 'error');
        return;
    }

    currentData.tasks.push(taskData);
    loadTasksTable();
    e.target.reset();
    document.getElementById('task-form').style.display = 'none';
    showToast('Task created successfully!', 'success');
}

function handleInvoiceSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const roomCharges = parseFloat(formData.get('roomCharges')) || 0;
    const serviceCharges = parseFloat(formData.get('serviceCharges')) || 0;
    const foodBeverage = parseFloat(formData.get('foodBeverage')) || 0;
    const otherCharges = parseFloat(formData.get('otherCharges')) || 0;
    const subtotal = roomCharges + serviceCharges + foodBeverage + otherCharges;
    const tax = subtotal * 0.1; // 10% tax
    const total = subtotal + tax;

    const booking = currentData.bookings.find(b => b.id === formData.get('bookingId'));
    
    const invoiceData = {
        id: `INV${String(currentData.invoices.length + 1).padStart(3, '0')}`,
        bookingId: formData.get('bookingId'),
        guestName: booking ? booking.guestName : 'Unknown',
        roomCharges: roomCharges,
        additionalCharges: serviceCharges + foodBeverage + otherCharges,
        tax: tax,
        total: total,
        status: 'unpaid',
        paymentMethod: formData.get('paymentMethod')
    };

    if (!invoiceData.bookingId) {
        showToast('Please select a booking', 'error');
        return;
    }

    currentData.invoices.push(invoiceData);
    loadInvoicesTable();
    e.target.reset();
    document.getElementById('invoice-form').style.display = 'none';
    showToast('Invoice generated successfully!', 'success');
}

// Utility functions
function generateRoomNumber(roomType) {
    const roomNumbers = {
        'Standard Room': ['101', '102', '103', '104', '105'],
        'Deluxe Suite': ['201', '202', '203', '204', '205'],
        'Executive Suite': ['301', '302', '303', '304', '305']
    };
    
    const availableRooms = roomNumbers[roomType] || ['101'];
    return availableRooms[Math.floor(Math.random() * availableRooms.length)];
}

function calculateBookingTotal(roomType, checkIn, checkOut) {
    const rates = {
        'Standard Room': 150,
        'Deluxe Suite': 250,
        'Executive Suite': 400
    };
    
    const rate = rates[roomType] || 150;
    const nights = calculateNights(checkIn, checkOut);
    return rate * nights;
}

function calculateNights(checkIn, checkOut) {
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const diffTime = Math.abs(end.getTime() - start.getTime());
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
}

// Table loading functions
function loadTableData() {
    loadBookingsTable();
    loadGuestsTable();
    loadTasksTable();
    loadInvoicesTable();
    updateGuestStats();
}

function loadBookingsTable() {
    const tbody = document.getElementById('bookings-table-body');
    if (!tbody) return;

    tbody.innerHTML = currentData.bookings.map(booking => `
        <tr>
            <td><span style="font-family: monospace; font-weight: 500;">${booking.id}</span></td>
            <td style="font-weight: 500;">${booking.guestName}</td>
            <td>
                <div style="font-weight: 500;">${booking.roomNumber}</div>
                <div style="font-size: 0.875rem; color: #6b7280;">${booking.roomType}</div>
            </td>
            <td>${booking.checkIn}</td>
            <td>${booking.checkOut}</td>
            <td style="text-align: center;">${booking.guests}</td>
            <td>${getStatusBadge(booking.status)}</td>
            <td style="font-weight: 600;">$${booking.totalAmount.toFixed(2)}</td>
            <td>
                <div style="display: flex; gap: 0.5rem;">
                    <button class="action-btn edit" onclick="editBooking('${booking.id}')">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="action-btn delete" onclick="deleteBooking('${booking.id}')">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}

function loadGuestsTable() {
    const tbody = document.getElementById('guests-table-body');
    if (!tbody) return;

    tbody.innerHTML = currentData.guests.map(guest => `
        <tr>
            <td><span style="font-family: monospace; font-weight: 500;">${guest.id}</span></td>
            <td style="font-weight: 500;">${guest.fullName}</td>
            <td><span style="font-family: monospace;">${guest.idPassport}</span></td>
            <td>${guest.nationality}</td>
            <td>
                <div style="font-size: 0.875rem;">${guest.email}</div>
                ${guest.phone ? `<div style="font-size: 0.875rem; color: #6b7280;">${guest.phone}</div>` : ''}
            </td>
            <td>
                ${guest.bookingId ? 
                    `<span class="status-badge confirmed">${guest.bookingId}</span>` : 
                    '<span style="color: #6b7280;">-</span>'
                }
            </td>
            <td>
                <div style="display: flex; gap: 0.5rem;">
                    <button class="action-btn edit" onclick="editGuest('${guest.id}')">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="action-btn delete" onclick="deleteGuest('${guest.id}')">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}

function loadTasksTable() {
    const tbody = document.getElementById('tasks-table-body');
    if (!tbody) return;

    tbody.innerHTML = currentData.tasks.map(task => `
        <tr>
            <td><span style="font-family: monospace; font-weight: 500;">${task.id}</span></td>
            <td style="font-weight: 500;">${task.roomNumber}</td>
            <td>${task.taskType}</td>
            <td>${task.assignedTo}</td>
            <td>${getPriorityBadge(task.priority)}</td>
            <td>${getStatusBadge(task.status)}</td>
            <td>${task.created}</td>
            <td>
                <div style="display: flex; gap: 0.5rem;">
                    <button class="action-btn edit" onclick="editTask('${task.id}')">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="action-btn delete" onclick="deleteTask('${task.id}')">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}

function loadInvoicesTable() {
    const tbody = document.getElementById('invoices-table-body');
    if (!tbody) return;

    tbody.innerHTML = currentData.invoices.map(invoice => `
        <tr>
            <td><span style="font-family: monospace; font-weight: 500;">${invoice.id}</span></td>
            <td><span style="font-family: monospace;">${invoice.bookingId}</span></td>
            <td style="font-weight: 500;">${invoice.guestName}</td>
            <td>$${invoice.roomCharges.toFixed(2)}</td>
            <td>$${invoice.additionalCharges.toFixed(2)}</td>
            <td>$${invoice.tax.toFixed(2)}</td>
            <td style="font-weight: 600;">$${invoice.total.toFixed(2)}</td>
            <td>${getStatusBadge(invoice.status)}</td>
            <td>
                <div style="display: flex; gap: 0.5rem;">
                    <button class="action-btn edit" onclick="editInvoice('${invoice.id}')">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="action-btn delete" onclick="deleteInvoice('${invoice.id}')">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </td>
        </tr>
    `).join('');
}

function updateGuestStats() {
    const totalGuestsElement = document.getElementById('total-guests');
    if (totalGuestsElement) {
        totalGuestsElement.textContent = currentData.guests.length;
    }
}

// Badge generators
function getStatusBadge(status) {
    const icons = {
        'confirmed': 'fa-clock',
        'checked-in': 'fa-check-circle',
        'checked-out': 'fa-sign-out-alt',
        'cancelled': 'fa-times-circle',
        'pending': 'fa-clock',
        'in-progress': 'fa-spinner',
        'completed': 'fa-check-circle',
        'paid': 'fa-check-circle',
        'unpaid': 'fa-times-circle'
    };

    const icon = icons[status] || 'fa-circle';
    const displayStatus = status.charAt(0).toUpperCase() + status.slice(1).replace('-', ' ');
    
    return `
        <span class="status-badge ${status}">
            <i class="fas ${icon}"></i>
            ${displayStatus}
        </span>
    `;
}

function getPriorityBadge(priority) {
    const lowerPriority = priority.toLowerCase();
    return `
        <span class="priority-badge ${lowerPriority}">
            ${priority}
        </span>
    `;
}

// CRUD operations (placeholder functions)
function editBooking(id) {
    showToast(`Edit booking ${id} - Feature coming soon!`, 'info');
}

function deleteBooking(id) {
    if (confirm('Are you sure you want to delete this booking?')) {
        currentData.bookings = currentData.bookings.filter(booking => booking.id !== id);
        loadBookingsTable();
        showToast('Booking deleted successfully!', 'success');
    }
}

function editGuest(id) {
    showToast(`Edit guest ${id} - Feature coming soon!`, 'info');
}

function deleteGuest(id) {
    if (confirm('Are you sure you want to delete this guest?')) {
        currentData.guests = currentData.guests.filter(guest => guest.id !== id);
        loadGuestsTable();
        updateGuestStats();
        showToast('Guest deleted successfully!', 'success');
    }
}

function editTask(id) {
    showToast(`Edit task ${id} - Feature coming soon!`, 'info');
}

function deleteTask(id) {
    if (confirm('Are you sure you want to delete this task?')) {
        currentData.tasks = currentData.tasks.filter(task => task.id !== id);
        loadTasksTable();
        showToast('Task deleted successfully!', 'success');
    }
}

function editInvoice(id) {
    showToast(`Edit invoice ${id} - Feature coming soon!`, 'info');
}

function deleteInvoice(id) {
    if (confirm('Are you sure you want to delete this invoice?')) {
        currentData.invoices = currentData.invoices.filter(invoice => invoice.id !== id);
        loadInvoicesTable();
        showToast('Invoice deleted successfully!', 'success');
    }
}

// Toast notification system
function showToast(message, type = 'info') {
    const toastContainer = document.getElementById('toast-container');
    if (!toastContainer) return;

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    
    const icons = {
        success: 'fa-check-circle',
        error: 'fa-exclamation-circle',
        info: 'fa-info-circle'
    };
    
    toast.innerHTML = `
        <i class="fas ${icons[type]} toast-icon"></i>
        <span class="toast-message">${message}</span>
        <button class="toast-close" onclick="closeToast(this)">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    toastContainer.appendChild(toast);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (toast.parentNode) {
            closeToast(toast.querySelector('.toast-close'));
        }
    }, 5000);
}

function closeToast(button) {
    const toast = button.closest('.toast');
    toast.classList.add('removing');
    setTimeout(() => {
        if (toast.parentNode) {
            toast.parentNode.removeChild(toast);
        }
    }, 300);
}