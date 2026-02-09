import { DataTypes } from "sequelize";
import sequelize from "../../../config/database.js";

const Organization = sequelize.define(
  "Organization",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    slug: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    ownerId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: "users",
        key: "id",
      },
    },
  },
  {
    timestamps: true,
    tableName: "organizations",
  },
);

// --- Associations ---
Organization.associate = (models) => {
  // 1. Ek Organization ka aik hi Owner (User) hota hai
  Organization.belongsTo(models.User, {
    foreignKey: "ownerId",
    as: "owner",
  });

  // 2. Ek Organization ke paas bahut saare Employees/Staff (Users) ho sakte hain
  Organization.hasMany(models.User, {
    foreignKey: "orgId",
    as: "staff",
  });

  // // 3. Ek Organization ke bahut saare Events ho sakte hain
  // Organization.hasMany(models.Event, {
  //   foreignKey: "orgId",
  //   as: "events",
  // });
};

export default Organization;
