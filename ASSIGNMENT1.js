class Book {
  constructor(title, author, year) {
    this.title     = title;    
    this.author    = author;  
    this.year      = year;     
    this.available = true;     
  }
}

class Library {
  constructor() {
    this.books = []; 
  }


  addBook(book) {
    this.books.push(book);
  }

  borrowBook(title) {
    let book = this.books.find(b => b.title.toLowerCase() === title.toLowerCase());

    if (!book)            return "not-found";
    if (!book.available)  return "already-borrowed";

    book.available = false;
    return "success";
  }

  returnBook(title) {
    let book = this.books.find(b => b.title.toLowerCase() === title.toLowerCase());

    if (!book)           return "not-found";
    if (book.available)  return "already-returned";

    book.available = true;
    return "success";
  }

 
  getAvailableBooks() {
    return this.books.filter(b => b.available);
  }
}


const library = new Library();



function showMsg(id, text, type) {
  const el = document.getElementById(id);
  el.textContent = text;
  el.className = "msg " + type;


  setTimeout(function () {
    el.className = "msg";
  }, 3000);
}


function addBook() {
  const title  = document.getElementById("title").value.trim();
  const author = document.getElementById("author").value.trim();
  const year   = document.getElementById("year").value.trim();


  if (!title || !author || !year) {
    showMsg("add-msg", "Please fill in all fields.", "error");
    return;
  }

  const exists = library.books.find(
    b => b.title.toLowerCase() === title.toLowerCase()
  );
  if (exists) {
    showMsg("add-msg", "A book with that title already exists.", "error");
    return;
  }

  const newBook = new Book(title, author, year);
  library.addBook(newBook);

  showMsg("add-msg", '"' + title + '" was added successfully.', "success");

  
  document.getElementById("title").value  = "";
  document.getElementById("author").value = "";
  document.getElementById("year").value   = "";

  renderBooks(); 
}



function borrowBook() {
  const title = document.getElementById("borrow-title").value.trim();

  if (!title) {
    showMsg("borrow-msg", "Please enter a book title.", "error");
    return;
  }

  const result = library.borrowBook(title);

  if (result === "success") {
    showMsg("borrow-msg", '"' + title + '" has been borrowed.', "success");
  } else if (result === "not-found") {
    showMsg("borrow-msg", "That book was not found in the library.", "error");
  } else {
    showMsg("borrow-msg", "That book is already borrowed.", "error");
  }

  document.getElementById("borrow-title").value = "";
  renderBooks();
}


function returnBook() {
  const title = document.getElementById("return-title").value.trim();

  if (!title) {
    showMsg("return-msg", "Please enter a book title.", "error");
    return;
  }

  const result = library.returnBook(title);

  if (result === "success") {
    showMsg("return-msg", '"' + title + '" has been returned.', "success");
  } else if (result === "not-found") {
    showMsg("return-msg", "That book was not found in the library.", "error");
  } else {
    showMsg("return-msg", "That book was not borrowed in the first place.", "error");
  }

  document.getElementById("return-title").value = "";
  renderBooks();
}


function renderBooks() {
  const list = document.getElementById("book-list");
  list.innerHTML = ""; 

  if (library.books.length === 0) {
    list.innerHTML = '<li class="empty-msg">No books added yet.</li>';
    return;
  }


  library.books.forEach(function (book) {
    const li = document.createElement("li");

    if (!book.available) {
      li.classList.add("unavailable"); 
    }

    li.innerHTML =
      '<div class="book-info">' +
        '<strong>' + book.title + '</strong>' +
        '<span>by ' + book.author + ' &middot; ' + book.year + '</span>' +
      '</div>' +
      '<span class="badge ' + (book.available ? "avail" : "borrowed") + '">' +
        (book.available ? "Available" : "Borrowed") +
      '</span>';

    list.appendChild(li);
  });
}