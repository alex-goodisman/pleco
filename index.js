async function setup() {
    window.ui = {
        categoriesDisplay: document.getElementById('categories'),
        resultDisplay: document.getElementById('result'),
        inputBox: document.getElementById('input'),
        submitButton: document.getElementById('submit')
    };

    window.allArticles = await init();
    await nextArticle();
    window.ui.inputBox.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
            void guess();
        }
    });
    window.ui.submitButton.addEventListener('click', () => {
        void guess();
    });
}

async function nextArticle() { 
    let article = '';
    let categories = [];

    do {
        article = window.allArticles[Math.floor(Math.random() * window.allArticles.length)];
        window.article = article;
        categories = await getCategories(article);
    } while (categories.length < 5);
    
    while(window.ui.categoriesDisplay.firstChild != null) {
        window.ui.categoriesDisplay.removeChild(window.ui.categoriesDisplay.lastChild);
    }

    if (window.ui.resultDisplay.firstChild != null) {
        window.ui.resultDisplay.removeChild(window.ui.resultDisplay.firstChild);
    }

    window.ui.inputBox.value = '';

    categories.forEach((category, i) => {
        if (i > 0) {
            window.ui.categoriesDisplay.appendChild(document.createElement('br'));
        }
        window.ui.categoriesDisplay.appendChild(document.createTextNode(category));
    });
}

async function guess() {
    if (window.ui.resultDisplay.firstChild != null) {
       await nextArticle();
    } else {
        const guess = window.ui.inputBox.value;
        window.ui.inputBox.value = '';

        const text = document.createTextNode(
            guess.toLowerCase() === window.article.toLowerCase()
                ? `Congratulations! ${window.article} is correct!`
                : `The answer was: ${window.article}. You guessed: ${guess}.`
        );
        window.ui.resultDisplay.appendChild(text);
    }
}


window.onload = setup;