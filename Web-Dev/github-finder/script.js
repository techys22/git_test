const usernameInput = document.getElementById('username-input');
const searchBtn = document.getElementById('search-btn');
const profileCard = document.getElementById('profile-card');
const reposSection = document.getElementById('repos-section');
const errorDiv = document.getElementById('error');
const loadingDiv = document.getElementById('loading');

async function searchUser(username) {
    // Show loading
    loadingDiv.style.display = 'block';
    profileCard.style.display = 'none';
    reposSection.style.display = 'none';
    errorDiv.style.display = 'none';

    try {
        // Fetch user data and repos simultaneously!
        const [userRes, reposRes] = await Promise.all([
            fetch(`https://api.github.com/users/${username}`),
            fetch(`https://api.github.com/users/${username}/repos?sort=stars&per_page=5`)
        ]);

        if(!userRes.ok) throw new Error('User not found!');

        const user = await userRes.json();
        const repos = await reposRes.json();

        displayProfile(user);
        displayRepos(repos);

    } catch(error) {
        errorDiv.textContent = error.message;
        errorDiv.style.display = 'block';
    } finally {
        loadingDiv.style.display = 'none';
    }
}

function displayProfile(user) {
    document.getElementById('avatar').src = user.avatar_url;
    document.getElementById('name').textContent =
        user.name || user.login;
    document.getElementById('bio').textContent =
        user.bio || 'No bio available';
    document.getElementById('repos').textContent =
        user.public_repos;
    document.getElementById('followers').textContent =
        user.followers;
    document.getElementById('following').textContent =
        user.following;
    document.getElementById('location').textContent =
        user.location ? `📍 ${user.location}` : '';
    document.getElementById('github-link').href =
        user.html_url;

    profileCard.style.display = 'flex';
}

function displayRepos(repos) {
    if(repos.length === 0) return;

    // Using map + join to render repo cards!
    document.getElementById('repos-list').innerHTML =
        repos.map(repo => `
            <div class="repo-card">
                <div class="repo-name">📁 ${repo.name}</div>
                <div class="repo-desc">
                    ${repo.description || 'No description'}
                </div>
                <div class="repo-stats">
                    <span>⭐ ${repo.stargazers_count}</span>
                    <span>🍴 ${repo.forks_count}</span>
                    <span>💻 ${repo.language || 'N/A'}</span>
                </div>
            </div>
        `).join('');

    reposSection.style.display = 'block';
}

// Event listeners
searchBtn.addEventListener('click', () => {
    const username = usernameInput.value.trim();
    if(username) searchUser(username);
});

usernameInput.addEventListener('keypress', (e) => {
    if(e.key === 'Enter') {
        const username = usernameInput.value.trim();
        if(username) searchUser(username);
    }
});

// Search your own profile on load!
// searchUser('techys22');