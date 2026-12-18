import "dotenv/config"
import mongoose from "mongoose";

const dataBaseConection = async() => {
    try {
        const connection = await mongoose.connect(process.env.MONGO_DB_URL);

        if(!connection){
            console.log("failed to connect database");
        }

    } catch (error) {
        console.log(error.message);
    };
}

export default dataBaseConection;