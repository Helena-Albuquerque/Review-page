// Local reviews data
const reviews = [
  {
    id: 1,
    name: "Susan Smith",
    job: "Web Developer",
    img: "https://www.course-api.com/images/people/person-1.jpeg",
    text: "Working with this team was an amazing experience. The process was clear, fast, and very professional. I felt listened to at every step, and the final result exceeded my expectations.",
  },
  {
    id: 2,
    name: "Anna Johnson",
    job: "Web Designer",
    img: "https://www.course-api.com/images/people/person-2.jpeg",
    text: "I loved how easy and intuitive everything was. The design choices were modern and clean, and the attention to detail really shows. I would absolutely recommend this to anyone.",
  },
  {
    id: 3,
    name: "Peter Jones",
    job: "Intern",
    img: "https://www.course-api.com/images/people/person-4.jpeg",
    text: "As someone still learning, this was a great experience. Everything was well explained, and I always felt supported. It helped me grow both technically and professionally.",
  },
  {
    id: 4,
    name: "Bill Anderson",
    job: "Project Manager",
    img: "https://www.course-api.com/images/people/person-3.jpeg",
    text: "The results speak for themselves. Great communication, strong organization, and excellent execution from start to finish. It’s rare to find such a reliable and skilled team.",
  },
];

const img = document.getElementById("person-img");
const author = document.getElementById("author");
const job = document.getElementById("job");
const info = document.getElementById("info");

const prevBtn = document.querySelector(".prev-btn");
const nextBtn = document.querySelector(".next-btn");
const randomBtn = document.querySelector(".random-btn");

// Set starting item
let currentItem = 1;

// load initial item
window.addEventListener("DOMContentLoaded", function () {
  showPerson(currentItem);
});

// show person based on item
function showPerson() {
  const item = reviews[currentItem];
  img.src = item.img;
  author.textContent = item.name;
  job.textContent = item.job;
  info.textContent = item.text;
}
// show next person
nextBtn.addEventListener("click", function () {
  currentItem++;
  if (currentItem > reviews.length - 1) {
    currentItem = 0;
  }
  showPerson(currentItem);
});
prevBtn.addEventListener("click", function () {
  currentItem--;
  if (currentItem < 0) {
    currentItem = reviews.length - 1;
  }
  showPerson(currentItem);
});
// show random person
randomBtn.addEventListener("click", function () {
  let randomIndex = Math.floor(Math.random() * reviews.length);

  while (randomIndex === currentItem) {
    randomIndex = Math.floor(Math.random() * reviews.length);
  }

  currentItem = randomIndex;
  showPerson();
});
