import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function PageTitleHandler() {
  const location = useLocation();

  useEffect(() => {
    switch (location.pathname) {
      case "/":
        document.title = "Royal Salon | Home";
        break;
      case "/about":
        document.title = "Royal Salon | About";
        break;
      case "/services":
        document.title = "Royal Salon | Services";
        break;
      case "/team":
        document.title = "Royal Salon | Team";
        break;
      case "/contact":
        document.title = "Royal Salon | Contact";
        break;
      default:
        document.title = "Royal Salon";
    }
  }, [location]);

  return null; // this component doesn’t render anything
}
