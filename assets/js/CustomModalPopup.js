document.addEventListener('DOMContentLoaded', function () {
    const modal = document.getElementById('customModal');
    const mainImg = document.getElementById('customModalMainImg');
    const thumbsContainer = document.getElementById('customModalThumbs');
    const modalTitle = document.getElementById('customModalTitle');
    const modalDate = document.getElementById('customModalDate');
    const modalDesc = document.getElementById('customModalDesc');
    const closeBtn = document.getElementById('customModalClose');
    const prevBtn = document.getElementById('customModalPrev');
    const nextBtn = document.getElementById('customModalNext');

    // Auto-open modal if URL contains a matching #projectID
    const targetHash = window.location.hash.replace('#', '');
    if (targetHash) {
        const targetArticle = document.getElementById(targetHash);
        if (targetArticle && targetArticle.classList.contains('thumb')) {
            const targetLink = targetArticle.querySelector('a.image');
            if (targetLink) {
                // Slight delay ensures lang.js has already translated the title and description
                setTimeout(function () {
                    targetLink.click();
                }, 50);
            }
        }
    }


    let currentImages = [];
    let currentIndex = 0;

    function updateSlide(index) {
        if (!currentImages.length) return;
        currentIndex = (index + currentImages.length) % currentImages.length;
        mainImg.src = currentImages[currentIndex];

        const thumbs = thumbsContainer.querySelectorAll('img');
        thumbs.forEach(function (thumb, idx) {
            thumb.classList.toggle('active', idx === currentIndex);
        });
    }

    document.querySelectorAll('#main .thumb a.image').forEach(function (link) {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            e.stopImmediatePropagation();

            const article = link.closest('.thumb');
            const title = article.querySelector('h2') ? article.querySelector('h2').textContent : '';
            const date = article.querySelector('h3') ? article.querySelector('h3').textContent : '';
            const desc = article.querySelector('p') ? article.querySelector('p').textContent : '';
            const rawImages = article.getAttribute('data-images');

            currentImages = rawImages
                ? rawImages.split(',').map(function (src) { return src.trim(); }).filter(Boolean)
                : [link.getAttribute('href')];

            modalTitle.textContent = title;
            modalDate.textContent = date;
            modalDesc.textContent = desc;
            thumbsContainer.innerHTML = '';

            const hasMultiple = currentImages.length > 1;
            prevBtn.classList.toggle('hidden', !hasMultiple);
            nextBtn.classList.toggle('hidden', !hasMultiple);

            if (hasMultiple) {
                currentImages.forEach(function (src, index) {
                    const thumb = document.createElement('img');
                    thumb.src = src;
                    thumb.addEventListener('click', function () {
                        updateSlide(index);
                    });
                    thumbsContainer.appendChild(thumb);
                });
            }

            updateSlide(0);
            modal.classList.add('open');
            document.body.style.overflow = 'hidden'; // Prevents background page scroll
        }, true);
    });

    prevBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        updateSlide(currentIndex - 1);
    });

    nextBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        updateSlide(currentIndex + 1);
    });

    function closeModal() {
        modal.classList.remove('open');
        document.body.style.overflow = '';
    }

    closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', function (e) {
        if (e.target === modal) closeModal();
    });

    document.addEventListener('keydown', function (e) {
        if (!modal.classList.contains('open')) return;
        if (e.key === 'Escape') closeModal();
        if (e.key === 'ArrowLeft' && currentImages.length > 1) updateSlide(currentIndex - 1);
        if (e.key === 'ArrowRight' && currentImages.length > 1) updateSlide(currentIndex + 1);
    });
});