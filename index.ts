import { app } from "./src/server";

app.listen(process.env.PORT ? Number(process.env.PORT) : 3000);