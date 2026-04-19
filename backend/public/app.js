const API = "/api";

// Guardar token
let token = localStorage.getItem("token");

// LOGIN
function login() {
  fetch(API + "/auth/login", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({
      username: document.getElementById("username").value,
      password: document.getElementById("password").value
    })
  })
  .then(res => res.json())
  .then(data => {
    token = data.token;
    localStorage.setItem("token", token);
    alert("Login exitoso");
  });
}

// CREAR POST
function createPost() {
  fetch(API + "/posts", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`
    },
    body: JSON.stringify({
      title: document.getElementById("title").value,
      content: document.getElementById("content").value
    })
  })
  .then(res => res.json())
  .then(() => alert("Post creado"));
}

// CARGAR POSTS
if (document.getElementById("posts")) {
  fetch(API + "/posts")
    .then(res => res.json())
    .then(posts => {
      const container = document.getElementById("posts");
      posts.forEach(p => {
        const div = document.createElement("div");
        div.innerHTML = `<a href="post.html?id=${p._id}">${p.title}</a>`;
        container.appendChild(div);
      });
    });
}

// CARGAR POST INDIVIDUAL
const params = new URLSearchParams(window.location.search);
const postId = params.get("id");

if (postId && document.getElementById("title")) {
  fetch(API + "/posts/" + postId)
    .then(res => res.json())
    .then(post => {
      document.getElementById("title").innerText = post.title;
      document.getElementById("content").innerText = post.content;
    });

  fetch(API + "/comments/" + postId)
    .then(res => res.json())
    .then(comments => {
      const div = document.getElementById("comments");
      comments.forEach(c => {
        const el = document.createElement("p");
        el.innerText = `${c.author}: ${c.content}`;
        div.appendChild(el);
      });
    });
}

// AGREGAR COMENTARIO
function addComment() {
  fetch(API + "/comments", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({
      postId,
      author: document.getElementById("author").value,
      content: document.getElementById("comment").value
    })
  })
  .then(() => location.reload());
}
