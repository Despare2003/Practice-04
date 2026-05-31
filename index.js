// Очікування повного завантаження документу (Подія документа: DOMContentLoaded / load)
document.addEventListener('DOMContentLoaded', () => {

    // --- 1. ВИПАДАЮЧЕ МЕНЮ (Dropdown) ---
    const dropdownBtn = document.getElementById('dropdownBtn');
    const dropdownContent = document.getElementById('dropdownContent');

    // Клік по кнопці меню: відкрити / закрити
    dropdownBtn.addEventListener('click', (event) => {
        event.stopPropagation(); // Зупиняємо спливання події
        dropdownContent.classList.toggle('show');
    });

    // Закриття меню, якщо користувач клікнув у будь-якому іншому місці екрана
    window.addEventListener('click', () => {
        if (dropdownContent.classList.contains('show')) {
            dropdownContent.classList.remove('show');
        }
    });


    // --- 2. МОДАЛЬНЕ ВІКНО (Modal Window) ---
    const openModalBtn = document.getElementById('openModalBtn');
    const closeModalBtn = document.getElementById('closeModalBtn');
    const modalOverlay = document.getElementById('modalOverlay');
    const modalActionBtn = document.getElementById('modalActionBtn');

    // Функція відкриття
    const openModal = () => modalOverlay.classList.add('active');
    // Функція закриття
    const closeModal = () => modalOverlay.classList.remove('active');

    openModalBtn.addEventListener('click', openModal);
    closeModalBtn.addEventListener('click', closeModal);
    modalActionBtn.addEventListener('click', closeModal);

    // Закриття вікна при кліку на темний фон навколо нього
    modalOverlay.addEventListener('click', (event) => {
        if (event.target === modalOverlay) {
            closeModal();
        }
    });


    // --- 3. ІНТЕРАКТИВНА ГАЛЕРЕЯ (Події миші) ---
    const galleryImages = document.querySelectorAll('.gallery-img');
    const dropdownLinks = document.querySelectorAll('.dropdown-content a');

    // Функція підсвічування обраного елемента
    const highlightImage = (index) => {
        galleryImages.forEach(img => img.classList.remove('highlighted'));
        if (galleryImages[index]) {
            galleryImages[index].classList.add('highlighted');
            // Плавний скрол до підсвіченої картинки, якщо вибрали з меню
            galleryImages[index].scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    };

    // Обробка кліку по картинках в галереї
    galleryImages.forEach(img => {
        img.addEventListener('click', () => {
            const index = img.getAttribute('data-index');
            highlightImage(index);
        });
    });

    // Зв'язок випадаючого меню з галереєю
    dropdownLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const index = link.getAttribute('data-index');
            highlightImage(index);
        });
    });


    // --- 4. ВАЛІДАЦІЯ ФОРМИ ТА ОБРОБКА ПОМИЛОК ---
    const form = document.getElementById('feedbackForm');
    const username = document.getElementById('username');
    const useremail = document.getElementById('useremail');
    const usermessage = document.getElementById('usermessage');
    const formSuccess = document.getElementById('formSuccess');

    // Регулярний вираз для перевірки правильності написання Email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    form.addEventListener('submit', (event) => {
        event.preventDefault(); // Забороняємо стандартне перезавантаження сторінки
        
        let isFormValid = true;

        // Валідація імені
        if (username.value.trim().length < 3) {
            username.parentElement.classList.add('invalid');
            isFormValid = false;
        } else {
            username.parentElement.classList.remove('invalid');
        }

        // Валідація пошти
        if (!emailRegex.test(useremail.value.trim())) {
            useremail.parentElement.classList.add('invalid');
            isFormValid = false;
        } else {
            useremail.parentElement.classList.remove('invalid');
        }

        // Валідація повідомлення
        if (usermessage.value.trim() === '') {
            usermessage.parentElement.classList.add('invalid');
            isFormValid = false;
        } else {
            usermessage.parentElement.classList.remove('invalid');
        }

        // Зворотній зв'язок для користувача
        if (isFormValid) {
            formSuccess.style.display = 'block'; // Показуємо повідомлення успіху
            form.reset(); // Очищуємо поля форми
            
            // Ховаємо плашку успіху через 4 секунди
            setTimeout(() => {
                formSuccess.style.display = 'none';
            }, 4000);
        }
    });


    // --- 5. КНОПКА "ВГОРУ" (Подія документа: scroll) ---
    const scrollToTopBtn = document.getElementById('scrollToTopBtn');

    window.addEventListener('scroll', () => {
        // Якщо прокрутили більше ніж на 300px — показуємо кнопку, інакше — ховаємо
        if (window.scrollY > 300) {
            scrollToTopBtn.classList.add('show');
        } else {
            scrollToTopBtn.classList.remove('show');
        }
    });

    // Сама дія повернення вгору при натисканні
    scrollToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth' // Плавний скрол
        });
    });
});
