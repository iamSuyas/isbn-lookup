# ISBN Book Lookup Application

A full-stack web application for looking up book information using ISBN numbers. The project consists of a Next.js frontend and Django REST API backend.

## Features

- ISBN lookup with real-time validation
- Book information retrieval:
  - Title
  - Author names
  - Publication date
  - Publishers
- Clean, responsive UI
- RESTful API
- Error handling and validation

## Tech Stack

### Frontend
- Next.js 15.4.5
- React 19.1.0
- Tailwind CSS
- Axios for API calls

### Backend
- Django REST Framework
- Django CORS Headers
- Requests (for Open Library API integration)

## Setup Instructions

### Backend Setup

1. Create a virtual environment:
```bash
cd isbn_backend
python -m venv venv
venv\Scripts\activate
```

2. Install dependencies:
```bash
pip install django djangorestframework django-cors-headers requests
```

3. Run migrations:
```bash
python manage.py migrate
```

4. Start the Django server:
```bash
python manage.py runserver
```

The backend will be available at `http://localhost:8000`

### Frontend Setup

1. Install dependencies:
```bash
cd isbn-lookup
npm install
```

2. Start the development server:
```bash
npm run dev
```

The frontend will be available at `http://localhost:3000`

## API Documentation

### GET `/api/books/<isbn>/`

Fetches book information for the given ISBN number.

#### Response Format:
```json
{
    "title": "Book Title",
    "author_names": "Author 1, Author 2",
    "authors_list": ["Author 1", "Author 2"],
    "publish_date": "2023",
    "publishers": "Publisher Name",
    "isbn": "1234567890"
}
```

#### Error Responses:
- 404: Book not found or invalid ISBN
- 503: Failed to fetch book data from Open Library

## Development

### Frontend Commands
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

### Backend Commands
- `python manage.py runserver` - Start development server
- `python manage.py migrate` - Run database migrations