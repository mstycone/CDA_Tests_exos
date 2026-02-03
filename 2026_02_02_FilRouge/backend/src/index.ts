 import express, { Request, Response } from "express";
 import router from "./routes/courses.routes.js";
 
 const app = express();

 app.use(express.json());

 app.use((_req: Request, res: Response, next) => {
    res.header('Access-Control-Allow-Origin', 'http://127.0.0.1:5500');
    res.header('Access-Control-Allow-Methods', 'GET,POST,PUT,PATCH,DELETE,OPTIONS');
    res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    if (_req.method === 'OPTIONS') return res.sendStatus(204);
    next();
});

app.get('/courses', router);

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Serveur est bien en marche sur http://localhost:${PORT}`);
});

