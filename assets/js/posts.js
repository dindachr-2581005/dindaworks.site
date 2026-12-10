// posts.js — fetches one post from JSONPlaceholder with the Fetch API.
const NIM = '2581005';

// Assignment rule: use the last two NIM digits as a number 1–99 (07 → 7); if "00", use post 100.
function getPostId(nim) {
  const lastTwo = String(nim).trim().slice(-2);
  const id = parseInt(lastTwo, 10);
  if (Number.isNaN(id)) throw new Error('Invalid NIM.');
  return id === 0 ? 100 : id;
}

document.addEventListener('DOMContentLoaded', () => {
  const $ = (id) => document.getElementById(id);
  const loading = $('post-loading');
  const errorBox = $('post-error');
  const card = $('post-card');

  const postId = getPostId(NIM);
  const url = `https://jsonplaceholder.typicode.com/posts/${postId}`;

  $('info-nim').textContent = NIM;
  $('info-id').textContent = `${String(NIM).slice(-2)} → ${postId}`;
  $('info-url').textContent = url;

  function setState(state) {
    loading.classList.toggle('hidden', state !== 'loading');
    errorBox.classList.toggle('hidden', state !== 'error');
    card.classList.toggle('hidden', state !== 'success');
  }

  async function loadPost() {
    setState('loading');
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 10000); // 10-second timeout

    try {
      const response = await fetch(url, { signal: controller.signal });
      if (!response.ok) throw new Error(`The server responded with status ${response.status}.`);

      const post = await response.json();
      if (!post || typeof post !== 'object' || !post.id) throw new Error('No post was returned.');

      // textContent (not innerHTML) keeps any HTML inside the data from running
      $('post-id').textContent = post.id;
      $('post-user').textContent = post.userId ?? '-';
      $('post-title').textContent = post.title;
      $('post-body').textContent = post.body;
      $('tbl-id').textContent = post.id;
      $('tbl-title').textContent = post.title;
      $('tbl-len').textContent = `${post.body.length} characters`;
      setState('success');
    } catch (err) {
      const message = err.name === 'AbortError'
        ? 'The request took too long (timeout). Please check your internet connection.'
        : (err.message === 'Failed to fetch' ? 'Could not connect to the server. Please check your internet connection.' : err.message);
      $('post-error-msg').textContent = message;
      setState('error');
      console.warn('Failed to load post:', err);
    } finally {
      clearTimeout(timeout);
    }
  }

  $('post-retry').addEventListener('click', loadPost);
  loadPost();
});
