import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  route("/", "routes/HomeLayout.tsx", [index("components/home/HomePage.tsx")]),

  route("login", "routes/LoginLayout.tsx", [
    index("components/login/LoginPage.tsx"),
  ]),

  route("register", "routes/RegisterLayout.tsx", [
    index("components/register/RegisterPage.tsx"),
  ]),

  route("report", "routes/ReportLayout.tsx", [
    index("components/report/ReportPage.jsx"),
  ]),
] satisfies RouteConfig;
