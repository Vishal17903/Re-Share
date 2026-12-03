// document.addEventListener("DOMContentLoaded", () => {
//     fetchBooks();
//     document.getElementById("bookForm").addEventListener("submit", addBook);
// });

// // Open & Close Modal
// function openAddBookModal() {
//     document.getElementById("sellcont").style.display = "block";
// }

// function closeAddBookModal() {
//     document.getElementById("sellcont").style.display = "none";
// }

// // Fetch Books from Local Storage
// function fetchBooks() {
//     let books = JSON.parse(localStorage.getItem("books")) || [];
//     displayBooks(books);
// }

// // Display Books in Admin Panel
// function displayBooks(books) {
//     const bookList = document.getElementById("bookList");
//     bookList.innerHTML = "";
    
//     books.forEach((book, index) => {
//         const row = document.createElement("tr");
//         row.innerHTML = `
//             <td>${book.name}</td>
//             <td>${book.author}</td>
//             <td>₹${book.price}</td>
//             <td>
//                 <button onclick="deleteBook(${index})">Delete</button>
//             </td>
//         `;
//         bookList.appendChild(row);
//     });
// }

// // Add Book Function
// function addBook(event) {
//     event.preventDefault();  

//     // Get form values
//     const bookName = document.getElementById('bookName').value;
//     const author = document.getElementById('author').value;
//     const price = document.getElementById('price').value;
//     const adPrice = document.getElementById('adPrice').value;
//     const category = document.getElementById('category').value;
//     const bookImage = document.getElementById('bookImage').files[0];

//     if (!bookImage) {
//         alert("Please upload a book image.");
//         return;
//     }

//     const reader = new FileReader();
//     reader.readAsDataURL(bookImage);
//     reader.onload = function (event) {
//         const imageData = event.target.result;

//         let books = JSON.parse(localStorage.getItem("books")) || [];

//         const newBook = {
//             name: bookName,
//             author: author,
//             price: price,
//             adPrice: adPrice,
//             category: category,
//             image: imageData
//         };

//         books.push(newBook);
//         localStorage.setItem("books", JSON.stringify(books));

//         document.getElementById("bookForm").reset();
//         closeAddBookModal();
//         fetchBooks(); // Refresh the admin panel

//         // Add book to the main page dynamically
//         addBookToMainPage(newBook);
//     };
// }

// // Delete Book Function
// function deleteBook(index) {
//     let books = JSON.parse(localStorage.getItem("books")) || [];
//     books.splice(index, 1);
//     localStorage.setItem("books", JSON.stringify(books));
//     fetchBooks();
// }

// // Preview Book Image
// function previewImage(event) {
//     const imagePreview = document.getElementById("imagePreview");
//     const file = event.target.files[0];

//     if (file) {
//         const reader = new FileReader();
//         reader.onload = function (e) {
//             imagePreview.src = e.target.result;
//             imagePreview.style.display = "block";
//         };
//         reader.readAsDataURL(file);
//     }
// }

// // Add Book to Main Page (script.js Integration)
// function addBookToMainPage(book) {
//     const categoryContainer = document.getElementById(`${book.category}-cont`);

//     if (categoryContainer) {
        // const bookCard = document.createElement("div");
//         bookCard.classList.add("book-card");

//         bookCard.innerHTML = `
//             <img src="${book.image}" alt="${book.name}" class="book-image">
//             <h3>${book.name}</h3>
//             <p>By ${book.author}</p>
//             <p>₹${book.adPrice || book.price}</p>
//             <button onclick="addToCart('${book.name}', '${book.image}', '${book.adPrice || book.price}')">Add to Cart</button>
//         `;

//         categoryContainer.appendChild(bookCard);
//     } else {
//         console.error("Category container not found:", book.category);
//     }
// }


// // Add to Cart Function
// function addToCart(name, image, price) {
//     let cart = JSON.parse(localStorage.getItem("cart")) || [];
//     cart.push({ name, image, price });
//     localStorage.setItem("cart", JSON.stringify(cart));
//     alert("Book added to cart!");
// }

// function redirect(){
//     window.location.href="index.html";
// }