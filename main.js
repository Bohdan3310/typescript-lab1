var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
window.onload = () => {
    const openBtn = document.getElementById("openModal");
    const closeBtn = document.getElementById("closeModal");
    const modal = document.getElementById("modal");
    const postsContainer = document.getElementById("posts");
    openBtn.addEventListener("click", () => {
        modal.style.display = "block";
    });
    closeBtn.addEventListener("click", () => {
        modal.style.display = "none";
    });
    window.addEventListener("scroll", () => {
        console.log("Scrolling...");
    });
    function loadPosts() {
        return __awaiter(this, void 0, void 0, function* () {
            const res = yield fetch("https://jsonplaceholder.typicode.com/posts");
            const posts = yield res.json();
            posts.slice(0, 5).forEach((post) => {
                const p = document.createElement("p");
                p.textContent = post.title;
                postsContainer.appendChild(p);
            });
        });
    }
    loadPosts();
};
