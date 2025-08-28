const mainContent = document.getElementById('content');
let dataGlobal = null;

async function loadData() {
  try {
    const response = await fetch('./data.json');
    if (!response.ok) throw new Error('Failed to fetch data.json');
    dataGlobal = await response.json();
    showPage('home');
  } catch (error) {
    mainContent.innerHTML = `<p>Error loading data: ${error.message}</p>`;
  }
}

function showPage(page) {
  if (!dataGlobal) return;

  document.body.className = page;

  const heroSection = document.querySelector('.hero');
  if (page === 'home') {
    heroSection.style.display = 'flex';
   
  } else {
    heroSection.style.display = 'none';
    switch (page) {
      case 'destination':
        showDestinations();
        break;
      case 'crew':
        showCrew();
        break;
      case 'technology':
        showTechnology();
        break;
    }
  }
}

function showDestinations() {
  const destinations = dataGlobal.destinations;
  let tabs = '';
  destinations.forEach((dest, i) => {
    tabs += `<button class="tab-button" data-index="${i}">${dest.name}</button>`;
  });

  const tabContent = (index) => `
   <div class="line"><h2>${destinations[index].name}</h2>
    <img src="${destinations[index].images.png}" alt="${destinations[index].name}"></div>
    <div class="line"><p>${destinations[index].description}</p>
    <div class="row"><p><strong>Distance:</strong> ${destinations[index].distance}</span>
    <span><strong>Travel time:</strong> ${destinations[index].travel}</span</div></div>
  `;

  mainContent.innerHTML = `
    <nav class="tabs">${tabs}</nav>
    <section class="tab-content">${tabContent(0)}</section>
  `;

  const buttons = mainContent.querySelectorAll('.tab-button');
  const contentSection = mainContent.querySelector('.tab-content');

  buttons.forEach(button => {
    button.addEventListener('click', () => {
      const idx = button.getAttribute('data-index');
      contentSection.innerHTML = tabContent(idx);
    });
  });
}
function showCrew() {
  const crew = dataGlobal.crew;
  let tabs = '';
  crew.forEach((member, i) => {
    tabs += `<button class="tab-button" data-index="${i}">${member.role}</button>`;
  });

  const tabContent = (index) => `
    <div class="crew-layout">
      <img src="${crew[index].images.png}" alt="${crew[index].name}">
      <div class="crew-text">
        <h2>${crew[index].name}</h2>
        <p>${crew[index].bio}</p>
      </div>
    </div>
  `;
  mainContent.innerHTML = `
    <nav class="tabs">${tabs}</nav>
    <section class="tab-content">${tabContent(0)}</section>
  `;

  const buttons = mainContent.querySelectorAll('.tab-button');
  const contentSection = mainContent.querySelector('.tab-content');

  buttons.forEach(button => {
    button.addEventListener('click', () => {
      const idx = button.getAttribute('data-index');
      contentSection.innerHTML = tabContent(idx);
    });
  });
}

function showTechnology() {
  const tech = dataGlobal.technology;

  const generateTabs = (activeIndex) => {
    return tech.map((item, i) =>
      `<button class="tab-button ${i === activeIndex ? 'active' : ''}" data-index="${i}">${i + 1}</button>`
    ).join('');
  };

  const tabContent = (index) => `
    <div class="technology-layout">
      <div class="tech-tabs">
        ${generateTabs(index)}
      </div>
      <div class="tech-content">
        <p class="tech-pretitle">THE TERMINOLOGY…</p>
        <h2 class="tech-title">${tech[index].name}</h2>
        <p class="tech-description">${tech[index].description}</p>
      </div>
      <div class="tech-image">
        <img src="${tech[index].images.landscape}" alt="${tech[index].name}">
      </div>
    </div>
  `;

  mainContent.innerHTML = tabContent(0);

  function bindTabEvents() {
    const buttons = mainContent.querySelectorAll('.tab-button');
    buttons.forEach(button => {
      button.addEventListener('click', () => {
        const idx = parseInt(button.getAttribute('data-index'));
        mainContent.innerHTML = tabContent(idx);
        bindTabEvents(); 
      });
    });
  }

  bindTabEvents();
}

const navButtons = document.querySelectorAll('nav button');
navButtons.forEach(button => {
  button.addEventListener('click', () => {
    const page = button.getAttribute('data-page');
    showPage(page);
  });
});

loadData();
document.addEventListener('DOMContentLoaded', () => {
  const exploreButton = document.querySelector('.hero-button');
  if (exploreButton) {
    exploreButton.addEventListener('click', () => {
      showPage('destination');
    });
  }
});