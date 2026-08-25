// فتح الواتساب بـ رسالة جاهزة
document.getElementById('contact-btn').addEventListener('click', function() {
    let phoneNumber = "201000000000"; 
    let message = encodeURIComponent("مرحباً، أود الاستفسار عن خدمات تصميم المواقع.");
    
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
});

// نظام الوضع الليلي (Dark Mode)
const themeToggleBtn = document.getElementById('theme-toggle');
const htmlElement = document.documentElement;

themeToggleBtn.addEventListener('click', function() {
    let currentTheme = htmlElement.getAttribute('data-theme');
    
    if (currentTheme === 'dark') {
        htmlElement.removeAttribute('data-theme');
        themeToggleBtn.textContent = '🌙';
    } else {
        htmlElement.setAttribute('data-theme', 'dark');
        themeToggleBtn.textContent = '☀️';
    }
});
