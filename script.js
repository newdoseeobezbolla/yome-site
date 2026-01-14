// Индикатор перемещается к центру hovered элемента; работает для мыши, клавиатуры и touch.
(function() {
    const card = document.getElementById('chooseCard');
    const indicator = document.getElementById('hoverIndicator');
    const items = Array.from(card.querySelectorAll('.choose-item'));

    if (!card || !indicator || items.length === 0) return;

    // Подсказка: при первом наведении показываем индикатор
    function showIndicator() {
        indicator.style.opacity = '1';
    }

    function hideIndicator() {
        indicator.style.opacity = '0';
        indicator.style.transform = 'translate3d(0,0,0) scale(0.95)';
    }

    // Вычислить позицию и переместить индикатор плавно
    function moveTo(targetEl) {
        const cardRect = card.getBoundingClientRect();
        const targetRect = targetEl.getBoundingClientRect();

        // Центрируем индикатор по вертикали и горизонтали относительно targetEl
        const indicatorWidth = indicator.offsetWidth;
        const indicatorHeight = indicator.offsetHeight;

        const left = (targetRect.left - cardRect.left) + (targetRect.width - indicatorWidth) / 2;
        const top = (targetRect.top - cardRect.top) + (targetRect.height - indicatorHeight) / 2;

        // Ограничение, чтобы не вылезать за границы контейнера
        const minLeft = 6;
        const maxLeft = card.clientWidth - indicatorWidth - 6;
        const safeLeft = Math.min(Math.max(left, minLeft), Math.max(maxLeft, minLeft));
        const safeTop = Math.min(Math.max(top, 6), Math.max(card.clientHeight - indicatorHeight - 6, 6));

        indicator.style.transform = `translate3d(${safeLeft}px, ${safeTop}px, 0) scale(1)`;
    }

    // Универсальные обработчики
    function onEnter() {
        this.classList.add('is-hovered');
        showIndicator();
        moveTo(this);
    }

    function onLeave() {
        this.classList.remove('is-hovered');

        hideIndicator();
    }

    function onFocus() {
        this.classList.add('is-hovered');
        showIndicator();
        moveTo(this);
    }

    function onBlur() {
        this.classList.remove('is-hovered');
        hideIndicator();
    }

    function onKey(e) {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            this.classList.toggle('is-hovered');
            if (this.classList.contains('is-hovered')) {
                showIndicator();
                moveTo(this);
            } else {
                hideIndicator();
            }
        } else if (e.key === 'Escape') {
            this.classList.remove('is-hovered');
            hideIndicator();
        }
    }

    // Touch: быстрое выделение, затем скрытие
    items.forEach(item => {
        item.addEventListener('mouseenter', onEnter);
        item.addEventListener('mouseleave', onLeave);
        item.addEventListener('focus', onFocus);
        item.addEventListener('blur', onBlur);
        item.addEventListener('keydown', onKey);

        // touch handling: короткое прикосновение покажет индикатор, затем скрытие
        let touchTimer = null;
        item.addEventListener('touchstart', function(e) {
            e.stopPropagation();
            showIndicator();
            this.classList.add('is-hovered');
            moveTo(this);
            if (touchTimer) clearTimeout(touchTimer);
            touchTimer = setTimeout(() => {
                this.classList.remove('is-hovered');
                hideIndicator();
                touchTimer = null;
            }, 900);
        }, { passive: true });
    });

    // При ресайзе пересчитываем позицию текущего hovered элемента
    window.addEventListener('resize', () => {
        const current = items.find(i => i.classList.contains('is-hovered'));
        if (current) moveTo(current);
    });

})();