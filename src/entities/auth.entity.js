// =============================================================================
// AUTH ENTITY
// =============================================================================
// Maneja TODO lo relacionado con autenticación y verificación.
// Está separado de User para:
//   1. Nunca exponer accidentalmente passwordHash en respuestas
//   2. Facilitar migración a OAuth en el futuro
//   3. Responsabilidad única: Auth = credenciales, User = perfil
//
// ┌─────────────────────────────────────────────────────────────────────────────┐
// │ RELACIÓN                                                                    │
// ├─────────────────────────────────────────────────────────────────────────────┤
// │ Auth 1 ──── 1 User  (un auth tiene exactamente un perfil de usuario)        │
// └─────────────────────────────────────────────────────────────────────────────┘
// =============================================================================
// =============================================================================
// AUTH ENTITY (SIN CAMBIOS FUNCIONALES, SOLO PARA CONTEXTO)
// =============================================================================

import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const AuthEntity = sequelize.define(
  "Auth",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },

    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: { isEmail: true },
      comment: "Correo único para login y notificaciones",
    },

    passwordHash: {
      type: DataTypes.STRING,
      allowNull: false,
      comment: "Contraseña hasheada con bcrypt (NUNCA en plano)",
    },

    isVerified: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: false,
      comment: "true si confirmó su email",
    },

    otp: {
      type: DataTypes.STRING(6),
      allowNull: true,
      comment: "Código temporal de verificación (6 dígitos)",
    },

    otpExpiresAt: {
      type: DataTypes.DATE,
      allowNull: true,
      comment: "Fecha/hora en que expira el OTP",
    },

    lastLoginAt: {
      type: DataTypes.DATE,
      allowNull: true,
      comment: "Última vez que inició sesión",
    },

    failedLoginAttempts: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
      comment: "Intentos fallidos (para bloqueo temporal)",
    },

    lockedUntil: {
      type: DataTypes.DATE,
      allowNull: true,
      comment: "Si no es null, la cuenta está bloqueada hasta esta fecha",
    },
  },
  {
    tableName: "auth",
    timestamps: true,
    underscored: true,
  }
);

export default AuthEntity;
