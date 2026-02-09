import mongoose from 'mongoose';
export const connectDB = async () => {
try {
    await mongoose.connect(
    //  "mongodb+srv://hhungzspo2003_db_user:PUdOg6jXpg3WGVB9@cluster0.dle8j4i.mongodb.net/dev?appName=Cluster0"
    process.env.MONGODB_CONNECT_STRING

    );
    console.log("MongoDB connected successfully");
}
    catch (error)
     {
        console.error("Database connection error:", error);
        process.exit(1);
    }

}