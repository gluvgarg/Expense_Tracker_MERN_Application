import dotenv from "dotenv";

dotenv.config();

if(!process.env.MONGO_URI){
  throw new Error("Mongo_uri is not define in the environment variable");
}

if(!process.env.JWT_SECRET){
  throw new Error("JWT_SECRET is not define in the environment variable");
}


const config = {
  MONGO_URI : process.env.MONGO_URI,
  JWT_SECRET : process.env.JWT_SECRET,
}

export default config;