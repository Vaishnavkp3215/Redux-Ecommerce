import { useSelector } from "react-redux";
import { selectCategories } from "../redux/slices/categorySlice";

function Categories() {
  const categories = useSelector(selectCategories);

  return (
    <div>
      <h2>Categories</h2>
      {categories.length === 0 ? (
        <p>No categories available.</p>
      ) : (
        categories.map((c, index) => <div key={index}>{c.name || c}</div>)
      )}
    </div>
  );
}

export default Categories;
