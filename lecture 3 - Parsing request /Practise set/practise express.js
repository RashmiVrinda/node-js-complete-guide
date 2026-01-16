import express from "express js";
import knex from "knex js";
const app = express();
app.use(express.json());
const knexInstance = knex({client:"sqlite3", connection:{filename: "/path/to/tass.sqlite3",},
useNullAsDefault: true,});
app.get("/api/path", async (req, res)=> {const data = await knexInstance("table").select(res.json(data));});
const users = await knexInstance("user").select("name","email");
