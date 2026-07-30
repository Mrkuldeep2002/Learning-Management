import express from "express";
import dotenv from "dotenv";
import bodyParser from "body-parser";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import dynamoose from "dynamoose";

import dynamoosePkg from "dynamoose";
const { aws } = dynamoosePkg;
//ROUTES IMPORT

import courseRoutes from "./Routes/CourseRoutes.js";
// CONFIGURATION
dotenv.config();

const isProduction = process.env.NODE_ENV === "production";

if (process.env.NODE_ENV !== "production") {
  console.log("Using local DynamoDB:", process.env.DYNAMO_DB_ENDPOINT);
    dynamoose.aws.ddb.set(
    new dynamoose.aws.ddb.DynamoDB({
      endpoint: process.env.DYNAMO_DB_ENDPOINT,
      region: "local",
      credentials: {
        accessKeyId: "fakeMyKeyId",
        secretAccessKey: "fakeSecretAccessKey"
      }
    })
  );
}
const app = express();
app.use(express.json());
app.use(helmet());
app.use(helmet.crossOriginResourcePolicy({ policy: "cross-origin" }));
app.use(morgan("common"));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));
app.use(cors());

// ROUTES
app.get("/", (req, res) => {
  res.send("Hello World");
});

 app.use("/courses", courseRoutes);
// app.use("/users/clerk", requireAuth(), userClerkRoutes);
// app.use("/transactions", requireAuth(), transactionRoutes);
// app.use("/users/course-progress", requireAuth(), userCourseProgressRoutes);


// SERVER
const port = process.env.PORT || 3000;
if (!isProduction) {
  app.listen(port, () => {
    console.log(`Server running on port ${port}`);
  });
}