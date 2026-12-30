// ==================== КОНСТАНТЫ И ПЕРЕМЕННЫЕ ====================

let mainContainer = document.querySelector('#main_container');
let btnBack = document.querySelectorAll('.back');
let navContainer = document.querySelector('#nav_container');
let startBookmarksBlock = document.querySelector('#start_bookmarks_block');
let content = document.querySelectorAll('.content');
content.forEach(elems => elems.style.height = getComputedStyle(content[0]).width);
let menuBlock = document.querySelectorAll('.menu_block');
let img = document.querySelectorAll('img');
let over = document.querySelector('.over');
let imgOver = document.querySelector('.imgOver');
let wrapImgSize = document.querySelector('#wrap_img_size');
let btnView = document.querySelector('#btn_view');
let blockNumTheme = document.querySelector('#block_num_theme');
let blockNumThemeSelect = blockNumTheme.querySelectorAll('#change_theme');

let arrThemeMenu = ['theme_default/menu.webp', 'theme_blue/menu.webp', 'theme_green/menu.webp', 'theme_red/menu.webp', 'theme_white/menu.webp'];

// Поиск
let blockSearh = document.querySelector('#block_searh');
blockSearh.style.top = `${content[0].getBoundingClientRect().top / 2 - blockSearh.getBoundingClientRect().height / 2}px`;
blockSearh.style.width = `${navContainer.getBoundingClientRect().width - 40}px`;
blockSearh.style.left = `${navContainer.getBoundingClientRect().left + 20}px`;

let inpSearch = document.querySelector('#search');
let btnSwitcher = document.querySelector('#change_search');
let objSearch = objJS;
let addSearch = false;


let step = 1;
let obj = {};
let strPath;
let mainChildren = mainContainer.children;
let arrBOOKMARKS;
localStorage.getItem('bookmarks') != null ? arrBOOKMARKS = JSON.parse(localStorage.getItem('bookmarks')) : arrBOOKMARKS = [];



btnSwitcher.addEventListener('change', () => {
  inpSearch.value = '';
  if (btnSwitcher.value == 'JS') objSearch = sortCategory(objJS);
  else if (btnSwitcher.value == 'HTML') objSearch = sortCategory(objHTML);
  else if (btnSwitcher.value == 'CSS') objSearch = sortCategory(objCSS);
  // else if (category.dataset.category == 'ONLINE') obj = sortCategory(objONLINE);
  //console.log(objSearch);
})


inpSearch.addEventListener('input', () => {
  addSearch = true;
  obj = { 'path': [btnSwitcher.value] };

  for (const key in objSearch) {
    if (inpSearch.value != 0 && key.toLowerCase().startsWith(inpSearch.value.toLowerCase())) {
      obj[key] = objSearch[key];
    }
    step = 1;
    renderCategory();
  }

  if (inpSearch.value != 0) {
    btnBack.forEach(elem => elem.classList.add('active'));
    navContainer.classList.add('active');
  } else {
    navContainer.classList.remove('active');
    btnBack.forEach(elem => elem.classList.remove('active'));
    step = 1;
  }

})

// ----------------------------------------------------------
//Рендерит меню категорий
for (const category of content) {
  category.addEventListener('click', function () {
    if (category.dataset.category == 'JS') obj = sortCategory(objJS);
    else if (category.dataset.category == 'HTML') obj = sortCategory(objHTML);
    else if (category.dataset.category == 'CSS') obj = sortCategory(objCSS);
    else if (category.dataset.category == 'ONLINE') obj = sortCategory(objONLINE);
    addSearch = false;
    renderCategory();
  })
}

