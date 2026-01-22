

const forumLatest =
  'https://cdn.freecodecamp.org/curriculum/forum-latest/latest.json';
const forumTopicUrl = 'https://forum.freecodecamp.org/t/';
const forumCategoryUrl = 'https://forum.freecodecamp.org/c/';
const avatarUrl = 'https://cdn.freecodecamp.org/curriculum/forum-latest';

const allCategories = {
  299: { category: 'Career Advice', className: 'career' },
  409: { category: 'Project Feedback', className: 'feedback' },
  417: { category: 'freeCodeCamp Support', className: 'support' },
  421: { category: 'JavaScript', className: 'javascript' },
  423: { category: 'HTML - CSS', className: 'html-css' },
  424: { category: 'Python', className: 'python' },
  432: { category: 'You Can Do This!', className: 'motivation' },
  560: { category: 'Backend Development', className: 'backend' }
};

function timeAgo(timestamp) {

  const now = new Date();
    const past = new Date(timestamp);
    const diffMs = now - past; 

    const diffMinutes = Math.floor(diffMs / (1000 * 60));
    if (diffMinutes < 60) {
        return `${diffMinutes}m ago`;
    }

    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    if (diffHours < 24) {
        return `${diffHours}h ago`;
    }

    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    return `${diffDays}d ago`;
}

function viewCount(numOfView){
  let t;
  if(numOfView>=1000){
    t = Math.floor(numOfView / 1000);
    return `${t}k`;  
  }else{
    return numOfView;;

  }
}

function forumCategory(id){
    const forumCategoryUrl = "https://forum.freecodecamp.org/c";

  
  const category = allCategories.hasOwnProperty(id)
? allCategories[id]
    : { category: "General", className: "general" };

  
  const anchor = `<a class="category ${category.className}" href="${forumCategoryUrl}/${category.className}/${id}">${category.category}</a>`;

  return anchor;

}


function showLatestPosts(data) {
  const { users, topic_list } = data;

  const container = document.querySelector('#posts-container');

  const rows = topic_list.topics.map(topic => {
  
    const titleAnchor = `<a class="post-title" href="${forumTopicUrl}${topic.slug}/${topic.id}">${topic.title}</a>`;
    
   
    const categoryAnchor = forumCategory(topic.category_id, allCategories, forumCategoryUrl);

    
    const avatarsHTML = `<div class="avatar-container">${avatars(topic.posters, users)}</div>`;

    const replies = topic.posts_count - 1;
    const views = viewCount(topic.views);
    const time = timeAgo(topic.bumped_at);

    return `<tr>
      <td>${titleAnchor} ${categoryAnchor}</td>
      <td>${avatarsHTML}</td>
      <td>${replies}</td>
      <td>${views}</td>
      <td>${time}</td>
    </tr>`;
  });

  container.innerHTML = rows.join('');
}


async function fetchData() {
  try {
    const response = await fetch(forumLatest);
    const data = await response.json();
    showLatestPosts(data);
  } catch (error) {
    console.log(error);
  }
}

function avatars(posters, users) {
  const avatarUrl = "https://cdn.freecodecamp.org/curriculum/forum-latest";

  return posters.map(poster => {
   
    const userId = poster.user_id;

   
    const user = users.find(u => u.id === userId);
    if (!user) return '';

   
    let src = user.avatar_template.replace('{size}', '30');

    
    if (!src.startsWith('http')) {
      src = avatarUrl.replace(/\/$/, '') + '/' + src.replace(/^\//, '');
    }

    
    return `<img src="${src}" alt="${user.name}">`;
  }).join('');
}


** end of script.js **

