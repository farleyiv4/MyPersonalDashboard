
# My Personal Dashboard

## Project Overview

My Personal Dashboard is a full-stack web application developed for the INFO 350 Modules 6 and 7 Capstone Project.

The application uses HTML, CSS, JavaScript, Node.js, and Express.js to provide a dashboard where users can view and add personal tasks and organize information.

## Features

- Express.js backend server
- REST API with GET and POST endpoints
- JSON request and response handling
- Request logging middleware
- Dynamic dashboard data
- Environment variable integration
- Loading indicators
- Error handling
- Responsive web design
- Cloud deployment using Render

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Node.js
- Express.js
- REST API
- Render
- GitHub

## Project Structure

MyPersonalDashboard/
- server.js
- package.json
- README.md
- public/
  - index.html
  - style.css
  - dashboard_project.js

## Installation Instructions

1. Download or clone the project.
2. Open the project folder in Visual Studio Code.
3. Open the terminal.
4. Install dependencies:

   npm install

5. Start the application:

   npm start

6. Open your browser and visit:

   http://localhost:3000

## API Endpoints

### GET /api/items

Returns all dashboard items in JSON format.

### POST /api/items

Adds a new dashboard item.

Example JSON request:

{
  "title": "Complete INFO 350 Project",
  "category": "School"
}

## Environment Variables

The application uses environment variables to configure its greeting message.

Variable:

GREETING

Example value:

Welcome to My Personal Dashboard!

The application reads this variable using:

process.env.GREETING

If the environment variable is not configured, a default greeting is displayed.

## Render Deployment Steps

1. Upload the project to a GitHub repository.
2. Log in to Render.
3. Select New Web Service.
4. Connect the GitHub repository.
5. Set the Build Command to:

   npm install

6. Set the Start Command to:

   npm start

7. Add the environment variable:

   Key: GREETING

   Value: Welcome to My Personal Dashboard!

8. Deploy the application.
9. Open the public Render URL and verify that the dashboard loads.

## Verification

Test the application using:

GET /api/items

POST /api/items

Confirm that the dashboard displays the returned data and that new items can be added.

## Author

Leon Farley IV

INFO 350 - Full-Stack Dashboard Capstone

December 2026
