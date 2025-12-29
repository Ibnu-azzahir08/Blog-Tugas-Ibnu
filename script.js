    function toggleMenu() {
        document.querySelector('.nav-links').classList.toggle('active');
    }

    function showPost() {
        document.querySelector('.blog-posts').style.display = 'none';
        document.getElementById('post-detail').style.display = 'block';
    }

    function showPage(page) {
        document.querySelectorAll('main > section').forEach(section => {
            section.style.display = 'none';
        });
        document.getElementById(page).style.display = 'block';
    }

    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            const target = this.getAttribute('href');

            if (target === '#home') showPage('page-home');
            if (target === '#blog') showPage('page-blog');
            if (target === '#about') showPage('page-about');
            if (target === '#contact') showPage('page-contact');
        });
