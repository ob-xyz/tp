import type { ReactNode } from "react";
import { NavLink } from "@remix-run/react";

// Order here is the order on screen, left to right
const TABS = [
  { to: "/", label: "For you" },
  { to: "/news", label: "News" },
];

type Props = {
  hidden?: boolean;
  status?: ReactNode; // optional label at the top left, e.g. the 404 flag
};

export default function FeedTabs({ hidden = false, status }: Props) {
  return (
    <header
      className={`feed-topbar${hidden ? " is-hidden" : ""}${
        status ? " has-status" : ""
      }`}
    >
      {status}
      {TABS.map((tab) => (
        <NavLink
          key={tab.to}
          to={tab.to}
          end
          prefetch="intent"
          className={({ isActive }) => `feed-tab${isActive ? " is-active" : ""}`}
        >
          <span className="feed-tab-label">{tab.label}</span>
        </NavLink>
      ))}
    </header>
  );
}