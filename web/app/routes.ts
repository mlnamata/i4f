import { index, route, type RouteConfig } from "@react-router/dev/routes";

export default [
  index("routes/domu.tsx"),
  route("hra", "routes/hra.tsx"),
  route("summit", "routes/summit.tsx"),
  route("skoly", "routes/skoly.tsx"),
  route("partneri", "routes/partneri.tsx"),
  route("zapoj-se", "routes/zapoj-se.tsx"),
  route("o-projektu", "routes/o-projektu.tsx"),
  route("kontakt", "routes/kontakt.tsx"),
  route("ochrana-osobnich-udaju", "routes/ochrana-osobnich-udaju.tsx"),
  route("newsletter", "routes/newsletter.tsx"),
  route("*", "routes/404.tsx"),
] satisfies RouteConfig;
