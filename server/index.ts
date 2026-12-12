import cron from "node-cron";
import { app } from "./app";
import { sendAlerts } from "./alerts";

cron.schedule("0 8 * * *", sendAlerts);

app.listen(3000, () => console.log("Listening on http://localhost:3000"));
