import { app } from "./app.js";
import { isConnect } from "./src/config/prismaConnection.js";

const port = process.env.PORT || 4000;

const startServer = async () => {
    try {
        await isConnect();

        console.log("Database connected successfully! ✅");

        app.listen(port, () => {
            console.log(`app is running on port ${port}`);
        });

    } catch (err) {
        console.error("Database connection failed:", err);
    }
};

startServer();