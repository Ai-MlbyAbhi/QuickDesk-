# QuickDesk API Documentation

## Authentication

### Register a new user
**POST** `/api/users/register`

**Request Body:**
```json
{
  "name": "string",
  "email": "string",
  "password": "string",
  "role": "end_user|agent|admin"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "user": {
      "_id": "string",
      "name": "string",
      "email": "string",
      "role": "string"
    },
    "token": "string"
  }
}
```

### Login user
**POST** `/api/users/login`

**Request Body:**
```json
{
  "email": "string",
  "password": "string"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "user": {
      "_id": "string",
      "name": "string",
      "email": "string",
      "role": "string"
    },
    "token": "string"
  }
}
```

### Get current user
**GET** `/api/users/me`

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "string",
    "name": "string",
    "email": "string",
    "role": "string"
  }
}
```

## Tickets

### Create a new ticket
**POST** `/api/tickets`

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body (multipart/form-data):**
```
subject: string
description: string
category: string
priority: low|medium|high
attachment: file (optional)
```

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "string",
    "subject": "string",
    "description": "string",
    "category": "string",
    "priority": "string",
    "status": "Open",
    "user": "string",
    "assignedTo": null,
    "attachment": "string (optional)",
    "comments": [],
    "createdAt": "date",
    "updatedAt": "date"
  }
}
```

### Get all tickets
**GET** `/api/tickets`

**Headers:**
```
Authorization: Bearer <token>
```

**Query Parameters:**
- `status`: Filter by status (Open, In Progress, Resolved, Closed)
- `category`: Filter by category
- `user`: Filter by user ID (for end users to see their own tickets)
- `assignedTo`: Filter by assigned agent ID

**Response:**
```json
{
  "success": true,
  "count": 1,
  "data": [
    {
      "_id": "string",
      "subject": "string",
      "description": "string",
      "category": "string",
      "priority": "string",
      "status": "string",
      "user": {
        "_id": "string",
        "name": "string"
      },
      "assignedTo": {
        "_id": "string",
        "name": "string"
      },
      "attachment": "string (optional)",
      "createdAt": "date",
      "updatedAt": "date"
    }
  ]
}
```

### Get a specific ticket
**GET** `/api/tickets/:id`

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "string",
    "subject": "string",
    "description": "string",
    "category": "string",
    "priority": "string",
    "status": "string",
    "user": {
      "_id": "string",
      "name": "string",
      "email": "string"
    },
    "assignedTo": {
      "_id": "string",
      "name": "string",
      "email": "string"
    },
    "attachment": "string (optional)",
    "comments": [
      {
        "_id": "string",
        "text": "string",
        "user": {
          "_id": "string",
          "name": "string"
        },
        "isInternal": "boolean",
        "createdAt": "date"
      }
    ],
    "createdAt": "date",
    "updatedAt": "date"
  }
}
```

### Update a ticket
**PUT** `/api/tickets/:id`

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "status": "string (Open|In Progress|Resolved|Closed)",
  "assignedTo": "string (user ID)",
  "priority": "string (low|medium|high)"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "string",
    "subject": "string",
    "description": "string",
    "category": "string",
    "priority": "string",
    "status": "string",
    "user": "string",
    "assignedTo": "string",
    "attachment": "string (optional)",
    "comments": [],
    "createdAt": "date",
    "updatedAt": "date"
  }
}
```

### Delete a ticket
**DELETE** `/api/tickets/:id`

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "data": {}
}
```

### Add a comment to a ticket
**POST** `/api/tickets/:id/comments`

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "text": "string",
  "isInternal": "boolean (optional, default: false)"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "string",
    "subject": "string",
    "description": "string",
    "category": "string",
    "priority": "string",
    "status": "string",
    "user": "string",
    "assignedTo": "string",
    "attachment": "string (optional)",
    "comments": [
      {
        "_id": "string",
        "text": "string",
        "user": {
          "_id": "string",
          "name": "string"
        },
        "isInternal": "boolean",
        "createdAt": "date"
      }
    ],
    "createdAt": "date",
    "updatedAt": "date"
  }
}
```

## Categories

### Get all categories
**GET** `/api/categories`

**Response:**
```json
{
  "success": true,
  "count": 1,
  "data": [
    {
      "_id": "string",
      "name": "string",
      "description": "string",
      "createdAt": "date",
      "updatedAt": "date"
    }
  ]
}
```

### Create a new category
**POST** `/api/categories`

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "name": "string",
  "description": "string"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "string",
    "name": "string",
    "description": "string",
    "createdAt": "date",
    "updatedAt": "date"
  }
}
```

### Update a category
**PUT** `/api/categories/:id`

**Headers:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "name": "string",
  "description": "string"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "string",
    "name": "string",
    "description": "string",
    "createdAt": "date",
    "updatedAt": "date"
  }
}
```

### Delete a category
**DELETE** `/api/categories/:id`

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "data": {}
}
