const input = document.querySelector('#favchap');
const button = document.querySelector('button');
const list = document.querySelector('#list');




button.addEventListener('click', function () {
    if (input.value != '') {
        displayList(input.value);
        chaptersArray.push(input.value);
        setChapterList();
        input.value = "";
        input.focus();
    }
});

function displayList(item) {

    let listItems = document.createElement('li');
    listItems.textContent = item;

    let delButton = document.createElement('button');
    delButton.textContent = '❌';
    delButton.classList.add("delete");
    delButton.addEventListener('click', function () {
        list.removeChild(listItems);
        deleteChapter(listItems.textContent);
        input.focus();
    });

    listItems.append(delButton);
    list.append(listItems);

    input.focus();
};

let chaptersArray = getChapterList() || [];

chaptersArray.forEach(chapter => {
    displayList(chapter);
});

console.log(chaptersArray);
console.log(localStorage.getItem("chapList"));

function setChapterList() {
    localStorage.setItem("chapList", JSON.stringify(chaptersArray));
}

function getChapterList() {
    return JSON.parse(localStorage.getItem("chapList"));
}

function deleteChapter(chapter) {
    chapter = chapter.slice(0, chapter.length - 1);
    chaptersArray = chaptersArray.filter((item) => item !== chapter);
    setChapterList();
}