function Categories() {
  const categories = [
    "Food",
    "Transport",
    "Entertainment",
    "Bills",
    "Shopping",
  ];

  return (
    <div>
      <h1>Categories</h1>

      {categories.map((category, index) => (
        <div key={index} className="card">
          {category}
        </div>
      ))}
    </div>
  );
}

export default Categories;