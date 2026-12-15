
# API Testing Guide

Base URL: http://localhost:4001

## 1. Get all tasks
GET /tasks

Expected: 200 OK

## 2. Get task by ID
GET /tasks/1

Expected: 200 OK

Invalid ID format: 400 Bad Request
Unknown task ID: 404 Not Found

## 3. Create task
POST /tasks

Request body:
{
  "title": "Learn Express"
}

Expected: 201 Created

Empty title: 400 Bad Request

## 4. Update task
PUT /tasks/1

Request body:
{
  "title": "Master Express",
  "done": true
}

Expected: 200 OK

Invalid body: 400 Bad Request

## 5. Delete task
DELETE /tasks/1

Expected: 204 No Content

Unknown task ID: 404 Not Found

## Swagger Documentation

Visit http://localhost:4001/docs
