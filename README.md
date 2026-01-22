# Setup + NestJS fundamentals
This project was generated using NestJS CLI version 11.0.10

## Description
A simple NestJS backend project demonstrating core concepts. The application exposes a /health REST endpoint, includes a basic unit test, and can be run inside a Docker container for easy deployment.

### Development server
To start a local development server, run:
``` bash
$ npm install
$ npm run start:dev
```
API available at: http://localhost:3000

### Running unit tests
To execute unit tests with the Jest test runner, use the following command:
``` bash
$ npm run test

```

### Optional: Docker
Build the Docker image:
``` bash
$ docker build -t app-nest .
```
Run the container:
``` bash
$ docker run -p 3000:3000 app-nest
```

### Available endpoints
chatbot endpoints : 
``` 
GET /health
```



### Additional Resources
For more information on using the NestJs, including detailed command references, visit the [https://docs.nestjs.com]() page.

The project can also be run using Docker, for more details, see the [https://docs.docker.com]() page.
