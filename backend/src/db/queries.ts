import {db} from "./index";
import {desc, eq} from "drizzle-orm";
import {
    users,
    comments,
    products,
    type NewUser,
    type Newcomment,
    type Newproduct,
} from "./schema";
import { User } from "@clerk/express";

// USER QUERIES
 export const createUser = async (data: NewUser) =>{
    const [user] = await db.insert(users).values(data).returning();
 };

 export const getUserById =async (id: string) => {
    return db.query.users.findFirst({ where: eq( users.id, id)});
 };

 export const updateUser = async (id: string, data: Partial<NewUser>) => {
    const existingUser = await getUserById(id);
    if (!existingUser) {
        throw new Error(`user with id ${id} not found`);
    }

    const [user] = await db.update(users).set(data).where(eq(users.id, id)).returning();
    return user;
};
  // upser create or update

  export const upsertUser = async (data: NewUser) => {
    const [user] =await db
    .insert(users)
    .values(data)
    .onConflictDoUpdate({
        target: users.id,
        set: data,
    })
    .returning();
    return user;
  };

  // product queries
   
 export const createProduct= async (data: Newproduct) =>{
    const [user] = await db.insert(products).values(data).returning();
    return products;
 };

 export const getAllproducts = async () => {
    return db.query.products.findMany({
        orderBy: (product, { desc }) => [desc(product.createdAt)],
    });
};






