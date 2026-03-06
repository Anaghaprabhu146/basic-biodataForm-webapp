# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.


Biodata Management System (MERN Stack)
Project Overview

The Biodata Management System is a MERN stack web application where users can register, login, and add their personal biodata details along with an image.

The system also contains an Admin Dashboard where the admin can view all users' biodata and delete entries if needed.

This project demonstrates authentication, file upload, protected routes, and role-based access control using the MERN stack.

Technologies Used
Frontend

React.js

React Router

Axios

Tailwind CSS

Context API

Backend

Node.js

Express.js

MongoDB

Mongoose

JWT Authentication

Multer (for image upload)

Features
User

User Registration

User Login

JWT Authentication

Add Biodata

Upload Profile Image

View My Biodata

Logout

Admin

Admin Login

View All Biodata

Delete Biodata

Dashboard Interface

Biodata Management System (MERN Stack)
Project Overview

The Biodata Management System is a MERN stack web application where users can register, login, and add their personal biodata details along with an image.

The system also contains an Admin Dashboard where the admin can view all users' biodata and delete entries if needed.

This project demonstrates authentication, file upload, protected routes, and role-based access control using the MERN stack.

Technologies Used
Frontend

React.js

React Router

Axios

Tailwind CSS

Context API

Backend

Node.js

Express.js

MongoDB

Mongoose

JWT Authentication

Multer (for image upload)

Features
User

User Registration

User Login

JWT Authentication

Add Biodata

Upload Profile Image

View My Biodata

Logout

Admin

Admin Login

View All Biodata

Delete Biodata

Dashboard Interface
Backend Setup
cd backend
npm install

Create .env file
Run backend

node server.js



Frontend Setup
cd frontend
npm install
npm run dev

API Endpoints
Auth
POST /registerUser
POST /loginUser
Biodata
POST /addBiodata
GET /getBiodata
GET /getAllBiodata
DELETE /deleteBiodata/:id

Image Upload

Images are uploaded using Multer and stored in the uploads folder.

Image Upload

Images are uploaded using Multer and stored in the uploads folder.