const features = [
  { id: '1', title: 'Seletores', thumb: 'card_01.png' },
  { id: '2', title: 'Posicionamento', thumb: 'card_02.jpg' },
  { id: '3', title: 'Fontes', thumb: 'card_03.jpg' },
  { id: '4', title: 'Flexbox', thumb: 'card_04.jpg' },
  { id: '5', title: 'Css Grid', thumb: 'card_05.jpg' },
  { id: '6', title: 'Semnântica', thumb: 'card_05.jpg' },
];

const div = document.getElementById('features');

features.forEach((feature) => {
  const article = document.createElement('article');

  article.className = 'min-w-[30%] flex-1';
  article.attributes = feature.id;

  article.innerHTML = `
        <img src="imagens/${feature.thumb}" class="w-full" />

        <p class="bg-neutral-800 p-[6px] text-white">${feature.title}</p>
    `;

  div.appendChild(article);
});
