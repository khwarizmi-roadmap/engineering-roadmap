
(function () {
    'use strict';

    const data = window.SKILLS_DATA;
    if (!data) return;

    const modal = document.createElement('dialog');

    modal.id = 'skill-modal';
    modal.setAttribute('aria-labelledby', 'modal-title');

    modal.innerHTML = `
        <div class="detail-shell">
            <button type="button"
                    class="detail-close"
                    aria-label="Close">×</button>

            <div class="detail-content"></div>
        </div>
    `;

    document.body.append(modal);

    const content = modal.querySelector('.detail-content');

    let id = null;
    let tab = 'Overview';

    // Protect HTML content

    const esc = v => String(v ?? '').replace(
        /[&<>"']/g,
        c => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;'
        }[c])
    );

    // Create learning topics list

    const list = items =>
        '<ul>' +
        items.map(x => '<li>' + esc(x) + '</li>').join('') +
        '</ul>';

    // Create resource links

    const link = r =>
        r && /^https?:\/\//i.test(r.url)
            ? `<a class="detail-resource"
                  href="${esc(r.url)}"
                  target="_blank"
                  rel="noopener noreferrer">
                    ${esc(r.label)} ↗
               </a>`
            : '';

    // Expandable questions and answers

    const answer = (q, a) => `
        <details class="detail-answer">
            <summary>${esc(q)}</summary>
            <p>${esc(a)}</p>
        </details>
    `;

    // Render skill details

    function render() {

        const s = data[id];

        if (!s) return;

        const done = !!window.RoadmapProgress?.isCompleted(id);

        let body = '';

        // Overview Tab

        if (tab === 'Overview') {

            body = `
                <h3>About this skill</h3>

                <p>${esc(s.summary)}</p>

                <h3>Engineering application</h3>

                <p>${esc(s.application)}</p>

                <h3>Learning topics</h3>

                ${list(s.topics || [])}

                <h3>Prerequisites</h3>

                ${list(
                    (s.prerequisites || [])
                    .map(x => data[x]?.title || x)
                    .concat(
                        s.prerequisites?.length
                        ? []
                        : ['None']
                    )
                )}
            `;
        }

        // Resources Tab

       if (tab === 'Resources') {

    body = `

        <h3>🎬 Video Courses</h3>

        <p>
            Learn through video lectures and
            educational courses.
        </p>

        <div class="detail-videos">

            ${(s.videos || []).map(link).join('')}

        </div>

        <h3>🌐 Courses and Tutorials</h3>

        ${(s.resources || []).map(link).join('')}

        <h3>📚 Books, Notes and References</h3>

        ${link(s.reference)}

        <p class="detail-note">
            External educational resources.
            Availability may depend on the provider.
        </p>
    `;
}
        // Practice Tab

        if (tab === 'Practice') {

            body = `
                <h3>Worked example</h3>

                <p>${esc(s.example)}</p>

                <h3>Practice exercise</h3>

                ${answer(s.exercise, s.solution)}
            `;
        }

        // Review Tab

        if (tab === 'Review') {

            body = `
                <h3>Review questions</h3>

                ${(s.review || [])
                    .map(x => answer(x[0], x[1]))
                    .join('')}

                <p>
                    Explain how this skill relates
                    to your engineering department.
                </p>

                ${answer('Suggested answer', s.application)}
            `;
        }

        // Main modal layout

        content.innerHTML = `

            <div class="detail-dept">
                ${esc(s.department)}
            </div>

            <h2 id="modal-title">
                ${esc(s.title)}
            </h2>

            <p class="detail-meta">

                ${esc(s.level)} ·
                ${esc(s.estimatedTime)} ·

                <span>
                    ${done ? 'Completed ✓' : 'Not completed'}
                </span>

            </p>

            <div class="detail-tabs"
                 role="group"
                 aria-label="Learning sections">

                ${['Overview', 'Resources', 'Practice', 'Review']
                    .map(t => `
                        <button type="button"
                                data-tab="${t}"
                                aria-pressed="${t === tab}">
                            ${t}
                        </button>
                    `).join('')}

            </div>

            <div class="detail-panel">
                ${body}
            </div>

            <button type="button"
                    class="detail-complete"
                    ${window.RoadmapProgress ? '' : 'disabled'}>

                ${done ? 'Completed ✓' : 'Mark as Completed'}

            </button>
        `;
    }

    // Open selected skill

    function open(card) {

        id = card.dataset.skillId;

        if (!data[id]) return;

        tab = 'Overview';

        render();

        if (!modal.open) {
            modal.showModal();
        }

        modal.scrollTop = 0;
    }

    // Keyboard accessibility

    document.querySelectorAll(
        '.skill-card[data-skill-id]'
    ).forEach(card => {

        card.tabIndex = 0;

        card.addEventListener('keydown', e => {

            if (
                e.target === card &&
                ['Enter', ' '].includes(e.key)
            ) {

                e.preventDefault();

                open(card);
            }

        });

    });

    // Open details when clicking a skill card

    document.addEventListener('click', e => {

        if (e.target.closest('button,a,input')) return;

        const card = e.target.closest(
            '.skill-card[data-skill-id]'
        );

        if (card) open(card);

    });

    // Modal interactions

    modal.addEventListener('click', e => {

        // Close modal

        if (
            e.target === modal ||
            e.target.closest('.detail-close')
        ) {

            modal.close();

            return;
        }

        // Switch between tabs

        const t = e.target.closest('[data-tab]');

        if (t) {

            tab = t.dataset.tab;

            render();

            modal.querySelector(
                '[data-tab="' + tab + '"]'
            ).focus();

            return;
        }

        // Connect with progress tracking

        if (e.target.closest('.detail-complete')) {

            const card = Array.from(
                document.querySelectorAll(
                    '.skill-card[data-skill-id]'
                )
            ).find(c => c.dataset.skillId === id);

            card?.querySelector('.complete-btn')?.click();

            render();
        }

    });

    // Reset active skill when closing

    modal.addEventListener('close', () => {

        id = null;

    });

    // Synchronize progress

    document.addEventListener('skill:progress', () => {

        if (modal.open) render();

    });

    window.addEventListener('storage', () => {

        if (modal.open) render();

    });

})();
