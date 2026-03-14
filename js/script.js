document.addEventListener('DOMContentLoaded', () => {


    const hamburgerBtn = document.getElementById('hamburger-menu');
    const header = document.querySelector('.header');

    if (hamburgerBtn) {
        hamburgerBtn.addEventListener('click', () => {
            header.classList.toggle('nav-active');
            const isExpanded = header.classList.contains('nav-active');
            hamburgerBtn.setAttribute('aria-expanded', isExpanded);
        });
    }

    const mainImage = document.getElementById('main-product-image');
    const thumbnails = document.querySelectorAll('.thumbnail');
    const prevBtn = document.getElementById('gallery-prev');
    const nextBtn = document.getElementById('gallery-next');
    const pagination = document.querySelector('.gallery-pagination');

    let currentImageIndex = 0;


    const images = Array.from(thumbnails).map(thumb => thumb.src.replace('&w=200', '&w=800')); // simplistic zoom replacement for placeholders

    function updateGallery(index) {

        thumbnails.forEach(t => t.classList.remove('active'));


        thumbnails[index].classList.add('active');


        mainImage.src = images[index];


        if (pagination) {
            pagination.textContent = `${index + 1} / ${thumbnails.length}`;
        }

        currentImageIndex = index;
    }

    thumbnails.forEach((thumb, index) => {
        thumb.addEventListener('click', () => {
            updateGallery(index);
        });
    });


    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            let nextIndex = currentImageIndex - 1;
            if (nextIndex < 0) nextIndex = thumbnails.length - 1;
            updateGallery(nextIndex);
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            let nextIndex = currentImageIndex + 1;
            if (nextIndex >= thumbnails.length) nextIndex = 0;
            updateGallery(nextIndex);
        });
    }


    updateGallery(0);


    const subscriptionRadios = document.querySelectorAll('input[name="subscription_type"]');
    const singleWrapper = document.getElementById('sub-single-wrapper');
    const doubleWrapper = document.getElementById('sub-double-wrapper');
    const singleContent = document.getElementById('single-content');
    const doubleContent = document.getElementById('double-content');

    const addToCartBtn = document.getElementById('add-to-cart-btn');


    const singleFragRadios = document.querySelectorAll('input[name="single_fragrance"]');
    const doubleFrag1Radios = document.querySelectorAll('input[name="double_fragrance_1"]');
    const doubleFrag2Radios = document.querySelectorAll('input[name="double_fragrance_2"]');

    function updateAddToCartLink() {
        const subType = document.querySelector('input[name="subscription_type"]:checked').value;
        let finalUrl = '/checkout';

        if (subType === 'single') {
            const selectedFrag = document.querySelector('input[name="single_fragrance"]:checked').value;
            finalUrl = `https://dummy-store.com/cart?type=single&fragrance=${selectedFrag}`;
        } else if (subType === 'double') {
            const frag1 = document.querySelector('input[name="double_fragrance_1"]:checked').value;
            const frag2 = document.querySelector('input[name="double_fragrance_2"]:checked').value;

            finalUrl = `https://dummy-store.com/cart?type=double&f1=${frag1}&f2=${frag2}`;
        }

        addToCartBtn.href = finalUrl;
        console.log("Cart Link Updated:", finalUrl);
    }


    subscriptionRadios.forEach(radio => {
        radio.addEventListener('change', (e) => {
            if (e.target.value === 'single') {
                singleWrapper.classList.add('active');
                doubleWrapper.classList.remove('active');


                singleContent.style.display = 'block';
                doubleContent.style.display = 'none';
            } else {
                doubleWrapper.classList.add('active');
                singleWrapper.classList.remove('active');


                singleContent.style.display = 'none';
                doubleContent.style.display = 'block';
            }
            updateAddToCartLink();
        });
    });


    [...singleFragRadios, ...doubleFrag1Radios, ...doubleFrag2Radios].forEach(radio => {
        radio.addEventListener('change', updateAddToCartLink);
    });


    updateAddToCartLink();



    const accordionHeaders = document.querySelectorAll('.accordion-header');

    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const item = header.parentElement;
            const isActive = item.classList.contains('active');


            document.querySelectorAll('.accordion-item').forEach(accItem => {
                accItem.classList.remove('active');
                accItem.querySelector('.accordion-header').setAttribute('aria-expanded', 'false');
            });


            if (!isActive) {
                item.classList.add('active');
                header.setAttribute('aria-expanded', 'true');
            }
        });
    });


    const counters = document.querySelectorAll('.counter');
    let hasCounted = false;


    const easeOutQuad = t => t * (2 - t);

    const runCounters = () => {
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            const duration = 2000;
            let startTimestamp = null;

            const step = (timestamp) => {
                if (!startTimestamp) startTimestamp = timestamp;
                const progress = Math.min((timestamp - startTimestamp) / duration, 1);

                const current = Math.floor(easeOutQuad(progress) * target);

                counter.innerText = current;

                if (progress < 1) {
                    window.requestAnimationFrame(step);
                } else {
                    counter.innerText = target;
                }
            };

            window.requestAnimationFrame(step);
        });
    };


    const statsSection = document.querySelector('.stats-banner');

    if (statsSection && counters.length > 0) {
        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.5
        };

        const statsObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !hasCounted) {
                    hasCounted = true;
                    runCounters();
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        statsObserver.observe(statsSection);
    }
});


