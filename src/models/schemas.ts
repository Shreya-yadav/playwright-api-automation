import { z } from "zod"

 const UserDetails = z.object({
    id: z.number(),
    email: z.string(),
    first_name: z.string(),
    last_name: z.string(),
    avatar: z.string(),
 });

 export const UserDataDetails = z.object({
    data : UserDetails,
 });