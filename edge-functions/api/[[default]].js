import { handleRequest } from "../../src/router.js";

export async function onRequest(context) {
  return handleRequest(context.request, context.env || {});
}

export default onRequest;