function renderCategory(e) {
  addSearch == true ? blockSearh.classList.remove('active') : blockSearh.classList.add('active');
  btnView.style.display = '';
  btnView.classList = '';
  if (step == 1) {
    step++;
    mainContainer.innerHTML = '';
    navContainer.classList.add('active');
    if (!window.matchMedia('(max-width: 480px)').matches) blockNumTheme.style.display = 'none';
    if (!window.matchMedia('(max-width: 480px)').matches) btnBack.forEach(elem => elem.classList.add('active'));

    for (const key in obj) {

      let folder = key.split('/');

      if (key != 'path') {
        let menuBox = createElems('div', mainContainer, folder[0], 'menu_block', key);
        menuBox.style.background = `url(${arrThemeMenu[+localStorage.getItem('color')]})no-repeat center/cover`;
        menuBox.addEventListener('click', function (e) {

          step = 1;
          mainContainer.innerHTML = '';

          if (!blockSearh.classList.contains('active') && addSearch == true) blockSearh.classList.add('active');

          for (const elems of obj[this.getAttribute('data-category')]) {

            let res = elems.split(' ');

            mainContainer.insertAdjacentHTML('beforeEnd', `<div class="box" data-path="${obj.path}/${folder[1]}/${res[0]} ${res[1]}">
         <div class="head_munu">
            <span class="btn_head btn_add_save" title="добавить в избранное"></span>
            ${res[1].length > 8 ? `<a href="${res[1]}" target="_blank" title="переход по ссылке ${res[1]}" class="btn_head btn_go_site"></a>` : ``}
         </div>
            <div class="box_img">   
            <img src="${obj.path + '/' + folder[1] + '/' + res[0]}" alt="">
            </div>
         </div>`)

            document.querySelectorAll('.box').forEach(elems => elems.addEventListener('dragstart', e => e.preventDefault()));

            for (const element of mainChildren) {
              arrBOOKMARKS.filter(e => e == element.dataset.path ? element.children[0].children[0].classList.add('addBookmarks') : '');
            }
          }

          // mainContainer.addEventListener('click', HandlingTheButtonClick);

        })

      }
    }

  }

  else if (step == 2) {
    step = 1;
    mainContainer.innerHTML = '';
    btnBack.forEach(elem => elem.classList.remove('active'));
    navContainer.classList.remove('active');
    blockSearh.classList.remove('active');
    if (!window.matchMedia('(max-width: 480px)').matches) blockNumTheme.style.display = '';
  }

}

for (const elems of btnBack) elems.addEventListener('click', renderCategory);
for (const elems of btnBack) elems.addEventListener('pointerdown', e => e.stopPropagation());


// Блок закладок
startBookmarksBlock.addEventListener('click', function () {
  //btnBack.forEach(elem => elem.classList.add('active'));
  mainContainer.innerHTML = '';

  for (const elems of arrBOOKMARKS) {
    let res = elems.split(' ');
    let box = createElems('div', mainContainer, '', 'box');
    let img = createElems('img', box);
    img.src = res[0];
    img.draggable = false;

    if (res[1].length > 8) {
      let link = createElems('a', box, '', 'addLink');
      link.target = '_blank';
      link.title = `переход по ссылке ${res[1]}`;
      link.href = res[1];
      link.addEventListener('click', e => e.stopPropagation());
    }

    let del = createElems('div', box, '', 'delElems');
    del.title = 'удалить';

    del.addEventListener('click', function (e) {
      e.stopPropagation();
      del.closest('.box').remove();

      for (let i = 0; i < arrBOOKMARKS.length; i++) {
        if (arrBOOKMARKS[i].startsWith(res[0])) {
          arrBOOKMARKS.splice(i, 1);
          saveBookmarks(arrBOOKMARKS);
        }
      }

    })

  }

})

// ==================== ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ ====================
mainContainer.addEventListener('click', HandlingTheButtonClick);
//Делегирование событий для главного контейнера
function HandlingTheButtonClick(e) {
  // Обработка клика по кнопке добавления в закладки
  if (e.target.closest('span')) {

    strPath = e.target.closest('.box').dataset.path;

    if (!e.target.classList.contains('addBookmarks')) {
      arrBOOKMARKS.push(strPath);
      e.target.classList.add('addBookmarks');
    } else {
      arrBOOKMARKS = arrBOOKMARKS.filter(elem => elem != strPath);
      e.target.classList.remove('addBookmarks');
    }
    saveBookmarks(arrBOOKMARKS);
  }
  return;
}

// Создаёт DOM-элемент с параметрами
function createElems(tag, parent = null, text = '', className = '', dataAttr = null) {
  const elem = document.createElement(tag);
  if (text) elem.textContent = text;
  if (className) elem.className = className;
  if (dataAttr) elem.dataset.category = dataAttr;
  if (parent) parent.appendChild(elem);
  return elem;
}

// Безопасное сохранение закладок в localStorage
function saveBookmarks(arr) {
  try {
    localStorage.setItem('bookmarks', JSON.stringify(arr));
  } catch (e) {
    console.error('Ошибка сохранения в localStorage:', e);
  }
}

// Обработка клика по изображению для увеличения
mainContainer.addEventListener('click', e => {
  if (e.target.closest('img')) {
    addOvelrlay(e.target.src);
    btnView.style.display = '';
    // console.log(wrapImgSize.getBoundingClientRect());
  }
});

wrapImgSize.addEventListener('pointerdown', sizeImg);
function sizeImg(e) {
  let img = this.previousElementSibling;
  let style = getComputedStyle(img).width;

  if (e.target.closest('.zoom_img')) img.style.width = `${parseInt(style) + 35}px`;
  if (e.target.closest('.zoom_out_img') && parseInt(style) > 300) img.style.width = `${parseInt(style) - 35}px`;
}


function scrollImg(elems, e) {
  e.preventDefault();
  let style = getComputedStyle(elems).width;
  e.deltaY > 0 && parseInt(style) > 300 ? elems.style.width = parseInt(style) - 25 + 'px' : elems.style.width = parseInt(style) + 25 + 'px';
}

