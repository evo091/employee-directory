import express from "express";
import employees from "./db/employees";

const app = express();

app.get('/', (request, response) => {
    response.send('Hello employees!')
});

app.get('/employees', (request, response) => {
    response.send(employees)
});

app.get('/employees/random', (request, response) => {
    const randomIndex = Math.floor(Math.random() * employees.length);

    let randomEmployee = employees[randomIndex];
    

    response.send(randomEmployee)
});

app.get('/employees/:id', (request, response) => {
    const employeeId = employees[request.params.id-1]

    if (!employeeId) {
        response.status(404).send("There is no employee with that id")
    }

    response.send(employeeId);
});

export default app;