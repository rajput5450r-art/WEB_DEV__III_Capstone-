# RentEasy

RentEasy is a property rental website I made for my MERN capstone (project no. 16, Property Rental Listing). Owners put their flats and houses up for rent, tenants search for them, save the ones they like and contact the owner, and an admin checks every new listing before it goes live.

Roll No: 2501730427, K.R. Mangalam University

I kept the code and the screens simple on purpose. The frontend has no styling beyond the basics, because the point of this project for me was to get the logic and the API right.

## The three roles

**Tenant** can search properties (by location, type, rent range and bedroom range, with sorting), save properties to a list, and send either a plain enquiry or a visit request to the owner. They can see the owner's reply on their dashboard.

**Owner** can add, edit and delete their own properties, and reply to enquiries or accept or decline visit requests. A new listing stays "pending" and is not visible to tenants until the admin approves it.

**Admin** approves or rejects new listings and can see the average rent for each area. There is no admin signup page. The admin account is created with a seed script (see setup).

## Built with

- MongoDB and Mongoose
- Express and Node.js (bcrypt, jsonwebtoken, dotenv, cors)
- React with Vite, React Router, Context API and the Fetch API

## Setup

You need Node.js and MongoDB. MongoDB should be running on the default port, or you can use an Atlas link.

### Backend

```
cd backend
npm install
```

Copy `.env.example` to `.env` and set your local values. Choose a strong `ADMIN_PASSWORD`; the seed script creates the configured admin or updates the existing admin credentials and invalidates its refresh token.

| Variable | What it is |
| --- | --- |
| PORT | Port for the API, 5000 by default |
| MONGO_URI | MongoDB connection string |
| JWT_SECRET | Secret used for access tokens |
| JWT_REFRESH_SECRET | Secret used for refresh tokens |
| ADMIN_EMAIL | Email for the admin account made by the seed script |
| ADMIN_PASSWORD | Password for that admin account |

Create or update the admin account:

```
npm run seed
```

Add or refresh 20 approved demo listings in the database configured by `MONGO_URI`:

```
npm run seed:demo
```

The demo seed is safe to rerun; it updates the same listings and creates a separate demo owner if needed.

Start the server:

```
npm run dev
```

You should see "MongoDB connected" and "Server running on port 5000".

### Frontend

In another terminal:

```
cd frontend
npm install
npm run dev
```

Open the link Vite prints, usually http://localhost:5173. The API address is written at the top of `frontend/src/api.js`, so change it there if your backend runs on another port.

## Trying it out

1. Register one account as an owner and another as a tenant.
2. Log in as the owner and add a property. It will show as "pending".
3. Log in as the admin (the email and password from your `.env`) and approve it.
4. Log in as the tenant, search for the property, save it, and send an enquiry and a visit request.
5. Log in as the owner again and answer them from the dashboard.
6. Back as the admin, the average rent table now includes the new area.

## How I covered the assignment requirements

- **MVC structure:** the backend has separate `models`, `controllers`, `routes`, `middleware` and `config` folders.
- **Environment variables:** everything secret is in `.env`, which is in `.gitignore`.
- **Login and tokens:** passwords are hashed with bcrypt. Login gives an access token (15 minutes) and a refresh token (7 days). The frontend asks for a new access token by itself when the old one expires. Logout clears the refresh token on the server.
- **Protected and role based routes:** `protect` checks the token and `allowRoles` checks tenant, owner or admin. The React side has a `ProtectedRoute` component that does the same for pages.
- **Mongoose validation and relationships:** every model has required fields and checks. Property belongs to a User, Enquiry links a Property, a tenant and an owner, and SavedProperty links a tenant and a Property.
- **Aggregation:** the admin area-wise average rent uses an aggregation pipeline in `adminController.js`.
- **Indexes:** a compound index on Property (status, location, rent), one on Enquiry (owner, status), and a unique index on SavedProperty so the same property cannot be saved twice by one tenant.
- **Error handling:** one error middleware in `middleware/errorMiddleware.js` sends every error back as JSON with the right status code. Controllers just set the status and throw.
- **Frontend:** React Router for pages, controlled forms, Context API for the logged in user, protected pages.

## API

All paths start with `/api`. "Login needed" routes expect the header `Authorization: Bearer <access token>`.

Auth
- POST /auth/register (role can be tenant or owner)
- POST /auth/login
- POST /auth/refresh (send the refresh token, get a new access token)
- POST /auth/logout (login needed)

Properties
- GET /properties (open to everyone, only approved and available ones; query: location, type, minRent, maxRent, minBedrooms, maxBedrooms, sort = newest, rentAsc, rentDesc or bedrooms)
- GET /properties/:id
- GET /properties/mine (owner)
- POST /properties (owner)
- PUT /properties/:id (owner, own property only)
- DELETE /properties/:id (owner, own property only)

Saved properties (tenant)
- POST /saved
- GET /saved
- DELETE /saved/:propertyId

Enquiries
- POST /enquiries (tenant, type is "enquiry" or "visit", a visit needs a visitDate)
- GET /enquiries/mine (tenant)
- GET /enquiries/owner (owner)
- PUT /enquiries/:id (owner, status "replied" for an enquiry, "accepted" or "declined" for a visit)

Admin
- GET /admin/properties/pending
- PUT /admin/properties/:id/status (approved or rejected)
- GET /admin/area-rent

## Database

Four collections: User, Property, Enquiry and SavedProperty. The ER diagram is in `docs/er-diagram.md`.

## Postman

Import `docs/RentEasy.postman_collection.json`. The folders are numbered in the order they should be run, and the login and create requests save tokens and ids into collection variables. Set the `adminEmail` and `adminPassword` collection variables to the values in your local `.env` before running the admin login request. Run `npm run seed` first.

## Folder structure

```
renteasy
  backend
    config        database connection
    controllers   auth, property, enquiry, saved, admin
    middleware    auth checks, error handler
    models        User, Property, Enquiry, SavedProperty
    routes
    seedAdmin.js
    server.js
  frontend
    src
      components  Navbar, ProtectedRoute, PropertyCard, OwnerEnquiryCard
      context     AuthContext
      pages       Home, Login, Register, PropertyDetails, PropertyForm, dashboards
      api.js
  docs
    er-diagram.md
    RentEasy.postman_collection.json
```

## Things I would add with more time

- Image upload instead of pasting a link
- Pagination on the search page
- Email or live notifications when an owner replies
- Tests for the API
