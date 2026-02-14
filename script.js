const myLibrary = [];

// Permet de créer des livres en méttant le titre, l'auteur et le nombre de pages
function Book(title,author,pages,read) {
    this.title = title,
    this.author = author,
    this.pages = pages,
    this.read = read,
    this.id = crypto.randomUUID()
}

Book.prototype.readOrNot = function () {
  return this.read ? "read" : "not read yet";
};

// Création de livres
let book1 = new Book("Clean Code","Robert",464,false)
let book2 = new Book("Eloquent JavaScript","Marijn",472,false)
let book3 = new Book("Hello","Gilbert",500,false)

// Fonction permettant d'ajouter les livres crées dans la liste myLibrary
function addBookToLibrary(book) {
  // take params, create a book then store it in the array
  myLibrary.push(book)
  console.log(myLibrary)
}

// Fonction qui permet d'afficher les données de chaque livre depuis le DOM
function displayBook() {
    const bookTable = document.querySelector("tbody") 

    bookTable.innerHTML = ""; // reset seulement la parti tbody avant de re-render

    console.log(myLibrary)
    for(let i = 0; i < myLibrary.length;i++) {
        
        const bookRow = document.createElement("tr")
        bookRow.classList.add("tableRow")

        const bookCell1 = document.createElement("td")
        bookCell1.textContent = myLibrary[i].title
        
        const bookCell2 = document.createElement("td")
        bookCell2.textContent = myLibrary[i].author
        
        const bookCell3 = document.createElement("td")
        bookCell3.textContent = myLibrary[i].pages

        const bookCell4 = document.createElement("td")
        bookCell4.textContent = myLibrary[i].readOrNot()
        
        // On est dans la loop et on est du coup dans un objet g ajouté le boutton remove pour du coup chaque objet du coup j'associe le boutton remove avec l'id de l'objet comme ca au moment où je vais cliquer sur un boutton remove ca va me donner un ID et cet ID je le compare avec tous les ID des livres crée et si ca match un des livre et bah c celui la qui est supprimé
        const button = document.createElement("button")
        button.textContent = "remove"
        button.dataset.id = myLibrary[i].id 
        console.log(myLibrary[i])
        console.log(button.dataset.id)

        bookCell1.appendChild(button)
        bookRow.appendChild(bookCell1)
        bookRow.appendChild(bookCell2)
        bookRow.appendChild(bookCell3)
        bookRow.appendChild(bookCell4)
        bookTable.appendChild(bookRow)
    }
}

// Fonction qui permet d'ajouter des livres graces aux entrées de l'utilisateur dans le formulaire
function addBook() {
    document.querySelector(".myForm").addEventListener("submit",function(event){
        event.preventDefault();
        const book = document.querySelector(".bookTitle").value
        const author = document.querySelector(".authorName").value
        const pages = document.querySelector(".numOfPages").value
        const readOrNot = document.querySelector(".readOrNot").checked

        // Ajouter livre dans la library 
        let newBook = new Book(book,author,pages,readOrNot)
        console.log(myLibrary.length)
        addBookToLibrary(newBook) // push dans myLibrary
        console.log(myLibrary.length)
        displayBook() // relit myLibrary et affiche
    })
}

function identifyRemoveButton() {
    const tbody = document.querySelector("tbody");

    tbody.addEventListener("click", function (e) {
    if (e.target.tagName !== "BUTTON") return;

    const bookId = e.target.dataset.id; // Je capture l'id du bouton cliqué
    console.log(bookId); // ID du livre cliqué

    removeBook(bookId);  
    displayBook();  
    });
}

//Fonction qui compare l'id du livre du bouton appuyé avec l'id du livre et si c le meme on supprime l'objet de la liste
function removeBook(bookID) {
    for(let i = 0; i < myLibrary.length;i++) {
        console.log(myLibrary)
        if(myLibrary[i].id == bookID) {
            myLibrary.splice(i, 1)
            break
        }
    }
}

addBookToLibrary(book1)
addBookToLibrary(book2)
addBookToLibrary(book3)
addBook()

displayBook()

identifyRemoveButton()
















