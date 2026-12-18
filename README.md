# Smart Tourism

A full-stack web app for browsing and comparing countries as travel destinations by quality of life, adventure, heritage, cost of living and restaurant prices. Built as a university assignment: a REST API with full CRUD over a MongoDB database, plus a React front end.

**Stack:** Node.js, Express, MongoDB, Mongoose, React, React Router, Axios

## Features

- REST API (`/api/v1/countries`) with create, read, update and delete
- Filter and sort countries by any ranking or price index, lowest or highest first, with a result limit
- Search a country by name
- React front end to list, filter, add, edit and delete countries
- Seed script that loads 138 countries from a JSON dataset (Cost of Living Index by Country 2024, Best Countries Rankings 2023)
- Postman collection for every endpoint (`SmartTourism.postman_collection.json`)

## API

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/v1/countries` | All countries |
| GET | `/api/v1/countries/:id` | One country by ID |
| GET | `/api/v1/countries/search/:name` | One country by name |
| GET | `/api/v1/countries/filter?criterion=Cost_of_Living_Index&type=lowest&limit=5` | Filter and sort |
| POST | `/api/v1/countries` | Add a country |
| PUT | `/api/v1/countries/:id` | Update a country |
| DELETE | `/api/v1/countries/:id` | Delete a country |

`criterion` is one of `Quality_of_Life`, `Adventure`, `Heritage`, `Cost_of_Living_Index`, `Restaurant_Price_Index`. For the three rankings a lower value is better; for the two price indices a higher value means more expensive.

## Running locally

Requires Node.js and a MongoDB instance (local or Atlas).

```bash
# Backend (http://localhost:5000)
cd backend
npm install
cp .env.example .env      # then set MONGO_URI
node importData.js        # load the country dataset
npm start

# Frontend (http://localhost:3000), in a second terminal
cd frontend
npm install
npm start
```

## Project structure

```
backend/
  config/db.js                 MongoDB connection
  controllers/                 CRUD and filter logic
  models/country.js            Mongoose schema
  routes/countryRoutes.js      API routes
  data/Merged_Country_Data.json
  importData.js                Seeds the database
  server.js                    Express entry point
frontend/src/
  CountryList/  CountrySearch/  AddCountry/  EditCountry/
```

The PDFs in the root are the assignment brief and the project documentation (English summaries included).
