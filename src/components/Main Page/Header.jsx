import "./css/header.css";

const Header = () => {
  const headers = [
    { parent: "home" },
    { parent: "about" },
    { parent: "pages", children: ["about us", "instructor", "event"] },
    { parent: "blog" },
    { parent: "course" },
    { parent: "contact" },
  ];

  return (
    <div className="header">
      <ul>
        {headers.map((item, index) => (
          <li key={index}>
            {item.parent}
            {item.children && (
              <ol>
                {item.children.map((child, idx) => (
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
