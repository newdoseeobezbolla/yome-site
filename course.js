// course.js

// Данные курса: 8 уроков — 5 статей и 2 видео
const lessons = [{
        id: 'l1',
        title: 'Введение в Хатха-йогу',
        type: 'article',
        duration: '10 мин',
        content: `
        <article class="lesson-article">
          <h3>Что такое Хатха-йога</h3>
          <p>Краткое введение: история, принципы и польза практики. В этом материале мы разберём базовые понятия и подготовим тело и дыхание к практике.</p>
          <h3>Цели урока</h3>
          <p>Понять основы асан, научиться базовым дыхательным техникам и подготовить тело к регулярной практике.</p>
          <p><strong>Материал:</strong> прочитайте внимательно и выполните простую разминку из 5 упражнений.</p>
        </article>
      `
    },
    {
        id: 'l2',
        title: 'Базовые асаны и выравнивание',
        type: 'article',
        duration: '18 мин',
        content: `
        <article class="lesson-article">
          <h3>Поза горы и выравнивание</h3>
          <p>Разбор правильного положения стоп, таза и позвоночника. Как избежать типичных ошибок.</p>
          <h3>Практика</h3>
          <p>Небольшая последовательность: Тадасана → Врикшасана → Уттанасана.</p>
        </article>
      `
    },
    {
        id: 'l3',
        title: 'Дыхание и пранаяма (видео)',
        type: 'video',
        duration: '15 мин',
        videoId: 'yRckO8NCcdo'
    },
    {
        id: 'l4',
        title: 'Разминка для позвоночника',
        type: 'article',
        duration: '14 мин',
        content: `
        <article class="lesson-article">
          <h3>Разминка для гибкости спины</h3>
          <p>Последовательность мягких движений для мобилизации позвоночника и подготовки к асанам.</p>
          <ol>
            <li>Кошка-корова — 1 минута</li>
            <li>Повороты сидя — 2 минуты</li>
            <li>Наклоны вперёд — 2 минуты</li>
          </ol>
        </article>
      `
    },
    {
        id: 'l5',
        title: 'Асаны стоя (статья)',
        type: 'article',
        duration: '20 мин',
        content: `
        <article class="lesson-article">
          <h3>Асаны стоя: устойчивость и баланс</h3>
          <p>Разбор ключевых стоячих поз: Вирабхадрасана, Триконасана, Паривритта Триконасана.</p>
          <p>Советы по дыханию и удержанию баланса.</p>
        </article>
      `
    },
    {
        id: 'l6',
        title: 'Практика флоу (видео)',
        type: 'video',
        duration: '10 мин',
        videoId: 'r0vXH4HvhNM'
    },
    {
        id: 'l7',
        title: 'Релаксация и йога-нидра',
        type: 'article',
        duration: '16 мин',
        content: `
        <article class="lesson-article">
          <h3>Техника релаксации</h3>
          <p>Пошаговая инструкция по практике йога-нидра: подготовка, сканирование тела, визуализация.</p>
          <p>Рекомендации по длительности и частоте практики.</p>
        </article>
      `
    },
    {
        id: 'l8',
        title: 'План самостоятельной практики',
        type: 'article',
        duration: '8 мин',
        content: `
        <article class="lesson-article">
          <h3>Как продолжать</h3>
          <p>Простой план на 4 недели: частота, длительность и ключевые упражнения для прогресса.</p>
          <ul>
            <li>Неделя 1: 3 занятия по 20 минут</li>
            <li>Неделя 2: 3–4 занятия по 25 минут</li>
            <li>Неделя 3: 4 занятия по 30 минут</li>
            <li>Неделя 4: 4–5 занятий по 30–40 минут</li>
          </ul>
        </article>
      `
    }
];

// Элементы DOM
const lessonsListEl = document.getElementById('lessonsList');
const lessonTitleEl = document.getElementById('lessonTitle');
const lessonMetaEl = document.getElementById('lessonMeta');
const lessonContentEl = document.getElementById('lessonContent');
const actionsEl = document.getElementById('lessonActions');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const lessonsCountEl = document.getElementById('lessonsCount');

let currentIndex = 0;

