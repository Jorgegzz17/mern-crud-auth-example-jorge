import mongoose from "mongoose";

const connectDB = async (mongoURI) => {
    if(!mongoURI) {
        throw new Error("MMONGODB_URI is requerid");
    }

    mongoose.set('strictQuery', true);
    await mongoose.connect(mongoUri);
    console.log('Connected to MongoDB')
};

export default connectDB;