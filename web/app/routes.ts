import { index, prefix, route, type RouteConfig } from "@react-router/dev/routes";

export default [
  index("routes/domu.tsx"),
  ...prefix("nauc-se", [
    index("routes/nauc-se/index.tsx"),
    route("vyplatni-paska", "routes/nauc-se/vyplatni-paska.tsx"),
    route("brigada", "routes/nauc-se/brigada.tsx"),
    route("rozpocet", "routes/nauc-se/rozpocet.tsx"),
    route("pujcka", "routes/nauc-se/pujcka.tsx"),
    route("sporeni", "routes/nauc-se/sporeni.tsx"),
    route("investovani", "routes/nauc-se/investovani.tsx"),
    route("podvody", "routes/nauc-se/podvody.tsx"),
    route("slovnicek", "routes/nauc-se/slovnicek.tsx"),
  ]),
  route("hra", "routes/hra.tsx"),
  route("summit", "routes/summit.tsx"),
  route("skoly", "routes/skoly.tsx"),
  route("partneri", "routes/partneri.tsx"),
  route("zapoj-se", "routes/zapoj-se.tsx"),
  route("ke-stazeni", "routes/ke-stazeni.tsx"),
  route("o-projektu", "routes/o-projektu.tsx"),
  route("kontakt", "routes/kontakt.tsx"),
  route("ochrana-osobnich-udaju", "routes/ochrana-osobnich-udaju.tsx"),
  route("newsletter", "routes/newsletter.tsx"),
  route("udrzba", "routes/udrzba.tsx"),
  route("*", "routes/404.tsx"),
] satisfies RouteConfig;
