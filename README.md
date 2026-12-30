# Library Management System

A web-based Library Management System developed using React, TypeScript and Vite. The application allows users to manage books, search the collection, borrow and return books, and view library statistics through a dashboard.

## Live Application

**Deployed Website:** https://snavidu66-cyber.github.io/library-management-system/

**GitHub Repository:** https://github.com/snavidu66-cyber/library-management-system

## Technologies Used

- React
- TypeScript
- Vite
- React Router DOM
- Zustand
- HTML and CSS
- JSON
- Vitest
- React Testing Library
- Git and GitHub

## Main Features
## Application Screenshots

### Login Page
![Login Page](screenshots/login.png)

### Dashboard
![Dashboard](screenshots/dashboard.png)

### Books Page
![Books Page](screenshots/books.png)

### Borrowed Books Page
![Borrowed Books](screenshots/borrowed-books.png)

### Book Details Page
![Book Details](screenshots/book-details.png)

### 1. User Authentication
- Simulated login functionality.
- Protected application routes.
- Logout functionality.
- Authentication token stored using browser localStorage.

### 2. Dashboard
- Displays the total number of books.
- Displays available books.
- Displays borrowed books.
- Includes loading and error handling.

### 3. Book Management
- View the available book collection.
- Add new books.
- Edit existing book information.
- Delete books.
- Search books by title and author.
- Filter books by category and availability.
- View individual book details.

### 4. Borrowing Management
- Borrow available books.
- Return borrowed books.
- View currently borrowed books.
- Automatically update book availability.

### 5. Validation and Error Handling
- Required-field validation.
- ISBN format validation.
- Duplicate ISBN prevention.
- Publication year validation.
- Loading, error and empty states.

## Project Structure

```text
library-management-system/
├── public/
│   └── data/
│       └── books.json
├── src/
│   ├── components/
│   ├── pages/
│   ├── services/
│   ├── store/
│   ├── test/
│   └── types/
├── .github/
│   └── workflows/
│       └── deploy.yml
├── package.json
├── vite.config.ts
└── README.md
```

## Installation and Setup

### Requirements
- Node.js
- npm
- Git

### Steps

1. Clone the repository:

```bash
git clone https://github.com/snavidu66-cyber/library-management-system.git
```

2. Open the project folder:

```bash
cd library-management-system
```

3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open the local URL displayed in the terminal.

## JSON Data

The application uses a JSON file located at `public/data/books.json` to provide the initial book records.

The application retrieves the book data through the book service using the Fetch API. The data is loaded into the Zustand store and used by the different pages.

The initial JSON file contains 10 book records. Each book includes information such as its ID, title, author, category, ISBN, publication year and availability.

The application uses client-side state management for book operations. Changes made during a session are not automatically saved back to the original JSON file or a permanent database.

## Testing

The project uses Vitest and React Testing Library for automated testing.

The current automated test suite contains 10 tests covering:

- Dashboard heading and book statistics.
- Dashboard loading and error states.
- Book listing.
- Book searching.
- Category filtering.
- Availability filtering.
- No-results messages.

Run the tests using:

```bash
npm test
```

Run the production build using:

```bash
npm run build
```

## Deployment

The application is deployed using GitHub Pages and GitHub Actions.

The workflow is configured in `.github/workflows/deploy.yml`. Whenever changes are pushed to the `main` branch, GitHub Actions installs the dependencies, builds the application and deploys the generated files.

The application uses the appropriate Vite base path and React Router hash-based navigation to support GitHub Pages deployment.

## Reflection

Developing this Library Management System helped me improve my understanding of client-side web development using React and TypeScript. At the beginning of the project, I had limited experience building a complete application with multiple pages and connected functionality. Throughout the development process, I learned how to organise a project into components, pages, services, types and shared state.

One of the most important things I learned was how to manage application data using Zustand. I used shared state to manage books and their availability, which helped keep information consistent between the dashboard, books page and borrowed books page. I also gained experience using React Router to create multiple pages and protect routes through a simulated login system.

Implementing the book management features was another valuable learning experience. I developed functionality to add, edit, delete, search and filter books. I also implemented borrowing and returning functionality. During this process, I learned the importance of input validation, preventing duplicate ISBN values and handling loading, error and empty states.

Testing was an important part of improving the application. I used Vitest and React Testing Library to create automated tests for the dashboard and book listing features. These tests helped me check that important functionality worked correctly. I also tested the application manually to identify problems that automated tests did not cover.

I gained practical experience using Git and GitHub to maintain version history. Creating meaningful commits helped me track development progress. Deploying the application through GitHub Pages and GitHub Actions introduced me to automated builds and deployment. I also encountered a JSON file path issue after deployment. Fixing it helped me understand the difference between local development paths and production hosting paths.

Overall, this project improved my confidence in developing React applications. I learned that building a complete application involves more than writing components; it also requires testing, validation, debugging, documentation and deployment. In the future, I would like to improve the system by introducing a backend database and real authentication.

## AI Use Declaration

AI tools, including ChatGPT, were used as supporting tools during development to help understand programming concepts, troubleshoot errors, review code and assist with documentation. The project was implemented, tested and reviewed during the development process. AI assistance was used as a learning aid and not as a replacement for understanding the application.

