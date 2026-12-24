# GoRest API Tests

Automated tests for the Users resource of the [GoRest API v3](https://gorest.co.in/), written with Supertest, Mocha and Chai.

## What is covered

| File | Checks |
|---|---|
| `test/users.read.test.js` | List and get users, missing user (404), request without a token (401) |
| `test/users.crud.test.js` | Create, read, update and delete a user |
| `test/users.negative.test.js` | Invalid data (422), duplicate email (409), wrong token (401), read-only data (403) |

## Requirements

- [Node.js](https://nodejs.org/) 22 or newer
- [Git](https://git-scm.com/)
- A free GoRest account

## Setup

1. Clone the repository and install dependencies:

   ```bash
   git clone https://github.com/YOUR_USERNAME/gorest-api-tests.git
   cd gorest-api-tests
   npm ci
   ```

2. Log in to [GoRest](https://gorest.co.in/login) and [create an access token](https://gorest.co.in/my/tokens) with the `users:read` and `users:write` scopes.

3. Create a `.env` file from the example:

   ```bash
   cp .env.example .env
   ```

4. Open `.env` and add your token:

   ```
   GOREST_TOKEN=your_token_here
   ```

## Run the tests

```bash
npm test
```

All 14 tests should pass. An internet connection is required because the tests call the live API.

## Postman collection

The same API is also tested with a Postman collection in `postman/collections/GoRest API tests`. It contains 7 requests with 13 checks: listing users, a full create, read, update and delete cycle, and two negative cases.

Install the Postman CLI:

```bash
npm install -g postman-cli
```

Run the collection from the repository root, replacing `YOUR_TOKEN` with your GoRest token:

```bash
postman collection run "postman/collections/GoRest API tests" --env-var "base_url=https://gorest.co.in/public/v3" --env-var "token=YOUR_TOKEN"
```

Never save your token in the collection files.

## Troubleshooting


- **401 Unauthorized:** the token in `.env` is missing, incomplete or revoked.
- **403 Forbidden in CRUD tests:** the token lacks the `users:write` scope.
- **429 Too Many Requests:** the rate limit is reached. Wait a minute and run again.