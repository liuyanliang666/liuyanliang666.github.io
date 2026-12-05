import { person } from "@/resources";

/** besideSidebar: on the home page, line the footer up with the content column. */
export function Footer({ besideSidebar = false }: { besideSidebar?: boolean }) {
  return (
    <footer className={besideSidebar ? "site-footer beside-sidebar" : "site-footer"}>
      <p>
        © {new Date().getFullYear()} {person.name}
        <span className="credit">
          Design adapted from{" "}
          <a href="https://github.com/wzsyyh/luka-homepage-template">Luka Homepage Template</a>
        </span>
      </p>
    </footer>
  );
}
