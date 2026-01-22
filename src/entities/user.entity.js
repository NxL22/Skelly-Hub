// =============================================================================
// USER ENTITY
// =============================================================================
// Representa el PERFIL PÚBLICO de cualquier usuario en Skelly Hub.
// NO contiene credenciales (eso va en AuthEntity).
//
// ┌─────────────────────────────────────────────────────────────────────────────┐
// │ RELACIONES                                                                  │
// ├─────────────────────────────────────────────────────────────────────────────┤
// │ User 1 ──── 1 Auth            (credenciales de login)                       │
// │ User 1 ──── N UserMembership  (planes FREE / VERIFIED_ANNUAL)               │
// │ User 1 ──── N Case            (casos clínicos que sube)                     │
// │ User 1 ──── N CaseLike        (likes que da)                                │
// │ User 1 ──── N CaseSave        (casos que guarda)                            │
// └─────────────────────────────────────────────────────────────────────────────┘
// =============================================================================
// =============================================================================
// USER ENTITY (MODIFICADO)
// =============================================================================
// Representa el PERFIL PÚBLICO de cualquier usuario en Skelly Hub.
// NO contiene credenciales (eso va en AuthEntity).
// =============================================================================

import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const UserEntity = sequelize.define(
  "User",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },

    // FK → Auth (relación 1:1 REAL)
    authId: {
      type: DataTypes.UUID,
      allowNull: false,
      unique: true,
      references: {
        model: "auth", // nombre de tabla
        key: "id",
      },
      onUpdate: "CASCADE",
      onDelete: "CASCADE",
      comment: "FK a la tabla auth (credenciales)",
    },

    username: {
      type: DataTypes.STRING(30),
      allowNull: false,
      unique: true,
      validate: {
        is: /^[a-z0-9_]+$/i,
        len: [3, 30],
      },
      comment: "Handle único (ej: @skelly_fan). Solo a-z, 0-9, _",
    },

    displayName: {
      type: DataTypes.STRING(30),
      allowNull: false,
      unique: true,
      validate: { len: [2, 30] },
      comment: "Nombre visible único en la app",
    },

    role: {
      type: DataTypes.ENUM("user", "admin"),
      allowNull: false,
      defaultValue: "user",
      comment: "user = normal, admin = puede moderar",
    },

    isBanned: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
      comment: "true = no puede acceder a la app",
    },

    avatar: {
      type: DataTypes.STRING,
      allowNull: true,
      validate: { isUrl: true },
      comment: "URL de la foto de perfil",
    },

    profession: {
      type: DataTypes.STRING(100),
      allowNull: true,
      comment: "Ej: Radiólogo, Estudiante de Medicina",
    },

    countryCode: {
      type: DataTypes.STRING(2),
      allowNull: true,
      validate: { isAlpha: true, len: [2, 2] },
      comment: "Código ISO 3166-1 alpha-2 (ej: MX, US, AR)",
    },

    bio: {
      type: DataTypes.STRING(300),
      allowNull: true,
      comment: "Descripción corta del perfil",
    },
  },
  {
    tableName: "users",
    timestamps: true,
    underscored: true,
  }
);


export default UserEntity;
