// Hamburger dropdown toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

hamburger.addEventListener('click', (e) => {
    e.stopPropagation();
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close dropdown when clicking outside
document.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
});

// Prevent dropdown from closing when clicking inside
navMenu.addEventListener('click', (e) => {
    e.stopPropagation();
});

// Page navigation
const navLinks = document.querySelectorAll('[data-page]');
const pages = document.querySelectorAll('.page');

navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetPage = link.getAttribute('data-page');
        showPage(targetPage);
        // Close dropdown after navigation
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

function showPage(pageId) {
    pages.forEach(page => page.classList.remove('active'));
    document.getElementById(pageId).classList.add('active');
}

// Theme toggle
const themeToggle = document.getElementById('themeToggle');
const themeToggleBtn = document.getElementById('themeToggleBtn');

function toggleTheme() {
    document.body.classList.toggle('dark');
    const isDark = document.body.classList.contains('dark');
    themeToggle.textContent = isDark ? '☀️' : '🌙';
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
}

themeToggle.addEventListener('click', toggleTheme);
if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', toggleTheme);
}

// Load saved theme
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
    document.body.classList.add('dark');
    themeToggle.textContent = '☀️';
}

// Dashboard enhancements
document.addEventListener('DOMContentLoaded', () => {
    // Update current date
    const currentDate = document.getElementById('currentDate');
    if (currentDate) {
        const now = new Date();
        currentDate.textContent = now.toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    }
    
    // Chart period buttons
    const chartBtns = document.querySelectorAll('.chart-btn');
    chartBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            chartBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            // Here you could update chart data based on period
        });
    });
    
    // Draw performance chart for analytics page
    drawPerformanceChart();
    
    // Settings tabs functionality
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetTab = btn.getAttribute('data-tab');
            
            // Remove active class from all tabs and contents
            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));
            
            // Add active class to clicked tab and corresponding content
            btn.classList.add('active');
            document.getElementById(targetTab).classList.add('active');
        });
    });
    
    // Theme options functionality
    const themeOptions = document.querySelectorAll('.theme-option');
    themeOptions.forEach(option => {
        option.addEventListener('click', () => {
            themeOptions.forEach(o => o.classList.remove('active'));
            option.classList.add('active');
            
            const theme = option.getAttribute('data-theme');
            if (theme === 'dark') {
                document.body.classList.add('dark');
                themeToggle.textContent = '☀️';
            } else if (theme === 'light') {
                document.body.classList.remove('dark');
                themeToggle.textContent = '🌙';
            }
        });
    });
});

// Performance chart for analytics page
function drawPerformanceChart() {
    const canvas = document.getElementById('performanceChart');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;
    const padding = 40;
    
    // Sample data
    const revenueData = [20000, 25000, 22000, 28000, 32000, 30000, 35000];
    const userData = [1200, 1400, 1300, 1600, 1800, 1700, 1900];
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    
    // Clear canvas
    ctx.clearRect(0, 0, width, height);
    
    // Draw revenue line
    const maxRevenue = Math.max(...revenueData);
    ctx.strokeStyle = '#3498db';
    ctx.lineWidth = 3;
    ctx.beginPath();
    
    revenueData.forEach((value, index) => {
        const x = padding + (width - 2 * padding) * index / (revenueData.length - 1);
        const y = padding + (height - 2 * padding) * (1 - value / maxRevenue);
        
        if (index === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    });
    ctx.stroke();
    
    // Draw user line
    const maxUsers = Math.max(...userData) * 20; // Scale for visibility
    ctx.strokeStyle = '#e74c3c';
    ctx.lineWidth = 3;
    ctx.beginPath();
    
    userData.forEach((value, index) => {
        const scaledValue = value * 20;
        const x = padding + (width - 2 * padding) * index / (userData.length - 1);
        const y = padding + (height - 2 * padding) * (1 - scaledValue / maxRevenue);
        
        if (index === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    });
    ctx.stroke();
}

// Enhanced earnings data with more realistic values
const enhancedEarningsData = {
    today: 25000,
    total: 1250000,
    dailyData: [18000, 22000, 25000, 28000, 32000, 26000, 25000]
};

// Update with enhanced data
document.getElementById('todayEarnings').textContent = `₹${enhancedEarningsData.today.toLocaleString()}`;
document.getElementById('totalEarnings').textContent = `₹${enhancedEarningsData.total.toLocaleString()}`;



// Draw earnings chart
const canvas = document.getElementById('earningsChart');
const ctx = canvas.getContext('2d');

function drawChart() {
    const width = canvas.width;
    const height = canvas.height;
    const padding = 60;
    const chartWidth = width - 2 * padding;
    const chartHeight = height - 2 * padding;
    
    // Clear canvas
    ctx.clearRect(0, 0, width, height);
    
    // Chart background
    ctx.fillStyle = '#f8f9fa';
    ctx.fillRect(padding, padding, chartWidth, chartHeight);
    
    // Grid lines
    ctx.strokeStyle = '#e9ecef';
    ctx.lineWidth = 1;
    
    for (let i = 0; i <= 5; i++) {
        const y = padding + (chartHeight / 5) * i;
        ctx.beginPath();
        ctx.moveTo(padding, y);
        ctx.lineTo(width - padding, y);
        ctx.stroke();
    }
    
    // Data points
    const maxValue = Math.max(...enhancedEarningsData.dailyData);
    const points = enhancedEarningsData.dailyData.map((value, index) => ({
        x: padding + (chartWidth / (enhancedEarningsData.dailyData.length - 1)) * index,
        y: padding + chartHeight - (value / maxValue) * chartHeight
    }));
    
    // Draw line
    ctx.strokeStyle = '#27ae60';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(points[0].x, points[0].y);
    
    for (let i = 1; i < points.length; i++) {
        ctx.lineTo(points[i].x, points[i].y);
    }
    ctx.stroke();
    
    // Draw points
    ctx.fillStyle = '#27ae60';
    points.forEach(point => {
        ctx.beginPath();
        ctx.arc(point.x, point.y, 5, 0, 2 * Math.PI);
        ctx.fill();
    });
    
    // Labels
    ctx.fillStyle = '#333';
    ctx.font = '12px Arial';
    ctx.textAlign = 'center';
    
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    days.forEach((day, index) => {
        const x = padding + (chartWidth / (days.length - 1)) * index;
        ctx.fillText(day, x, height - 20);
    });
    
    // Y-axis labels
    ctx.textAlign = 'right';
    for (let i = 0; i <= 5; i++) {
        const value = (maxValue / 5) * (5 - i);
        const y = padding + (chartHeight / 5) * i + 5;
        ctx.fillText(`₹${Math.round(value / 1000)}k`, padding - 10, y);
    }
}

// Initialize chart
drawChart();

// Responsive canvas
window.addEventListener('resize', () => {
    const container = canvas.parentElement;
    canvas.width = Math.min(800, container.offsetWidth - 40);
    drawChart();
});