function renderTracklist() {
    lessonsListEl.innerHTML = '';
    lessons.forEach((ls, idx) => {
        const item = document.createElement('div');
        item.className = 'lesson-item';
        item.dataset.index = idx;
        item.setAttribute('role', 'button');
        item.setAttribute('tabindex', '0');

        const num = document.createElement('div');
        num.className = 'num';
        num.textContent = idx + 1;

        const meta = document.createElement('div');
        meta.className = 'meta';
        meta.innerHTML = `<strong>${escapeHtml(ls.title)}</strong><div class="type">${ls.duration} • ${ls.type === 'video' ? 'Видео' : 'Статья'}</div>`;

        item.appendChild(num);
        item.appendChild(meta);

        item.addEventListener('click', () => loadLesson(idx));
        item.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                loadLesson(idx);
            }
        });

        lessonsListEl.appendChild(item);
    });

    if (lessonsCountEl) lessonsCountEl.textContent = lessons.length.toString();
}

function updateActiveInList() {
    const items = lessonsListEl.querySelectorAll('.lesson-item');
    items.forEach(it => it.classList.remove('active'));
    const active = lessonsListEl.querySelector(`.lesson-item[data-index="${currentIndex}"]`);
    if (active) active.classList.add('active');
}

function loadLesson(index) {
    if (index < 0 || index >= lessons.length) return;
    currentIndex = index;
    const ls = lessons[index];

    lessonTitleEl.textContent = ls.title;
    lessonMetaEl.textContent = `${ls.type === 'video' ? 'Видео' : 'Статья'} • ${ls.duration}`;

    // Очистим контент
    lessonContentEl.innerHTML = '';

    if (ls.type === 'article') {
        const wrapper = document.createElement('div');
        wrapper.innerHTML = ls.content;
        lessonContentEl.appendChild(wrapper);
    } else if (ls.type === 'video') {
        const videoWrap = document.createElement('div');
        videoWrap.className = 'lesson-video';
        const iframe = document.createElement('iframe');
        // Если videoId пустой, показываем плейсхолдер
        if (ls.videoId && ls.videoId !== 'VIDEO_ID_1' && ls.videoId !== 'VIDEO_ID_2') {
            iframe.src = `https://www.youtube.com/embed/${ls.videoId}`;
        } else {
            // Плейсхолдер: пустой iframe без src, с сообщением под ним
            iframe.src = '';
        }
        iframe.title = ls.title;
        iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
        iframe.allowFullscreen = true;
        videoWrap.appendChild(iframe);

        // Если нет реального ID — добавим текст-заменитель
        if (!ls.videoId || ls.videoId.startsWith('VIDEO_ID')) {
            const placeholder = document.createElement('div');
            placeholder.style.padding = '18px';
            placeholder.style.color = '#fff';
            placeholder.style.position = 'absolute';
            placeholder.style.left = '0';
            placeholder.style.right = '0';
            placeholder.style.top = '0';
            placeholder.style.bottom = '0';
            placeholder.style.display = 'flex';
            placeholder.style.alignItems = 'center';
            placeholder.style.justifyContent = 'center';
            placeholder.style.fontSize = '16px';
            placeholder.style.background = 'linear-gradient(180deg, rgba(0,0,0,0.35), rgba(0,0,0,0.35))';
            placeholder.textContent = 'Видео будет добавлено позже';
            videoWrap.appendChild(placeholder);
        }

        lessonContentEl.appendChild(videoWrap);
    }

    updateActiveInList();

    // Показываем/скрываем навигацию
    actionsEl.style.display = 'flex';
    prevBtn.disabled = currentIndex === 0;
    nextBtn.disabled = currentIndex === lessons.length - 1;

    // Скроллим к началу контента на мобильных
    if (window.innerWidth < 980) {
        window.scrollTo({ top: document.querySelector('.lesson-view').offsetTop - 12, behavior: 'smooth' });
    }
}

// Навигация
prevBtn.addEventListener('click', () => {
    if (currentIndex > 0) loadLesson(currentIndex - 1);
});
nextBtn.addEventListener('click', () => {
    if (currentIndex < lessons.length - 1) loadLesson(currentIndex + 1);
});

// Утилиты
function escapeHtml(str) {
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
}

// Инициализация страницы
document.addEventListener('DOMContentLoaded', () => {
    renderTracklist();

    // Если в URL есть параметр lesson (1..n), откроем соответствующий урок
    (function handleQuery() {
        const params = new URLSearchParams(location.search);
        const lessonParam = params.get('lesson');
        if (lessonParam) {
            const idx = parseInt(lessonParam, 10) - 1;
            if (!isNaN(idx) && idx >= 0 && idx < lessons.length) {
                loadLesson(idx);
                return;
            }
        }
        loadLesson(0);
    })();
});