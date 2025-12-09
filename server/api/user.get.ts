import { getById } from "../controller/user";

// server/api/user.get.ts
export default defineEventHandler((event) => {
  if (event.context.user) {
    return getById(event);

  }
  return event.context.user

});