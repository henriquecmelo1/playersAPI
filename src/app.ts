import express, {json} from "express";
import router from "./routes";
import cors from "cors";

export default function createApp(){

    const app = express();
    
    app.use(json())

    const corsOptions = {
        origin: "http://localhost:3000",
        methods: ["GET", "POST", "PATCH", "DELETE"],
        
    }

    app.use(cors(corsOptions))
    
    app.use("/api", router)
    
    

    return app;
    
}