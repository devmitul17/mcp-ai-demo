import { eq } from "drizzle-orm";
import db from "../src/db/index.js";
import { users } from "../src/db/schema/users.schema.js";

export async function getPersonDetails(name) {
    try {
        const [usersData] = await db
            .select()
            .from(users)
            .where(eq(users.firstName, name));
        console.log('usersData', usersData)
        const data = `'${JSON.stringify(usersData)}'`;
        console.log('data', data)
        return data
    } catch (error) {
        const err = `'${JSON.stringify(error)}'`
        return err;
    }
}