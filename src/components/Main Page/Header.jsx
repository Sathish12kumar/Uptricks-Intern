import "./css/header.css";

const Header = () => {
  const headers = [
    { parent: "home", path: "/" },
    { parent: "about", path: "/about" },
    // { parent: "pages", children: ["about us", "instructor", "event"] },
    { parent: "instructor", path: "/" },
    { parent: "course", path: "/" },
    { parent: "contact", path: "/" },
  ];

  return (
    <div className="header">
      <div className="logo">UpGrade</div>
      <ul>
        {headers.map((item, index) => (
          <li key={index}>
            <a href={item.path}>{item.parent}</a>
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
      <button>
        <i className="fa-regular fa-circle-user"></i>signin
      </button>
    </div>
  );
};

export default Header;
