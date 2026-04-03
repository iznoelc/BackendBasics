// usually we put these commands at the top of file
const { validateCourse } = require("./validation");

// basic crud api
const express = require("express");

const app = express(); // app is your server

app.use(express.json());
// express.json() is a middleware, it helps parse json data

const port = process.env.PORT || 3000;
// use local port 3000 or any other port set by your environment

// inside index.js
// before app.get(...)
const courses = [
  {
    id: 1,
    name: "SWE",
    enrollment: 20,
  },
  {
    id: 2,
    name: "FP",
    enrollment: 10,
  },
  {
    id: 3,
    name: "Python",
    enrollment: 30,
  },
];



// also called the callback function
// anonymous async arrow function commonly used as a route handler in Express.js 
app.get("/", async (req, res) => {
  res.send("Backend Basics...");
});

// in the same index.js file
// app.get() TELLS EXPRESS.JS TO LISTEN FOR HTTP GET REQUESTS
// api/courses is the route path. when that url is visited, the function runs
// res.send sends the courses back to  the client
// api/courses is a route, an API route, an endpoint, specifically a GET end point for courses
app.get("/api/courses", async (req, res) => {
  res.send(courses);
});

// another route to get specific data
// so api/courses/1 will return the course with id 1, api/courses/2 will return the course with id 2, and so on
app.get("/api/courses/:id", async (req, res) => {
  const course = courses.find((c) => c.id === parseInt(req.params.id));
  if (!course) res.status(404).send("Course does not exist...");
  else res.send(course);
});

// new route to handle post operation
app.post("/api/courses", async (req, res) => {
  const userInput = {
    name: req.body.name,
    enrollment: req.body.enrollment,
  };
  const { error, value } = validateCourse(userInput);

  if (error) {
    return res.status(400).send(error.message);
  } else {
    const newCourse = {
      id: courses.length + 1,
      name: req.body.name,
      enrollment: req.body.enrollment,
    };
    courses.push(newCourse); // add to the course list
    return res.send(newCourse); //convention, return the new object
  }
});

//new API for put
app.put("/api/courses/:id", async (req, res) => {
  //step 1: look up the course, if not found return 404, resource not found
  const course = courses.find((c) => c.id === parseInt(req.params.id));
  if (!course) res.status(404).send("Course does not exist...");

    const { error, value } = validateCourse(userInput);

    if (error) {
        //step2: validate and return 400 if the input is not in good shape
        return res.status(400).send(error.message);
    } else {
        // step3: if no error, then update the course and return the updated course in the response with proper status
        course.name = req.body.name;
        course.enrollment = req.body.enrollment;

        return res.status(200).send("Successfully modified course with id: " + course.id);

        // courses.push(newCourse); // add to the course list
        // return res.send(newCourse); //convention, return the new object
    }
});

//new API for delete
app.delete("/api/courses/:id", async (req, res) => {
  //step 1: look up the course, if not found return 404, resource not found
  const course = courses.find((c) => c.id === parseInt(req.params.id));
  if (!course) res.status(404).send("Course does not exist..."); // course doesn't exist

  // delete course
  courses.splice(courses.indexOf(course), 1); // remove the course from the list
  return res.status(200).send("Successfully deleted course with name: " + course.name);
  
});

app.listen(port, () => console.log(`Listening on port: ${port}`));