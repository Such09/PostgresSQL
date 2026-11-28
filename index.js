import { app } from "./app.js";
import { isConnect } from "./src/config/prismaConnection.js";

const port = process.env.PORT || 4000

app.listen(port, () => {
    console.log(`app is running on port ${port}`)
})

isConnect()
    .then(() => {
        console.log("Database connected successfully! ✅");
    })
    .catch((err) => {
        console.log('error: ', err);
    })
