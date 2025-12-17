import { Outlet } from "react-router-dom";
import Navigation from "./Navigation";

export default function Layout() {
  return (
    <>
      <Navigation />
      <div className="container mt-4">
        <Outlet />
      </div>
    </>
  );
}
