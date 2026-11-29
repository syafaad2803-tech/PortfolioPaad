// Visitor comments and contact form local storage

(() => {
    function el(tag, text, cls) { const e = document.createElement(tag); e.textContent = text; if (cls)
        e.className = cls; return e; }
    function load() { try {
        return JSON.parse(localStorage.getItem('syafaad-comments') || '[]');
    }
    catch {
        return [];
    } }
    let comments = load();
    function showComments() { $('count').textContent = comments.length; $('comments').replaceChildren(); comments.forEach(c => { const d = el('div', '', 'comment'); if (c.avatar) {
        const im = document.createElement('img');
        im.src = c.avatar;
        im.alt = '';
        d.append(im);
    } d.append(el('strong', c.name), el('p', c.text), el('small', c.date)); $('comments').append(d); }); }
    showComments();
    $('commentForm').onsubmit = async (e) => { e.preventDefault(); const f = $('avatar').files[0]; if (f && (f.size > 5 * 1024 * 1024 || !['image/png', 'image/jpeg', 'image/webp'].includes(f.type))) {
        $('commentStatus').textContent = 'Choose a PNG, JPEG or WebP under 5 MB.';
        return;
    } let avatar = ''; try {
        if (f)
            avatar = await new Promise((resolve, reject) => { const reader = new FileReader(); reader.onload = () => resolve(reader.result); reader.onerror = reject; reader.readAsDataURL(f); });
        const next = [{ name: $('visitor').value, text: $('comment').value, date: new Date().toLocaleString(), avatar }, ...comments];
        localStorage.setItem('syafaad-comments', JSON.stringify(next));
        comments = next;
        showComments();
        e.target.reset();
        $('commentStatus').textContent = 'Comment saved in this browser.';
    }
    catch {
        $('commentStatus').textContent = 'Could not save. Try a smaller photo.';
    } };
    $('contactForm').onsubmit = e => { e.preventDefault(); try {
        localStorage.setItem('syafaad-message', JSON.stringify({ name: $('name').value, email: $('email').value, message: $('message').value }));
        $('contactStatus').textContent = 'Draft saved locally. No email was sent.';
    }
    catch {
        $('contactStatus').textContent = 'Local storage unavailable.';
    } };
})();