// Оверлей 
function addOvelrlay(elem) {
  over.style.display = 'flex';
  imgOver.src = elem;
}

imgOver.addEventListener('wheel', e => scrollImg(imgOver, e));
imgOver.addEventListener('click', e => e.stopPropagation());
imgOver.addEventListener('pointerdown', drag);

over.addEventListener('click', () => {
  over.style.display = 'none';
  imgOver.style.position = '';
  imgOver.style.width = '';
});

// Drag & Drop
function drag(e) {
  e.target.setPointerCapture(e.pointerId);
  this.style.cursor = 'grabbing';

  let rect = this.getBoundingClientRect();
  let y = e.clientY - rect.top;
  let x = e.clientX - rect.left;

  let positionElem = e => {
    this.style.position = 'absolute';
    e.preventDefault();
    this.style.top = `${e.clientY - y}px`;
    this.style.left = `${e.clientX - x}px`;
    this.style.transformOrigin = `${e.clientX - x}px`;
  }

  this.addEventListener('pointermove', positionElem);

  this.addEventListener('pointerup', function onPointerUp(e) {
    this.removeEventListener('pointermove', positionElem);
    this.removeEventListener('pointerup', onPointerUp);
    this.releasePointerCapture(e.pointerId);
  });
}

//Изминения вида блоков
btnView.addEventListener('click', viewBox);

function viewBox(e) {
  e.stopPropagation();
  this.classList.toggle('btn_view_active');
  document.querySelectorAll('.box').forEach(elem => elem.classList.toggle('btn_view_active'));
}

let stopTimerOut
mainContainer.addEventListener('pointerdown', (e) => {

  //if (document.querySelectorAll('.box').length != 0 && window.matchMedia('(max-width: 480px)').matches || document.querySelectorAll('.menu_block').length != 0 && window.matchMedia('(max-width: 480px)').matches) {
  if (window.matchMedia('(max-width: 480px)').matches) {
    btnBack.forEach(elem => elem.classList.add('active'));
    if (step == 1 && window.matchMedia('(max-width: 480px)').matches) btnView.style.display = 'block';

    clearTimeout(stopTimerOut);
    stopTimerOut = setTimeout(() => {
      btnView.style.display = '';
      btnBack.forEach(elem => elem.classList.remove('active'));
    }, 4000);
  }
})

// Сортировка категорий
let sortCategory = obj => Object.fromEntries(Object.entries(obj).sort());


// Переключение темы
let arrThemeElems = [document.documentElement, content[0], content[1], content[2], content[3], content[4]];

let objThemeStyle = {
  htmlStyle: ['theme_default/bg_web.webp', 'theme_blue/bg_web.webp', 'theme_green/bg_web.webp', 'theme_red/bg_web.webp', 'theme_white/bg_web.webp'],
  start_js_blockStyle: ['theme_default/block_js.webp', 'theme_blue/block_js.webp', 'theme_green/block_js.webp', 'theme_red/block_js.webp', 'theme_white/block_js.webp'],
  start_html_blockStyle: ['theme_default/block_html.webp', 'theme_blue/block_html.webp', 'theme_green/block_html.webp', 'theme_red/block_html.webp', 'theme_white/block_html.webp'],
  start_css_blockStyle: ['theme_default/block_css.webp', 'theme_blue/block_css.webp', 'theme_green/block_css.webp', 'theme_red/block_css.webp', 'theme_white/block_css.webp'],
  online_generatorStyle: ['theme_default/online.webp', 'theme_blue/online.webp', 'theme_green/online.webp', 'theme_red/online.webp', 'theme_white/online.webp'],
  start_bookmarks_blockStyle: ['theme_default/block_bookmarks.webp', 'theme_blue/block_bookmarks.webp', 'theme_green/block_bookmarks.webp', 'theme_red/block_bookmarks.webp', 'theme_white/block_bookmarks.webp'],
}


for (const elems of blockNumThemeSelect) {
  elems.addEventListener('change', () => {
    changingColorTheme(elems.value);
    localStorage.setItem('color', elems.value);
  })
}

changingColorTheme(+localStorage.getItem('color'));
blockNumThemeSelect[0].children[+localStorage.getItem('color')].setAttribute('selected', '');

function changingColorTheme(numTheme) {
  for (let i = 0; i < arrThemeElems.length; i++) {
    let arrObjThemeStyle = [];

    for (const key in objThemeStyle) {
      arrObjThemeStyle.push(objThemeStyle[key][numTheme]);
    }
    arrThemeElems[i].style.background = `url(${arrObjThemeStyle[i]}) no-repeat center/cover`;
  }
}

if (window.matchMedia('(max-width: 480px)').matches) blockNumTheme.style.display = 'none';
