import { initServer } from "./app/index.js";
async function init() {
    const app = await initServer();
    app.listen(8000, () => console.log(`Server started at port:8000`));
    console.log("DB URL:", process.env.DATABASE_URL);
}
init();
//# sourceMappingURL=index.js.map