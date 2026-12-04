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