import { Children } from "react";
import "./header.css";

const Header = () => {
  const headers = [
    { parent: "home" },
    { parent: "about" },
    { parent: "pages", Children: ["about us", "instructor", "event"] },
    { parent: "blog" },
    { parent: "contact" },
  ];

  return (
    <div className="header">
      <ul>
        {headers.map((item, index) => (
          <li key={index}>
            {item.parent}
            {item.Children && (
              <ol>
                {item.Children.map((child, idx) => (
                  <li key={idx}>{child}</li>
                ))}
              </ol>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Header;
