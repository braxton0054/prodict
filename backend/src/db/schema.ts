import { pgTable , text, timestamp, uuid } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { unique } from "drizzle-orm/gel-core";

export const users = pgTable("users" ,{
    id: text("d").primaryKey().unique(), // clerkId
    email: text("name").notNull().unique(),
    name: text("name"),
    ImageUrl: text("imageur_url"),
    createdAt: timestamp("create_at", { mode: "date"}).notNull().defaultNow(),
    upadteAt: timestamp("uptdate_at", { mode: "date"})
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date()),
});

export const products = pgTable("products", {
    id: uuid("id").defaultRandom().primaryKey(),
    title: text("title").notNull(),
    decription: text(" description").notNull(),
    imageUrl: text("image_url").notNull(),
    userId: text("userId")
    .notNull()
    .references(() => users.id,{ onDelete: "cascade" }),
   createdAt: timestamp("create_at", { mode: "date"}).notNull().defaultNow(),
    upadteAt: timestamp("uptdate_at", { mode: "date"}).notNull().defaultNow(),

});

export const comments = pgTable("comments",{
   id: uuid("id").defaultRandom().primaryKey(),
    content: text("content").notNull(),
     userId: text("userId")
    .notNull()
    .references(() => users.id,{ onDelete: "cascade" }),
    productId: uuid("productId")
    .notNull()
    .references(() => products.id,{ onDelete: "cascade" }),
   createdAt: timestamp("create_at", { mode: "date"}).notNull().defaultNow(),

});

export const usersRelations =relations(users, ({ many }) => ({
    products: many(products), // one user - many products
    comments: many(comments), // one users - many comments

})) ;

export const productsRelations = relations(products, ({ one, many }) => ({
comments: many(comments),
}));

export const commentsRelations = relations(comments,({ one })=> ({
    user: one(users, { fields: [comments.userId], references: [users.id]}),
    product: one(products, { fields: [comments.productId], references: [products.id]})

}));

// types inference

export type user =typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;

export type product = typeof products.$inferSelect;
export type Newproduct = typeof products.$inferInsert;

export type comment =typeof comments.$inferSelect;
export type Newcomment = typeof comments.$inferSelect;