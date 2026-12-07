const libraryArr = [];

function Book(author, title, pages, readStatus) {
    this.id = crypto.randomUUID();
    this.author = author;
    this.title = title;
    this.pages = pages;
    this.readStatus = readStatus;
}

function addToLibrary(author, title, pages, readStatus) {
    libraryArr.push(new Book(author, title, pages, readStatus));
}

function createCard(book, parent) {
    const card = document.createElement("div");
    card.classList.add("card");
    const cardTitle = document.createElement("h4");
    cardTitle.textContent = book.title;
    card.appendChild(cardTitle);
    const cardAuthor = document.createElement("p");
    cardAuthor.textContent = `by ${book.author}`;
    card.appendChild(cardAuthor);
    const cardPages = document.createElement("p");
    cardPages.textContent = `N of pages: ${book.pages}`;
    card.appendChild(cardPages);
    const readButton = document. createElement("button");
    if(book.readStatus) {
        readButton.classList.add("read");
        readButton.textContent = "Already read";
    }
    else {
        readButton.textContent = "Not yet read";
    }
    readButton.addEventListener("click", () => {
        if(readButton.classList.contains("true")) {
            readButton.textContent = "Not yet read";
        }
        else {
            readButton.textContent = "Alredy read";
        }
        readButton.classList.toggle("read");
    });
    card.appendChild(readButton);
    parent.appendChild(card);
}

