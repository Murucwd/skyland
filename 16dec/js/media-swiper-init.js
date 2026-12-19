(function () {
	function initializeMediaSwiper(slider) {
		const block = slider.closest('.block-media-swiper');
		const wrapper = slider.querySelector('.swiper-wrapper');

		if (!block || !wrapper || slider.swiper) {
			return;
		}

		const slides = Array.from(wrapper.children).filter(function (slide) {
			return slide.classList.contains('swiper-slide');
		});
		const seenSlideNumbers = new Set();

		slides.forEach(function (slide) {
			const slideNumber = slide.getAttribute('data-slide-num');
			if (seenSlideNumbers.has(slideNumber)) {
				slide.remove();
				return;
			}
			seenSlideNumbers.add(slideNumber);
		});

		const originalSlides = Array.from(wrapper.children).filter(function (slide) {
			return slide.classList.contains('swiper-slide');
		});

		if (originalSlides.length === 0) {
			return;
		}

		if (originalSlides.length === 2) {
			originalSlides.forEach(function (slide) {
				wrapper.appendChild(slide.cloneNode(true));
			});
		}

		const paginationElements = Array.from(block.querySelectorAll('.desktop-pagination, .mobile-pagination'));
		const slidePaginationElements = originalSlides.map(function (slide) {
			return slide.querySelector('.swiper-pagination-per-slide');
		}).filter(Boolean);

		function createBullet(index) {
			const bullet = document.createElement('button');
			bullet.type = 'button';
			bullet.className = 'swiper-pagination-bullet';
			bullet.dataset.slideIndex = String(index);
			bullet.setAttribute('aria-label', 'Show slide ' + String(index + 1));
			return bullet;
		}

		paginationElements.concat(slidePaginationElements).forEach(function (pagination) {
			pagination.replaceChildren();
			originalSlides.forEach(function (slide, index) {
				pagination.appendChild(createBullet(index));
			});
		});

		let swiper;

		function updatePagination(instance) {
			const activeIndex = instance.realIndex % originalSlides.length;
			paginationElements.concat(slidePaginationElements).forEach(function (pagination) {
				Array.from(pagination.children).forEach(function (bullet, index) {
					const isActive = index === activeIndex;
					bullet.classList.toggle('swiper-pagination-bullet-active', isActive);
					if (isActive) {
						bullet.setAttribute('aria-current', 'true');
					} else {
						bullet.removeAttribute('aria-current');
					}
				});
			});

			const currentNumber = block.querySelector('.slide-number .current');
			if (currentNumber) {
				currentNumber.textContent = String(activeIndex + 1).padStart(2, '0');
			}
		}

		swiper = new Swiper(slider, {
			slidesPerView: 'auto',
			centeredSlides: true,
			spaceBetween: 0,
			loop: originalSlides.length > 1,
			speed: 700,
			on: {
				slideChange: function () {
					updatePagination(this);
				}
			}
		});

		block.addEventListener('click', function (event) {
			const bullet = event.target.closest('.swiper-pagination-bullet[data-slide-index]');
			if (bullet && block.contains(bullet)) {
				event.stopPropagation();
				swiper.slideToLoop(Number(bullet.dataset.slideIndex));
				return;
			}

			const nextButton = event.target.closest('.swiper-button-next');
			if (nextButton && block.contains(nextButton)) {
				swiper.slideNext();
				return;
			}

			if (slider.contains(event.target) && !event.target.closest('button')) {
				swiper.slideNext();
			}
		});

		updatePagination(swiper);
	}

	function initialize() {
		if (typeof Swiper === 'undefined') {
			console.error('Swiper is unavailable; media sliders could not be initialized.');
			return;
		}

		document.querySelectorAll('.block-media-swiper .swiper').forEach(initializeMediaSwiper);
	}

	if (document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', initialize, { once: true });
	} else {
		initialize();
	}
})();
