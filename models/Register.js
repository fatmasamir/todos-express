import { DataTypes } from "sequelize";
import sequelize from "../db/index.js";

const Register = sequelize.define("users",
  {
    username: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    password: {
      type: DataTypes.STRING(255), // مهم جدًا للـ bcrypt hash
      allowNull: false,
    },
  },
  {
    timestamps: false, // لو مش محتاجة createdAt/updatedAt
  }
);

export default Register;
