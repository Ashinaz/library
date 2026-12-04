const myLibrary = []

function Book(title, author, pages, read, bookID){
	if (!new.target){
		throw Error("Must use 'new' operator to call this function")
	}

	this.title = title
	this.author = author
	this.pages = pages
	this.read = (read === true)
	this.bookID = bookID
}

function addBook(title, author, pages, read){
	const bookID = crypto.randomUUID()
	const newBook = new Book(title, author, pages, read, bookID)
	myLibrary.push(newBook)
}

addBook("Harry Potter and the Philosopher's Stone", "J.K. Rowling", 223, true)
addBook("Harry Potter and the Chamber of Secrets", "J.K. Rowling", 251, true)
addBook("Harry Potter and the Prisoner of Azkaban", "J.K. Rowling", 317, false)