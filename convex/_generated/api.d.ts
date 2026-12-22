/* eslint-disable */
/**
 * Generated `api` utility.
 *
 * THIS CODE IS AUTOMATICALLY GENERATED.
 *
 * To regenerate, run `npx convex dev`.
 * @module
 */

import type * as aufgaben from "../aufgaben.js";
import type * as auth from "../auth.js";
import type * as beitragssatz from "../beitragssatz.js";
import type * as files from "../files.js";
import type * as finanzen from "../finanzen.js";
import type * as http from "../http.js";
import type * as kostenstellen from "../kostenstellen.js";
import type * as kostenstellenUtils from "../kostenstellenUtils.js";
import type * as listen from "../listen.js";
import type * as mitglieder from "../mitglieder.js";
import type * as permissions from "../permissions.js";
import type * as rbac from "../rbac.js";
import type * as rollen from "../rollen.js";
import type * as sendMails from "../sendMails.js";
import type * as sepa from "../sepa.js";
import type * as verein from "../verein.js";

import type {
  ApiFromModules,
  FilterApi,
  FunctionReference,
} from "convex/server";

declare const fullApi: ApiFromModules<{
  aufgaben: typeof aufgaben;
  auth: typeof auth;
  beitragssatz: typeof beitragssatz;
  files: typeof files;
  finanzen: typeof finanzen;
  http: typeof http;
  kostenstellen: typeof kostenstellen;
  kostenstellenUtils: typeof kostenstellenUtils;
  listen: typeof listen;
  mitglieder: typeof mitglieder;
  permissions: typeof permissions;
  rbac: typeof rbac;
  rollen: typeof rollen;
  sendMails: typeof sendMails;
  sepa: typeof sepa;
  verein: typeof verein;
}>;

/**
 * A utility for referencing Convex functions in your app's public API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = api.myModule.myFunction;
 * ```
 */
export declare const api: FilterApi<
  typeof fullApi,
  FunctionReference<any, "public">
>;

/**
 * A utility for referencing Convex functions in your app's internal API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = internal.myModule.myFunction;
 * ```
 */
export declare const internal: FilterApi<
  typeof fullApi,
  FunctionReference<any, "internal">
>;

export declare const components: {
  betterAuth: import("@convex-dev/better-auth/_generated/component.js").ComponentApi<"betterAuth">;
  r2: import("@convex-dev/r2/_generated/component.js").ComponentApi<"r2">;
  resend: import("@convex-dev/resend/_generated/component.js").ComponentApi<"resend">;
};
