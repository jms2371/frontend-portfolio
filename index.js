import { posts } from './posts.js'

const container = document.getElementById("project-links")
const toggleBtn = document.getElementById("toggle-btn")
let isExpanded = false


function renderPosts() {
    if (!container) return

    let poststoDisplay = posts.slice(0, 3) 
    if(toggleBtn && isExpanded){
        poststoDisplay = posts
           }
        const postHtmlString = poststoDisplay.map(post => `
        <article class="post-card">
            <a href="${post.link}" target="_blank" rel="noopener noreferrer">
                <div class="post-image-wrap">
                <img 
                class="post-image" 
                src="${post.image}" 
                alt="${post.title}"
                width="374"
                height="232"
                decoding="sync">
                </div>
                <div class="post-text">
                    <p class="post-date">${post.date}</p>
                    <h3>${post.title}</h3>
                    <p class="post-description">${post.description}</p>
                </div>
            </a>
        </article>
        `).join('')


    if (toggleBtn) {
        toggleBtn.textContent = isExpanded ? "View Less" : "View More"
    }
    

    
    container.innerHTML = postHtmlString
   
}

function toggleExpanded() {
    isExpanded = !isExpanded
    renderPosts()
}

if(toggleBtn) {
    toggleBtn.addEventListener('click', toggleExpanded)
}

renderPosts()
    

