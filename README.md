# Task Management System with Dependency Visualization

A full-stack application built with Django and React that allows users to manage tasks and visualize their dependencies using an interactive HTML5 Canvas graph.

## Setup Instructions

### Backend (Django)
1. **Navigate to project root:** `cd task_manager_project`
2. **Create Virtual Environment:** `python -m venv venv`
3. **Activate Environment:** `.\venv\Scripts\activate`
4. **Install Dependencies:** `pip install django djangorestframework django-cors-headers mysqlclient`
5. **Database Setup:** - Ensure MySQL is running and a database named `task_db` exists.
   - Run migrations: `python manage.py migrate`
6. **Start Server:** `python manage.py runserver`

### Frontend (React)
1. **Navigate to frontend folder:** `cd task-frontend`
2. **Install Dependencies:** `npm install`
3. **Start React App:** `npm start`

## Features
- **Task Dashboard**: View all tasks with color-coded statuses.
- **Dependency Graph**: Automated visualization of task links using Canvas.
- **Search**: Real-time filtering by title or status.
- **Export**: Download the graph as a PNG image.