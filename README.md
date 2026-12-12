# StudyFlow AI – Student Task Manager

StudyFlow AI is a student productivity and task management web application designed to help students organize their daily activities, manage tasks, and improve their study efficiency.

## Features

- Dashboard with task statistics
- Add new tasks
- Search and filter tasks
- Mark tasks as Complete or Incomplete
- Store tasks using LocalStorage
- AI-powered Chat Assistant
- Real-time AI responses using Groq API
- Responsive design for mobile and desktop

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Node.js
- Express.js
- Groq API
- LocalStorage

## Project Structure

StudyFlow-AI/
│
├── index.html
├── assistant.html
├── style.css
├── app.js
├── chatbot.js
├── backend/
│   └── server.js
└── README.md

## How to Run the Project

1. Download or clone the project.
2. Open the project folder in VS Code.
3. Install backend dependencies using:

   npm install

4. Create a `.env` file in the root folder and add:

   GROQ_API_KEY=your_api_key
   PORT=5000

5. Start the backend:

   npm start

6. Open `index.html` using VS Code Live Server.

## AI Assistant

The AI Assistant helps students with study tips, time management, productivity suggestions, and general questions.

## Data Storage

Task information is stored in the browser using LocalStorage.

## Future Improvements

- User authentication
- Cloud-based task storage
- Advanced AI study recommendations
- Task reminders and notifications

## Developed For

Growfinix – Frontend Development Internship

## Author

 RIYA THAKRE 