# FSD Assignments

Practice assignments for FSD (Express, MongoDB, GraphQL, React).

| Folder | Assignment | Port |
|--------|------------|------|
| `assignment1-studentapp/` | Student registration form with Express, Mongoose and MongoDB | 5000 |
| `assignment2-rest-api/` | REST API with Express and MongoDB (CRUD) | 5000 |
| `assignment3-graphql/` | Basic GraphQL API with Express | 4000 |
| `assignment4-notes-portal/` | Notes portal: search and download notes (React + Express) | 5000 |

Each folder has its own `package.json`. Install packages inside the folder before running it:

```bash
npm init -y
npm install express mongoose      # assignments 1 and 2
npm install express@4 graphql@15 express-graphql@0.12   # assignment 3
npm install express               # assignment 4
```

Assignments 1 and 2 need MongoDB running on `127.0.0.1:27017`.

Assignment 4 needs the PDF files (`FSD-Node.pdf`, `React-Notes.pdf`, `JavaScript-Notes.pdf`) placed in its `files/` folder. The PDFs are not in the repo.

Run the assignment 4 React client:

```bash
cd assignment4-notes-portal
npm install
npm --prefix client install
npm --prefix client run dev
```

Start the Express server (`node server.js`) in a second terminal. Assignments 1 and 2 accept a `MONGO_URI` environment variable to use another database.

**Windows note:** if `npm install` fails with `ENOENT` or long-path errors, the project folder path is too long. Clone the repo to a short path, such as `C:\fsd`.

Assignment 5 (the final MERN project with deployment) is not in this folder.
