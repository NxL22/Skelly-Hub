// =============================================================================
// SCRIPT: Convertir usuario a admin
// =============================================================================
// Uso: node back/scripts/make-admin.js <email>
// Ejemplo: node back/scripts/make-admin.js tu@email.com
//
// IMPORTANTE: Este script solo lo debes correr TÚ, localmente.
// Nunca expongas un endpoint para crear admins.
// =============================================================================

import "../src/config/env.js";
import sequelize from "../src/config/db.js";
import { AuthEntity, UserEntity } from "../src/entities/index.js";

async function makeAdmin() {
  const email = process.argv[2];

  if (!email) {
    console.error("❌ Debes pasar un email como argumento");
    console.error("   Uso: node back/scripts/make-admin.js <email>");
    process.exit(1);
  }

  try {
    // Conectar a la DB
    await sequelize.authenticate();

    // Buscar el Auth por email
    const auth = await AuthEntity.findOne({ where: { email } });

    if (!auth) {
      console.error(`❌ No existe un usuario con email: ${email}`);
      process.exit(1);
    }

    // Buscar el User asociado a ese Auth
    const user = await UserEntity.findOne({ where: { authId: auth.id } });

    if (!user) {
      console.error(`❌ El Auth existe pero no tiene User asociado (raro)`);
      process.exit(1);
    }

    if (user.role === "admin") {
      console.log(`ℹ️  ${email} ya es admin`);
      process.exit(0);
    }

    // Actualizar rol a admin
    await user.update({ role: "admin" });

    console.log(`✅ ${email} ahora es ADMIN`);
    console.log(`   Username: @${user.username}`);
    console.log(`   Display:  ${user.displayName}`);
  } catch (error) {
    console.error("❌ Error:", error.message);
    process.exit(1);
  } finally {
    await sequelize.close();
  }
}

makeAdmin();
