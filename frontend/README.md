# Frontend

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 21.2.30.

## Development server

Start the backend and database containers from the project root:

```powershell
docker compose up --build -d
```

Then, from the `frontend` directory, install the dependencies once and start Angular locally:

```powershell
npm ci
npm start
```

`npm start` runs `ng serve`. The Angular dev-server proxy forwards `/api` requests to the backend at `http://localhost:3000`, so the browser can use the API without a separate CORS configuration. Open `http://localhost:4200/`; changes to frontend source files reload automatically. Stop the containers from the project root with `docker compose down`.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
