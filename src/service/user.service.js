import sequelize from "../config/db.js";
import bcrypt from "bcrypt";
import { Op } from "sequelize";
import UserEntity from "../entities/user.entity.js";
import AuthEntity from "../entities/auth.entity.js";

const SALT_ROUNDS = 12;

export async function CreateUser(payload) {
  const {
    email,
    password,        // 👈 password PLANO
    username,
    displayName,
    avatar = null,
    profession = null,
    countryCode = null,
    bio = null,
  } = payload ?? {};

  if (!email || !password || !username || !displayName) {
    const err = new Error("email, password, username y displayName son obligatorios");
    err.status = 400;
    throw err;
  }

  return await sequelize.transaction(async (t) => {
    // 1) Precheck únicos
    const [authExists, userExists] = await Promise.all([
      AuthEntity.findOne({
        where: { email },
        attributes: ["id"],
        transaction: t,
      }),
      UserEntity.findOne({
        where: { [Op.or]: [{ username }, { displayName }] },
        attributes: ["id", "username", "displayName"],
        transaction: t,
      }),
    ]);

    if (authExists) {
      const err = new Error("El email ya está en uso");
      err.status = 409;
      throw err;
    }

    if (userExists) {
      const conflict =
        userExists.username === username ? "username" : "displayName";
      const err = new Error(`El ${conflict} ya está en uso`);
      err.status = 409;
      throw err;
    }

    // 2) Hash de password (ACÁ, nunca afuera)
    const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);

    // 3) Create Auth
    const auth = await AuthEntity.create(
      { email, passwordHash },
      { transaction: t }
    );

    // 4) Create User
    const user = await UserEntity.create(
      {
        authId: auth.id,
        username,
        displayName,
        avatar,
        profession,
        countryCode,
        bio,
      },
      { transaction: t }
    );

    // ⚠️ Nunca devolver passwordHash
    return {
      id: user.id,
      username: user.username,
      displayName: user.displayName,
      avatar: user.avatar,
      profession: user.profession,
      countryCode: user.countryCode,
      bio: user.bio,
      createdAt: user.createdAt,
    };
  });
}
