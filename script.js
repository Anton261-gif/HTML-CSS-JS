document.addEventListener('DOMContentLoaded', function() {
    console.log('Скрипт работает!');
    
    
    const forms = document.querySelectorAll('.contact-form');
    
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Сообщение отправлено! Мы свяжемся с вами скоро.');
            form.reset();
        });
    });
    
    const links = document.querySelectorAll('nav a');
    links.forEach(link => {
        link.addEventListener('click', function() {
            links.forEach(l => l.style.background = '');
            this.style.background = 'rgba(106, 17, 203, 0.1)';
        });
    });
});
