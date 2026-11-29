
# Student Management System

A Full Stack Student Management System developed using React, Node.js, Express.js and MongoDB.

## Technologies Used

- React.js
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- CSS
- Git and GitHub

## Features

- Add new students
- View all students
- Search student by ID through API
- Update student information
- Delete student records
- Store student information permanently in MongoDB

## Project Structure

- backend - Express server and MongoDB APIs
- frontend - React user interface

## Installation

### Backend

cd backend

npm install

Create a .env file and configure:

PORT=3000
MONGODB_URI=your_mongodb_connection_string

Start backend:

node server.js

### Frontend

cd frontend

npm install

npm run dev

## API Endpoints

| Method | Endpoint | Operation |
|---|---|---|
| GET | /students | Get all students |
| GET | /students/:id | Get one student |
| POST | /students | Add student |
| PUT | /students/:id | Update student |
| DELETE | /students/:id | Delete student |

## Author

Krish Pambhar

## Project

Full Stack Development Practical Project
