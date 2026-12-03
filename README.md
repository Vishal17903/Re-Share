📚 Re-SHARE – Used Book Buying & Selling Platform

Re-SHARE is a web-based marketplace developed to help students buy and sell second-hand academic books. It provides a simple and affordable platform where students can list their previously used books and purchase books from other students.

The project aims to reduce educational expenses, encourage book reuse, and promote sustainable learning.

🚀 Features

- **User Authentication:** User registration and login with JWT-based authentication.
- **Book Listings:** Sellers can upload and list their used academic books.
- **Book Categories:** Books are organized into different academic categories:
  - BCA
  - B.Com
  - BBA
  - BA
  - B.Sc
- **Book Details:** View book information, descriptions, prices, and cover images.
- **Buying Books:** Logged-in users can place orders.
- **Seller Management:** Sellers can list their books directly without an approval process.
- **Order Management:** Manage customer orders and order information.
- **Payout Management:** Maintain seller payout information.
- **Image Uploads:** Book cover images are uploaded and stored locally.
- **Delivery Charges:** Delivery fees are calculated according to the applicable delivery rules.
- **Responsive Interface:** User-friendly design for different screen sizes.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Frontend structure |
| CSS3 | Styling and layout |
| JavaScript | Frontend functionality |
| Node.js | Backend runtime |
| Express.js | Backend framework |
| JSON Web Token (JWT) | User authentication |
| Multer | Book cover image uploads |
| JavaScript Arrays | In-memory data storage |
| File System | Local image storage |

## 💾 Data Storage

Re-SHARE currently uses two storage methods instead of a database.

### 1. In-Memory Data Storage

The `backend/datastore.js` file maintains application data using JavaScript arrays.

The following information is stored in memory:

- Users
- Sellers
- Books
- Orders
- Payouts

**Note:** In-memory data is temporary. All stored array data is lost when the Node.js server restarts.

### 2. Local Image Storage

Book cover images are stored inside:

```text
backend/uploads/
```

Multer with `multer.diskStorage` handles the image uploads and saves the files to the local disk.

## 📂 Project Structure

```text
Re-SHARE/
│
├── backend/
│   ├── datastore.js
│   ├── server.js
│   ├── uploads/
│   ├── routes/
│   ├── middleware/
│   └── package.json
│
├── frontend/
│   ├── index.html
│   ├── login.html
│   ├── register.html
│   ├── css/
│   ├── js/
│   └── images/
│
└── README.md
```


## 🔐 Authentication and Security

- JWT-based authentication for user sessions.
- Protected backend routes.
- Only authenticated users can place orders.
- Middleware checks user authentication before allowing protected operations.

## 🎯 Project Objectives

1. Make academic books more affordable for students.
2. Provide a platform for students to sell their used books.
3. Encourage educational resource sharing.
4. Reduce book wastage through reuse.
5. Develop a simple and accessible online marketplace.

## 🔮 Future Enhancements

- Integration with a permanent database.
- Online payment gateway.
- Order tracking system.
- User reviews and ratings.
- Advanced book search and filtering.
- Improved seller and buyer dashboards.

## 👨‍💻 Developer

**Vishal Mali**

MCA Student | Web Developer

## 📄 License

This project is developed for educational purposes.
