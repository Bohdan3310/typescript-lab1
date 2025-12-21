window.onload = () => {
  const openBtn = document.getElementById("openModal")!;
  const closeBtn = document.getElementById("closeModal")!;
  const modal = document.getElementById("modal")!;
  const postsContainer = document.getElementById("posts")!;

  openBtn.addEventListener("click", () => {
    modal.style.display = "block";
  });

  closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
  });

  window.addEventListener("scroll", () => {
    console.log("Scrolling...");
  });

  async function loadPosts() {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts");
    const posts = await res.json();
    posts.slice(0, 5).forEach((post: any) => {
      const p = document.createElement("p");
      p.textContent = post.title;
      postsContainer.appendChild(p);
    });
  }

  loadPosts();
};
