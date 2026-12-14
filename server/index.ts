import cron from "node-cron";
import { app } from "./app";
import { sendAlerts } from "./alerts";

cron.schedule("0 8 * * *", sendAlerts);

const port = process.env.PORT ?? 3000;
app.listen(port, () => console.log(`Listening on port ${port}`));
