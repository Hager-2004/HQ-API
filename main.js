async function getposts(){
    const container = document.getElementById("posts-container");
    const loading = document.getElementById("loading");
    // إظهار رسالة التحميل وتفريغ المحتوى القديم
    loading.style.display = "block";
    container.innerHTML = "";

  try{
const response = await fetch("https://jsonplaceholder.typicode.com/posts");
if(!response.ok){
      throw new Error("request failed");
}

const posts = await response.json();

const limitedPosts = posts.slice(0, 10);
limitedPosts.forEach(post => {
    // 1. إنشاء العنصر
    const postElement = document.createElement("div");
    postElement.className = "post-card"; // لإعطائه تنسيق جميل
    
    // 2. وضع المحتوى
    postElement.innerHTML = `
        <h3>${post.title}</h3>
        <p>اضغط لمعرفة رقم التعريف (ID)...</p>
    `;
// 3. إضافة خاصية الضغط
    postElement.onclick = function() {
        alert("لقد ضغطت على المنشور رقم: " + post.id + "\n\nالعنوان: " + post.title);
    };

    // 4. إضافته للحاوية الرئيسية
    container.appendChild(postElement);
});
  
  }
  catch(error) {
  alert(error);

  
} finally {
        // 5.  إخفاء رسالة التحميل في كل الأحوال
        loading.style.display = "none";
    }
}

