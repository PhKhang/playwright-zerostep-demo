# Playwright ZeroStep Tests

This repository contains Playwright test files that use ZeroStep for AI-powered test automation for the shopping application of [testsmith-io](https://github.com/testsmith-io/practice-software-testing).

## Setup Instructions

### 0. Clone the Shopping Application Repository
```bash
git clone https://github.com/testsmith-io/practice-software-testing 
```
Follow the instructions in the repository to set up a local version of the shopping application.
```bash
cd practice-software-testing

# change .env file to use the sprint5-with-bugs directory

# start the application
docker compose up -d

# seed initial data
docker compose exec laravel-api php artisan migrate:fresh --seed
```
Check the application by visiting [http://localhost:4200](http://localhost:4200) in your browser, and try login with the credentials:
```bash
email: customer@practicesoftwaretesting.com
password: welcome01
```

### 1. Copy Test Files
Copy all files from the `tests` directory in this repository to the `tests` directory in your `practice-software-testing` repository:

- `file-data.json`
- `filter.spec.ts`
- `login.spec.ts`
- `open-and-add-product.spec.ts`
- `open-and-count-cart.spec.ts`

### 2. Install ZeroStep
Navigate to your `practice-software-testing` repository and install the ZeroStep package:

```bash
npm i @zerostep/playwright -D
```

### 3. Configure ZeroStep
Copy the `zerostep.config.json` file from this repository to your `practice-software-testing` repository. Update the `TOKEN` field with your ZeroStep API token. Get yours for free at [ZeroStep](https://zerostep.com/).

### 4. Run Tests
Execute all tests with the following command:

```bash
npx playwright test
```

## Test Files Description

- `login.spec.ts` - TC01 - Login functionality
- `open-and-add-product.spec.ts` - TC02 - Add product to cart without error message
- `open-and-count-cart.spec.ts` - TC03 - Add product with quantity of 11
- `filter.spec.ts` - TC04 - Filtering products functionality
- `file-data.json` - Test data for TC04

## Requirements

- Node.js and npm installed
- Playwright Test framework
- ZeroStep Playwright plugin and API token