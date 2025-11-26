// 欢迎浮窗功能
const welcomeOverlay = document.getElementById('welcomeOverlay');
const closeWelcome = document.getElementById('closeWelcome');
const mainContent = document.querySelector('.main-content');

// 搜索功能元素
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const searchResults = document.getElementById('searchResults');

// 模拟文章数据
const articles = [
    {
        title: "JavaScript 学习笔记",
        content: "关于 JavaScript 的一些学习心得和技巧...",
        tags: ["编程", "JavaScript", "前端"],
        link: "#"
    },
    {
        title: "现代网页设计趋势",
        content: "探讨当前网页设计的最新趋势和发展方向...",
        tags: ["设计", "UI", "用户体验"],
        link: "#"
    },
    {
        title: "我的学习方法论",
        content: "分享我个人的学习方法和效率技巧...",
        tags: ["生活", "思考", "个人成长"],
        link: "#"
    },
    {
        title: "数据库优化实践",
        content: "在实际项目中优化数据库性能的经验...",
        tags: ["技术", "后端", "数据库"],
        link: "#"
    }
];

// 关闭欢迎浮窗
closeWelcome.addEventListener('click', function() {
    welcomeOverlay.classList.remove('active');
    
    setTimeout(() => {
        mainContent.classList.add('visible');
    }, 300);
    
    localStorage.setItem('welcomeShown', 'true');
});

// 搜索功能
function performSearch() {
    const searchTerm = searchInput.value.toLowerCase().trim();
    
    if (searchTerm === '') {
        searchResults.classList.remove('active');
        return;
    }
    
    const filteredArticles = articles.filter(article => {
        return article.title.toLowerCase().includes(searchTerm) ||
               article.content.toLowerCase().includes(searchTerm) ||
               article.tags.some(tag => tag.toLowerCase().includes(searchTerm));
    });
    
    displaySearchResults(filteredArticles, searchTerm);
}

function displaySearchResults(results, searchTerm) {
    searchResults.innerHTML = '';
    
    if (results.length === 0) {
        searchResults.innerHTML = '<div class="result-item">没有找到相关文章</div>';
    } else {
        results.forEach(article => {
            const resultItem = document.createElement('div');
            resultItem.className = 'result-item';
            resultItem.innerHTML = `
                <h4>${highlightText(article.title, searchTerm)}</h4>
                <p>${highlightText(article.content, searchTerm)}</p>
                <small>标签: ${article.tags.map(tag => highlightText(tag, searchTerm)).join(', ')}</small>
            `;
            resultItem.addEventListener('click', () => {
                // 这里可以添加跳转到文章页面的逻辑
                alert(`跳转到: ${article.title}`);
                searchResults.classList.remove('active');
                searchInput.value = '';
            });
            searchResults.appendChild(resultItem);
        });
    }
    
    searchResults.classList.add('active');
}

// 高亮搜索关键词
function highlightText(text, searchTerm) {
    if (!searchTerm) return text;
    
    const regex = new RegExp(`(${searchTerm})`, 'gi');
    return text.replace(regex, '<mark>$1</mark>');
}

// 搜索事件监听
searchBtn.addEventListener('click', performSearch);

searchInput.addEventListener('keyup', (e) => {
    if (e.key === 'Enter') {
        performSearch();
    }
});

// 点击页面其他区域关闭搜索结果
document.addEventListener('click', (e) => {
    if (!searchContainer.contains(e.target)) {
        searchResults.classList.remove('active');
    }
});

// 页面加载时检查保存的设置
window.addEventListener('DOMContentLoaded', function() {
    const welcomeShown = localStorage.getItem('welcomeShown');
    if (welcomeShown === 'true') {
        welcomeOverlay.classList.remove('active');
        mainContent.classList.add('visible');
    }
    
    // 确保视频播放
    const bgVideo = document.getElementById('bgVideo');
    bgVideo.play().catch(error => {
        console.log('视频自动播放被阻止:', error);
    });
});

// 平滑滚动导航
document.addEventListener('DOMContentLoaded', function() {
    document.querySelectorAll('.main-nav a').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});

// 视频错误处理
const bgVideo = document.getElementById('bgVideo');
bgVideo.addEventListener('error', function() {
    console.error('视频加载失败，请检查文件路径');
    // 可以在这里添加备用背景图片
});

// 在现有代码基础上添加：

// 后端API地址（本地开发时）
const API_BASE = 'https://mir-lunto-b09fkuzli-mir-luntos-projects.vercel.app/api';
// 部署后改为你的Vercel域名，如：https://your-app.vercel.app/api

// 评论功能
async function loadComments() {
  try {
    const response = await fetch(`${API_BASE}/comments`);
    const result = await response.json();
    
    if (result.success) {
      displayComments(result.data);
    }
  } catch (error) {
    console.error('加载评论失败:', error);
  }
}

function displayComments(comments) {
  const commentsContainer = document.getElementById('commentsContainer');
  if (!commentsContainer) return;

  commentsContainer.innerHTML = comments.map(comment => `
    <div class="comment-item">
      <div class="comment-header">
        <strong>${comment.name}</strong>
        <span class="comment-time">${comment.time}</span>
      </div>
      <div class="comment-content">${comment.content}</div>
    </div>
  `).join('');
}

async function submitComment(name, content) {
  try {
    const response = await fetch(`${API_BASE}/comments`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name, content })
    });
    
    const result = await response.json();
    
    if (result.success) {
      await loadComments(); // 重新加载评论
      return true;
    } else {
      alert(result.message || '发布失败');
      return false;
    }
  } catch (error) {
    console.error('发布评论失败:', error);
    alert('网络错误，请稍后重试');
    return false;
  }
}

// 初始化评论功能
function initCommentSystem() {
  // 在文章部分后面添加评论界面
  const articlesSection = document.querySelector('#articles');
  if (articlesSection) {
    articlesSection.insertAdjacentHTML('afterend', `
      <section id="comments" class="content-section">
        <h2>留言区</h2>
        <div class="comment-form">
          <input type="text" id="commentName" placeholder="你的名字" maxlength="20">
          <textarea id="commentContent" placeholder="留下你的想法..." maxlength="500"></textarea>
          <button id="submitComment">发布留言</button>
        </div>
        <div id="commentsContainer" class="comments-list">
          <!-- 评论会动态加载到这里 -->
        </div>
      </section>
    `);

    // 添加提交事件
    document.getElementById('submitComment').addEventListener('click', async () => {
      const name = document.getElementById('commentName').value.trim();
      const content = document.getElementById('commentContent').value.trim();
      
      if (!name || !content) {
        alert('请填写姓名和内容');
        return;
      }

      const success = await submitComment(name, content);
      if (success) {
        document.getElementById('commentName').value = '';
        document.getElementById('commentContent').value = '';
      }
    });

    // 加载已有评论
    loadComments();
  }
}

// 在DOM加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
  // 你现有的代码...
  
  // 初始化评论系统
  initCommentSystem();
});