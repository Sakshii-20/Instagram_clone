Instagram Clone is a full-stack social media application built with the MERN stack (MongoDB, Express.js, React.js, Node.js). It replicates the core features of Instagram, allowing users to create accounts, post images, like and comment on posts, and follow/unfollow other users. The app includes user authentication, responsive design, and real-time interactions, providing a modern social media experience.

Features:

User Authentication: Sign up, login, and secure password storage using JWT and bcrypt.

Post Creation: Users can upload images with captions.

Like & Comment: Interact with posts by liking and commenting.

Follow System: Users can follow and unfollow others to see their posts in the feed.

Responsive UI: Simple and clean interface using React.js and CSS.

Backend API: RESTful APIs built with Express.js and Node.js.

Database: MongoDB for storing users, posts, likes, and comments.

Tech Stack:

Frontend: React.js, CSS, Axios

Backend: Node.js, Express.js

Database: MongoDB (Mongoose ORM)

Authentication: JWT, bcrypt


HOW TO RUN PROJECT:


1️⃣ Pre-requisites:
1)Node.js & npm(v18+ recommended)
2)MongoDB(local or Atlas)
3)Cloudinary Account(for image uploads)
4)Git (optional, for cloning repo)

Check installation:
```
node -v
npm -v
mongo --version
```

2️⃣ Project Structure:
project-root/
│
├── backend/
│   ├── server.js / index.js
│   ├── routes/
│   ├── models/
│   ├── controllers/
│   ├── .env
│   ├── package.json
│   └── .gitignore
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── .env
│   ├── package.json
│   └── .gitignore
│
└── README.md
3️⃣ Environment Variables:

Create .env files in backend.

Backend .env:

```
PORT=3000
MONGODB_URI=mongodb://localhost:27017/insta_clone
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
JWT_SECRET=your_jwt_secret
```
4️⃣ Backend Setup:
1)Navigate to backend folder:
```
cd backend
```
2)Install dependencies:
```
npm install
```
3)Start backend server (with nodemon for auto reload):
```
npm run dev
```
Or without nodemon:
```
node server.js
```
4)Backend runs on http://localhost:3000


5️⃣ Frontend Setup

1) Navigate to frontend folder:
```
cd ../frontend
```
2)Install Dependancies:
```
npm install
```
3)Start frontend server:
```
npm start
```
4)Frontend runs on http://localhost:5173 (React default port)

If port 5173 conflicts, React will auto-select another port.
6️⃣ Check MongoDB

Make sure MongoDB server is running:
