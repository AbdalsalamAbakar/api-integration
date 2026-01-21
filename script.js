const API_URL = "https://jsonplaceholder.typicode.com/posts";
const postsDiv = document.getElementById("posts");
const form = document.getElementById("postForm");

let posts = [];
let editId = null;

// Render posts
function renderPosts() {
  postsDiv.innerHTML = "";

  posts.forEach(post => {
    const div = document.createElement("div");
    div.className = "card";

    div.innerHTML = `
      <h3>${post.title}</h3>
      <p>${post.body}</p>
      <button onclick="startEdit(${post.id})">Edit</button>
    `;

    postsDiv.appendChild(div);
  });
}

// Add / Update post
form.addEventListener("submit", e => {
  e.preventDefault();

  const title = document.getElementById("title").value.trim();
  const body = document.getElementById("body").value.trim();

  if (!title || !body) return;

  if (editId === null) {
    // ADD POST
    const newPost = {
      id: Date.now(), // local ID only
      title,
      body
    };

    // Fake API call
    fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newPost)
    });

    posts.push(newPost);
  } else {
    // UPDATE POST
    const index = posts.findIndex(p => p.id === editId);

    if (index !== -1) {
      posts[index].title = title;
      posts[index].body = body;

      // Fake API call
      fetch(`${API_URL}/${editId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(posts[index])
      });
    }

    editId = null;
  }

  renderPosts();
  form.reset();
});

// Start editing
function startEdit(id) {
  const post = posts.find(p => p.id === id);
  if (!post) return;

  document.getElementById("title").value = post.title;
  document.getElementById("body").value = post.body;
  editId = id;
}
