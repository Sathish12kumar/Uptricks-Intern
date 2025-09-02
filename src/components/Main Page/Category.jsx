import "./css/category.css";
const Category = () => {
  const categorys = [
    {
      icons: "https://img.icons8.com/ios/200/1A1A1A/imac-settings.png",
      name: "web development",
    },
    {
      icons:
        "https://img.icons8.com/external-flatart-icons-outline-flatarticons/200/1A1A1A/external-graphic-design-advertising-flatart-icons-outline-flatarticons.png",
      name: "Graphical design",
    },
    {
      icons:
        "https://img.icons8.com/external-smashingstocks-mixed-smashing-stocks/200/1A1A1A/external-data-science-data-analytics-and-statistics-smashingstocks-mixed-smashing-stocks.png",
      name: "data science",
    },
    {
      icons:
        "https://img.icons8.com/external-others-pike-picture/200/1A1A1A/external-Coding-dev-others-pike-picture-2.png",
      name: "mobile app development",
    },
    {
      icons:
        "https://img.icons8.com/external-smashingstocks-detailed-outline-smashing-stocks/200/1A1A1A/external-Machine-learning-smooth-conceptual-smashingstocks-detailed-outline-smashing-stocks.png",
      name: "meachine learning",
    },
    {
      icons:
        "https://img.icons8.com/external-glyph-design-circle/200/1A1A1A/external-Cyber-Security-ui-design-solid-design-circle.png",
      name: "cyber security",
    },
    {
      icons:
        "https://img.icons8.com/external-flatart-icons-outline-flatarticons/200/1A1A1A/external-digital-marketing-digital-marketing-flatart-icons-outline-flatarticons.png",
      name: "digital marketing",
    },
    {
      icons: "https://img.icons8.com/ios/200/1A1A1A/public-cloud.png",
      name: "cloud computing",
    },
    {
      icons: "https://img.icons8.com/badges/200/combo-chart.png",
      name: "Business & Entrepreneurship",
    },
    {
      icons: "https://img.icons8.com/carbon-copy/200/1A1A1A/camera.png",
      name: "Business & Entrepreneurship",
    },
    {
      icons: "https://img.icons8.com/wired/200/1A1A1A/web-design.png",
      name: "Ui/Ux deginer",
    },
    {
      icons: "https://img.icons8.com/dotty/200/1A1A1A/ps-controller.png",
      name: "game development",
    },
    {
      icons: "https://img.icons8.com/parakeet-line/200/1A1A1A/language.png",
      name: "Language Learning",
    },
    {
      icons: "https://img.icons8.com/ios/200/1A1A1A/about-me.png",
      name: "Personal development",
    },
    {
      icons:
        "https://img.icons8.com/external-prettycons-lineal-prettycons/200/1A1A1A/external-financial-business-and-finance-prettycons-lineal-prettycons.png",
      name: "Finance & Accounting",
    },
  ];
  return (
    <div className="category">
      <div className="title">categary</div>
      <div className="headline">Join the Revolution</div>
      <div className="groupCategory">
        {categorys.map((lis, id) => (
          <li key={id}>
            <img src={lis.icons} alt={lis.name} />
            {lis.name}
          </li>
        ))}
      </div>
    </div>
  );
};

export default Category;
