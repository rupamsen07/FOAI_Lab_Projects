// UTILITIES
const setButtonLoading = (btnId, isLoading) => {
    const btn = document.getElementById(btnId);
    if (!btn) return;
    btn.disabled = isLoading;
    if (isLoading) {
        btn.dataset.originalText = btn.innerHTML;
        btn.innerHTML = 'Loading...';
    } else {
        btn.innerHTML = btn.dataset.originalText || btn.innerHTML;
    }
};

const showLoading = (containerId) => {
    const container = document.getElementById(containerId);
    container.innerHTML = '<div class="loader"></div>';
};

const showError = (containerId, message) => {
    const container = document.getElementById(containerId);
    container.innerHTML = `<div class="error-msg">⚠️ ${message}</div>`;
};

// --- 1. JOKE GENERATOR API ---
// URL: https://official-joke-api.appspot.com/random_joke
const fetchJoke = async () => {
    const isInitial = !document.getElementById('btn-get-joke').classList.contains('hidden');
    const activeBtnId = isInitial ? 'btn-get-joke' : 'btn-next-joke';
    
    setButtonLoading(activeBtnId, true);
    showLoading('joke-content');
    
    try {
        const response = await fetch('https://official-joke-api.appspot.com/random_joke');
        if (!response.ok) throw new Error('Failed to fetch joke from API');
        const data = await response.json();
        
        document.getElementById('joke-content').innerHTML = `
            <div class="joke-setup">"${data.setup}"</div>
            <div class="joke-punchline">${data.punchline}</div>
        `;
        
        if (isInitial) {
            document.getElementById('btn-get-joke').classList.add('hidden');
            document.getElementById('btn-next-joke').classList.remove('hidden');
        }
    } catch (error) {
        showError('joke-content', error.message);
    } finally {
        setButtonLoading(activeBtnId, false);
    }
};

document.getElementById('btn-get-joke').addEventListener('click', fetchJoke);
document.getElementById('btn-next-joke').addEventListener('click', fetchJoke);


// --- 2. DOG FINDER API ---
// URL: https://dog.ceo/api/breeds/image/random
let currentDogUrl = '';
const fetchDog = async () => {
    setButtonLoading('btn-get-dog', true);
    
    const copyBtn = document.getElementById('btn-copy-dog-url');
    copyBtn.classList.add('hidden'); // Hide copy button while loading
    copyBtn.textContent = 'Copy URL'; // Reset success state
    
    showLoading('dog-content');
    try {
        const response = await fetch('https://dog.ceo/api/breeds/image/random');
        if (!response.ok) throw new Error('Failed to fetch dog image');
        const data = await response.json();
        currentDogUrl = data.message;
        
        // Extract breed from URL string
        const urlParts = currentDogUrl.split('/');
        const breedIndex = urlParts.indexOf('breeds') + 1;
        let breed = 'Unknown Breed';
        
        if (breedIndex > 0 && breedIndex < urlParts.length) {
            // Reverses specific combinations (e.g. 'hound-afghan' to 'afghan hound')
            breed = urlParts[breedIndex].split('-').reverse().join(' ');
        }

        document.getElementById('dog-content').innerHTML = `
            <img src="${currentDogUrl}" alt="Random Dog" class="dog-image" />
            <div class="dog-breed">${breed}</div>
        `;
        
        copyBtn.classList.remove('hidden');
    } catch (error) {
        showError('dog-content', error.message);
    } finally {
        setButtonLoading('btn-get-dog', false);
    }
};

const copyDogUrl = async () => {
    if (!currentDogUrl) return;
    const copyBtn = document.getElementById('btn-copy-dog-url');
    const originalText = copyBtn.textContent;
    try {
        await navigator.clipboard.writeText(currentDogUrl);
        copyBtn.textContent = 'Copied!';
        setTimeout(() => {
            if (copyBtn.textContent === 'Copied!') {
                copyBtn.textContent = 'Copy URL';
            }
        }, 2000); // Revert after 2 seconds
    } catch (err) {
        console.error('Failed to copy: ', err);
        copyBtn.textContent = 'Failed';
        setTimeout(() => copyBtn.textContent = originalText, 2000);
    }
};

document.getElementById('btn-get-dog').addEventListener('click', fetchDog);
document.getElementById('btn-copy-dog-url').addEventListener('click', copyDogUrl);


// --- 3. RANDOM USER PROFILE API ---
// URL: https://randomuser.me/api/
const fetchUser = async () => {
    setButtonLoading('btn-get-user', true);
    showLoading('user-content');
    try {
        const response = await fetch('https://randomuser.me/api/');
        if (!response.ok) throw new Error('Failed to fetch user data');
        const data = await response.json();
        const user = data.results[0];
        
        const fullName = `${user.name.first} ${user.name.last}`;
        
        document.getElementById('user-content').innerHTML = `
            <div class="user-profile">
                <img src="${user.picture.large}" alt="${fullName}" class="user-avatar" />
                <div class="user-name">${fullName}</div>
                <div class="user-detail">📧 ${user.email}</div>
                <div class="user-detail">🌎 ${user.location.country}</div>
                <div class="user-detail">📞 ${user.phone}</div>
                <div class="user-detail">🎂 Age: ${user.dob.age}</div>
            </div>
        `;
    } catch (error) {
        showError('user-content', error.message);
    } finally {
        setButtonLoading('btn-get-user', false);
    }
};

document.getElementById('btn-get-user').addEventListener('click', fetchUser);


// --- 4. JSONPLACEHOLDER API ---
// URL: https://jsonplaceholder.typicode.com/posts/{id}
const fetchPost = async () => {
    setButtonLoading('btn-get-post', true);
    showLoading('post-content');
    try {
        const randomId = Math.floor(Math.random() * 100) + 1;
        const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${randomId}`);
        if (!response.ok) throw new Error('Failed to fetch post');
        const data = await response.json();
        
        document.getElementById('post-content').innerHTML = `
            <div class="post-title">${data.title}</div>
            <div class="post-body">${data.body.replace(/\n/g, '<br>')}</div>
        `;
    } catch (error) {
        showError('post-content', error.message);
    } finally {
        setButtonLoading('btn-get-post', false);
    }
};

document.getElementById('btn-get-post').addEventListener('click', fetchPost);
