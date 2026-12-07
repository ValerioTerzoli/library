const libraryArr = [];

function Book(title, author, pages, readStatus) {
    this.id = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.readStatus = readStatus;
}

Book.prototype.toggleReadStatus = function() {
    this.readStatus = !this.readStatus;
}

function addToLibrary(title, author, pages, readStatus) {
    libraryArr.push(new Book(title, author, pages, readStatus));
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
        if(readButton.classList.contains("read")) {
            readButton.textContent = "Not yet read";
            book.toggleReadStatus();
            console.log(book.readStatus);
        }
        else {
            readButton.textContent = "Already read";
            book.toggleReadStatus();
            console.log(book.readStatus);
        }
        readButton.classList.toggle("read");
    });
    card.appendChild(readButton);
    card.dataset.id = book.id;
    const deleteBtn = document.createElement("button");
    deleteBtn.classList.add("delete");
    deleteBtn.textContent = "X";
    deleteBtn.addEventListener("click", () => {
        libraryArr.splice(libraryArr.findIndex(book => card.dataset.id == book.id), 1);
        document.getElementById("bookContainer").remove();
        displayLibrary(libraryArr);
    });
    card.appendChild(deleteBtn);
    parent.appendChild(card);
}

function displayLibrary(array) {
    const container = document.createElement("div");
    container.id = "bookContainer";
    array.forEach(book => createCard(book, container));
    document.body.appendChild(container);
}

document.getElementById("submit").addEventListener("click", (e) => {
    e.preventDefault();
    if(document.querySelector("form").checkValidity()) {
        addToLibrary(document.getElementById("title").value, document.getElementById("author").value, document.getElementById("pages").value, false);
        document.getElementById("bookContainer").remove();
        displayLibrary(libraryArr);
        document.getElementById("addBook").close();
    }
});




addToLibrary("Fortnite", "Squibert", "67", false);
addToLibrary("Fortnite", "Squibert", "68", false);
addToLibrary("Fortnite", "Squibert", "69", false);
addToLibrary("Fortnite", "Squibert", "70", false);
addToLibrary("Fortnite", "Squibert", "71", false);
addToLibrary("Fortnite", "Squibert", "72", false);
addToLibrary("Fortnite", "Squibert", "73", false);

displayLibrary(libraryArr);