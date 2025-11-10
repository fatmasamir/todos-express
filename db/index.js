import { Sequelize } from "sequelize";
import dotenv from "dotenv";
dotenv.config();

const sequelize = new Sequelize(
  process.env.DB_NAME, // لازم يكون tododb
  process.env.DB_USER, // root
  process.env.DB_PASS, // فاضي لو انتي مش عاملة باسورد
  {
    host: "localhost",
    dialect: "mysql",
  });
  
  try {
    await sequelize.authenticate();
    console.log("✅ Connected to MySQL successfully!");
  } catch (error) {
    console.error("❌ Unable to connect to the database:", error);
  }
  
  export default sequelize;