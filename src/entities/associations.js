// =============================================================================
// ASSOCIATIONS (NUEVO ARCHIVO)
// =============================================================================
// src/entities/associations.js

import AuthEntity from "./auth.entity.js";
import UserEntity from "./user.entity.js";

AuthEntity.hasOne(UserEntity, {
  foreignKey: "authId",
  as: "user",
});

UserEntity.belongsTo(AuthEntity, {
  foreignKey: "authId",
  as: "auth",
});
