#site urls
# Overview

This software was created as a budgeting application designed to help people manage their monthly expenses. Users can create budgets, organize spending in categories, and keep track of transactions. 

The application uses MongoDB Atlas, a NoSQL database to store and manage the infromation. The frontend is built using React and TypeScript. The backend uses Node.js, Express, and Mongoose for communication with the database. The frontend sends HTTP requests to the backend through REST API routes, the backend processes the requests and uses Mongoose to perform database operations.

This software was created to practice integrating software with a Cloud Database.

(https://youtu.be/5D08XfaibF4)


# Cloud Database

The cloud database I used for this website is MongoDB Atlas. It is a NoSQL database service. Information is stored in collection using a JSON format instead of tables. 

My structure includes 4 main collections. The users to store a persons information. The categories to divide a budget into different spending categories. The Budgets which stores data important to a budget like date, income, spendings, etc. Lastly, transactions which stores information for all money spent, when and what it is spent on. 

The collections are related through MongoDb ObjectId references. 

# Development Environment

-TypeScript 
-JavaScript (React and Node.js)
-HTML
-CSS
-Express.js
-Mongoose
-MongoDB Atlas
-MongoDB
-VS Code
-Git
-npm
-REST API
-HTTP Requests

# Useful Websites

- [MongoDb CRUD opperations](https://www.geeksforgeeks.org/mongodb/mongodb-crud-operations/)
- [NodeJs HTTP Module](https://www.geeksforgeeks.org/node-js/node-js-http-module/)

# Future Work
- First I would like to add a login and registrations systems for users to be able to securely access their information
- I would also like to improve the dashboard and add more visuals for users to better see their user habits.
- Improve the application design for better nacigation, confirmation messages, and more helpful error messages, and more validations.
