const myLibrary = []
const tableBody = document.querySelector("tbody")
const newBook = document.querySelector(".addBook")
const dialog = document.querySelector("dialog")
const submit = document.querySelector("dialog > form > button")

function Book(title, author, pages, read, bookID){
	if (!new.target){
		throw Error("Must use 'new' operator to call this function")
	}

	this.title = title
	this.author = author
	this.pages = pages
	this.read = (read === true)
	this.bookID = bookID

	this.changeStatus = function(){
		console.log(this.read)
		if (this.read === true){
			this.read = false
		}else {this.read = true}
		console.log(this.read)
		load()
	}

}

function addBook(title, author, pages, read){
	const bookID = crypto.randomUUID()
	const newBook = new Book(title, author, pages, read, bookID)
	myLibrary.push(newBook)
}

addBook("Harry Potter and the Philosopher's Stone", "J.K. Rowling", 223, true)
addBook("Harry Potter and the Chamber of Secrets", "J.K. Rowling", 251, true)
addBook("Harry Potter and the Prisoner of Azkaban", "J.K. Rowling", 317, false)

function load(){
	tableBody.textContent = ""
	for (let book of myLibrary) {
		const removeBtn = document.createElement("button")
		const changeStatusBtn = document.createElement("button")
		const trBookInfo = document.createElement("tr")
		const thTitle = document.createElement("th")
		const tdAuthor = document.createElement("td")
		const tdPages = document.createElement("td")
		const tdRead = document.createElement("td")
		const tdActions = document.createElement("td")

		removeBtn.textContent = "Remove"
		changeStatusBtn.textContent = "Change Status"
		removeBtn.value = book.bookID
		thTitle.textContent = book.title
		tdAuthor.textContent = book.author
		tdPages.textContent = book.pages
		tdRead.textContent = book.read

		trBookInfo.appendChild(thTitle)
		trBookInfo.appendChild(tdAuthor)
		trBookInfo.appendChild(tdPages)
		trBookInfo.appendChild(tdRead)
		tdActions.appendChild(removeBtn)
		tdActions.appendChild(changeStatusBtn)
		trBookInfo.appendChild(tdActions)

		tableBody.appendChild(trBookInfo)

		changeStatusBtn.addEventListener("click", () => {
			book.changeStatus()
		})

		removeBtn.addEventListener("click", (e) => {
			for (let book of myLibrary){
				if(e.target.value === book.bookID){
					const index = myLibrary.indexOf(book)
					myLibrary.splice(index, 1)
					console.log(index)
				}
			}
			load()
		})

	}
}

load()

newBook.addEventListener("click", () => {
	dialog.showModal()
})

submit.addEventListener("click", (e) => {
	dialog.close()
	e.preventDefault()
	let title = document.querySelector("dialog > form > div > input[name='title']")
	let author = document.querySelector("dialog > form > div > input[name='author']")
	let pages = document.querySelector("dialog > form > div > input[name='pages']")
	const read = document.querySelector("dialog > form > fieldset > div > input[name='read']:checked")
	addBook(title.value, author.value, pages.value, read.value)
	load()
	title.value = ""
	author.value = ""
	pages.value = ""
	read.checked = false
})