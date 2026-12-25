const header = document.getElementById('header');
const title = document.getElementById('title');
const excerpt = document.getElementById('excerpt');
const profileImg = document.getElementById('profile-img');
const authorName = document.getElementById('name');
const date = document.getElementById('date');

const animatedElements = document.querySelectorAll('.animated-bg, .animated-bg-text');

function getData() {
  const data = {
    title: 'Web Technologies lab',
    excerpt: 'This is a skeleton card',
    name: 'Mayank Bothra',
    date: 'Dec 20, 2026',
    image: 'https://picsum.photos/seed/card/700/400',
    avatar: 'https://i.pravatar.cc/100?img=12'
  };

  const headerImage = document.createElement('img');
  headerImage.src = data.image;
  headerImage.alt = 'Outdoor scenery';
  header.appendChild(headerImage);

  profileImg.style.backgroundImage = `url("${data.avatar}")`;
  profileImg.style.backgroundSize = 'cover';
  profileImg.style.backgroundPosition = 'center';

  title.textContent = data.title;
  excerpt.textContent = data.excerpt;
  authorName.textContent = data.name;
  date.textContent = data.date;

  animatedElements.forEach((element) => {
    element.classList.remove('animated-bg', 'animated-bg-text');
  });
}

setTimeout(getData, 2500);