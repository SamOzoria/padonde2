const toggle=document.getElementById("themeToggle");
toggle?.addEventListener("click",()=>{
const html=document.documentElement;
html.setAttribute("data-theme",html.getAttribute("data-theme")==="dark"?"light":"dark");
});

const list=document.getElementById("blogList");
if(list){
posts.forEach(post=>{
const card=document.createElement("div");
card.className="card";
card.innerHTML=`<h3>${post.title}</h3><p>${post.excerpt}</p>`;
card.onclick=()=>{
localStorage.setItem("post",JSON.stringify(post));
window.location.href="article.html";
};
list.appendChild(card);
});
}

const article=document.getElementById("articleContent");
if(article){
const post=JSON.parse(localStorage.getItem("post"));
if(post){
article.innerHTML=`<h1>${post.title}</h1>${post.content}`;
}
}
