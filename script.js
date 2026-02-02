let blogs = JSON.parse(localStorage.getItem("blogs")) || [];

function addBlog() {
  const title = document.getElementById("title").value;
  const content = document.getElementById("content").value;

  if (title === "" || content === "") {
    alert("Please fill all fields");
    return;
  }

  const blog = {
    title: title,
    content: content,
    date: new Date().toLocaleString()
  };

  blogs.unshift(blog);
  localStorage.setItem("blogs", JSON.stringify(blogs));

  document.getElementById("title").value = "";
  document.getElementById("content").value = "";

  displayBlogs();
}

function displayBlogs() {
  const blogsDiv = document.getElementById("blogs");
  blogsDiv.innerHTML = "";

  blogs.forEach(blog => {
    blogsDiv.innerHTML += `
      <div class="blog">
        <h3>${blog.title}</h3>
        <div class="date">${blog.date}</div>
        <p>${blog.content}</p>
      </div>
    `;
  });
}

displayBlogs();
