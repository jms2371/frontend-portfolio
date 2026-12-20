import { posts } from './posts.js'

const LANGUAGE_STORAGE_KEY = 'learningJournalLanguage'
const DEFAULT_LANGUAGE = 'en'

const translations = {
    en: {
        home: 'Home',
        aboutMe: 'About Me',
        primaryNavigation: 'Primary navigation',
        languageSelector: 'Language selection',
        logoAlt: 'A black chat bubble with a smile',
        projects: 'Projects',
        recentProjects: 'Projects',
        projectLanguageNote: 'Project demos are currently available in English only.',
        journeyTitle: 'My journey in Frontend Development',
        heroDescription: "This portfolio brings together projects I've built while studying frontend development, applying what I've learned about HTML, CSS, JavaScript and React to practical applications.",
        articleIntroduction: "This portfolio brings together projects I've built while studying frontend development, applying what I've learned about HTML, CSS, JavaScript and React to practical applications.",
        articleImageAlt: 'Laptop displaying code in a dimly lit room',
        committedHeading: 'Background in programming',
        committedParagraph1: 'My introduction to programming came through university coursework in computer science, where I studied web development and Python and gained some exposure to PHP.',
        committedParagraph2: 'I later returned to web development through independent study, focusing primarily on JavaScript and React.',
        startedHeading: 'Building applications',
        startedParagraph1: 'My projects range from responsive websites and interactive interfaces to applications incorporating external APIs, state management, client-side routing and authentication.',
        startedParagraph2: "I'm interested in how application functionality, information structure and interface design influence the way people interact with software.",
        aboutSubtitle: 'Bilingual professional · Frontend development',
        aboutIntroduction: "I'm based in Tokyo, with a professional background in education, international program coordination, interpreting, and digital content localization. I'm currently developing my skills in frontend development through hands-on projects and continued study.",
        developmentApproach: 'My approach to development',
        developmentApproachParagraph1: "I enjoy figuring out how things work and building tools that make information easier to navigate. I'm particularly interested in how the structure and design of an interface affect the way people use it.",
        developmentApproachParagraph2: 'I apply what I learn through independent projects.',
        professionalBackground: 'My professional background',
        professionalBackgroundParagraph1: "Since beginning my career in Japan, I've worked with international students, provided interpreting and translation services, and worked on the English-language localization of Japanese digital publications.",
        professionalBackgroundParagraph2: 'Working between English and Japanese has been a consistent part of my professional life, across both interpersonal and digital contexts.',
        profileAlt: 'Portrait photo of Jake Socolow',
        viewMore: 'View More',
        viewLess: 'View Less',
        titles: {
            home: 'Home | My Learning Journal',
            about: 'About Me | My Learning Journal',
            article: 'Frontend Development | My Learning Journal'
        }
    },
    ja: {
        home: 'ホーム',
        aboutMe: 'プロフィール',
        primaryNavigation: 'メインナビゲーション',
        languageSelector: '言語選択',
        logoAlt: '笑顔が描かれた黒い吹き出し',
        projects: '制作実績',
        recentProjects: '制作実績',
        projectLanguageNote: '各プロジェクトのデモは英語版のみです。',
        journeyTitle: 'フロントエンド開発への道',
        heroDescription: 'フロントエンド開発の学習を通じて制作したプロジェクトを紹介しています。HTML、CSS、JavaScript、Reactで学んだ知識を、実際のアプリケーション制作に活かしています。',
        articleIntroduction: 'フロントエンド開発の学習を通じて制作したプロジェクトを紹介しています。HTML、CSS、JavaScript、Reactで学んだ知識を、実際のアプリケーション制作に活かしています。',
        articleImageAlt: '薄暗い部屋でコードが表示されたノートパソコン',
        committedHeading: 'プログラミングの学習経験',
        committedParagraph1: '大学在学中にコンピュータサイエンスの授業を履修し、Web開発やPythonの基礎を学び、PHPにも触れました。',
        committedParagraph2: 'その後、独学でWeb開発の学習を再開し、主にJavaScriptとReactを中心に取り組んできました。',
        startedHeading: 'アプリケーション開発',
        startedParagraph1: 'レスポンシブなWebサイトやインタラクティブなUIから、外部API、状態管理、クライアントサイドルーティング、認証などを取り入れたアプリケーションまで、さまざまなプロジェクトを制作してきました。',
        startedParagraph2: 'アプリケーションの機能や情報の構成、UIデザインが、ユーザーの操作や使い方にどのような影響を与えるかに関心があります。',
        aboutSubtitle: '日英バイリンガル · フロントエンド開発',
        aboutIntroduction: '東京を拠点に、教育、国際交流プログラムの運営、通訳、デジタルコンテンツのローカライズなどの仕事に携わってきました。現在は、個人での制作や学習を通じて、フロントエンド開発のスキルを磨いています。',
        developmentApproach: '開発への取り組み',
        developmentApproachParagraph1: '物事の仕組みを理解することや、情報をより分かりやすく整理できるツールを作ることが好きです。特に、UIの構成やデザインが使いやすさにどう影響するかに関心があります。',
        developmentApproachParagraph2: '学んだことを個人開発のプロジェクトに活かしています。',
        professionalBackground: 'これまでの経験',
        professionalBackgroundParagraph1: '日本でのキャリアを通じて、留学生のサポート、通訳・翻訳、日本のデジタル出版物の英語版ローカライズなどに携わってきました。',
        professionalBackgroundParagraph2: '対面でのコミュニケーションからデジタルコンテンツの制作まで、一貫して日本語と英語の両方を使う仕事に取り組んできました。',
        profileAlt: 'Jake Socolowのプロフィール写真',
        viewMore: 'もっと見る',
        viewLess: '閉じる',
        titles: {
            home: 'ホーム | My Learning Journal',
            about: 'プロフィール | My Learning Journal',
            article: 'フロントエンド開発 | My Learning Journal'
        }
    }
}

