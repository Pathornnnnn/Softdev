import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  route("/", "routes/home.tsx"),

  route("login", "routes/LoginLayout.tsx", [
    index("components/login/LoginPage.tsx"),
  ]),
] satisfies RouteConfig;
