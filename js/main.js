// Load posts
async function loadPosts() {
  const res = await fetch("posts.json");
  const posts = await res.json();

  const postList = document.getElementById("post-list");
  if (postList) {
    postList.innerHTML = posts.map(post => `
      <div class="card mb-4">
        <div class="card-body">
          <h2 class="card-title">${post.title}</h2>
          <p class="text-muted">${post.date} • ${post.category}</p>
          <p>${post.excerpt}</p>
          <a href="post.html?id=${post.id}" class="btn btn-primary">Read More →</a>
        </div>
      </div>
    `).join("");
  }

  // Single Post Page
  const postContent = document.getElementById("post-content");
  if (postContent) {
    const urlParams = new URLSearchParams(window.location.search);
    const id = parseInt(urlParams.get("id"));
    const post = posts.find(p => p.id === id);

    if (post) {
      postContent.innerHTML = `
        <h1>${post.title}</h1>
        <p class="text-muted">${post.date} • ${post.category}</p>
        <p>${post.content}</p>
      `;
    } else {
      postContent.innerHTML = "<p>Post not found.</p>";
    }
  }
}

loadPosts();