const container = document.getElementById('project-links')
const toggleBtn = document.getElementById('toggle-btn')
const page = document.body.dataset.page || 'home'
let isExpanded = false
let currentLanguage = getSavedLanguage()

function getSavedLanguage() {
    try {
        const savedLanguage = localStorage.getItem(LANGUAGE_STORAGE_KEY)
        return savedLanguage === 'ja' || savedLanguage === 'en' ? savedLanguage : DEFAULT_LANGUAGE
    } catch {
        return DEFAULT_LANGUAGE
    }
}

function saveLanguage(language) {
    try {
        localStorage.setItem(LANGUAGE_STORAGE_KEY, language)
    } catch {
        // The language still changes for the current page if storage is unavailable.
    }
}

function renderPosts() {
    if (!container) return

    const postsToDisplay = toggleBtn && !isExpanded ? posts.slice(0, 3) : posts
    container.innerHTML = postsToDisplay.map(post => `
        <article class="post-card">
            <a href="${post.link}" target="_blank" rel="noopener noreferrer">
                <div class="post-image-wrap">
                    <img class="post-image" src="${post.image}" alt="${post.title.replace(/"/g, '&quot;')}" width="374" height="232">
                </div>
                <div class="post-text">
                    <h3>${post.title}</h3>
                    <p class="post-description">${currentLanguage === 'ja' ? post.descriptionJa : post.description}</p>
                </div>
            </a>
        </article>
    `).join('')

    if (toggleBtn) {
        toggleBtn.textContent = translations[currentLanguage][isExpanded ? 'viewLess' : 'viewMore']
        toggleBtn.setAttribute('aria-expanded', String(isExpanded))
    }
}

function updateLanguage(language, persist = true) {
    currentLanguage = language
    const copy = translations[language]

    document.documentElement.lang = language
    document.title = copy.titles[page]

    document.querySelectorAll('[data-i18n]').forEach(element => {
        element.textContent = copy[element.dataset.i18n]
    })
    document.querySelectorAll('[data-i18n-alt]').forEach(element => {
        element.alt = copy[element.dataset.i18nAlt]
    })
    document.querySelectorAll('[data-i18n-aria-label]').forEach(element => {
        element.setAttribute('aria-label', copy[element.dataset.i18nAriaLabel])
    })
    document.querySelectorAll('[data-language]').forEach(button => {
        button.setAttribute('aria-pressed', String(button.dataset.language === language))
    })

    renderPosts()
    if (persist) saveLanguage(language)
}

document.querySelectorAll('[data-language]').forEach(button => {
    button.addEventListener('click', () => updateLanguage(button.dataset.language))
})

if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
        isExpanded = !isExpanded
        renderPosts()
    })
}

updateLanguage(currentLanguage, false)
