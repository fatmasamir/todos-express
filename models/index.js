import sequelize from "../db/index.js";  // الاتصال بالـ MySQL
import User from "./user.js";
import Todo from "./todo.js";

User.hasMany(Todo, { foreignKey: "userId", onDelete: "CASCADE" });
Todo.belongsTo(User, { foreignKey: "userId" });

// تصدير كل شيء
export { sequelize, User, Todo };
