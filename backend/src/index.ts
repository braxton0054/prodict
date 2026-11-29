import express from "express"
import cros from "cors"

import {ENV} from "./config/env"
import { clerkMiddleware } from '@clerk/express'

const app = express()
app.use(cros({origin: ENV.FRONTEND_URL }));
app.use(clerkMiddleware()); // auth body
app.use(express.json()); //parse JSON bodies
app.use(express.urlencoded({extended: true})); // parese from data like html




app.get("/", (req, res) => { 
    res.json({
        message: "welcome to production API - powerd by PostgreSQL, Drizzle ORM & Clerk Auth",
        endpoints: {
            users: "/api/users",
            products: "/api/products",
            comments: "/api/comments",
        },
    });
});

app.listen(ENV.PORT, () => console.log("server is up and running on PORT:ENV.PORT"));