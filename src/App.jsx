import { useSelector, useDispatch } from "react-redux"
import { addItem,removeItem } from "./redux/actions/cartActions"

function App() {
  const cart = useSelector(state => state.cart)
  const dispatch = useDispatch();

  const handleAdd = () => {
    const newItem = {
      id: Date.now(),
      name: "Product " + (cart.length + 1),
      price: Math.floor(Math.random() * 100) + 1,
    };
    dispatch(addItem(newItem));
  };

  const handleRemove = (id) => {
    dispatch(removeItem(id));
  };

  return (
    <>
      <div style={{ textAlign: "center", padding: "30px" }}>
      <h1>🛒 Redux Cart (Classic Redux)</h1>
      <button onClick={handleAdd}>Add Random Item</button>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {cart.map((item) => (
          <li key={item.id} style={{ margin: "10px" }}>
            {item.name} - ${item.price}
            <button
              onClick={() => handleRemove(item.id)}
              style={{ marginLeft: "10px" }}
            >
              Remove
            </button>
          </li>
        ))}
      </ul>

      <h3>Total Items: {cart.length}</h3>
    </div>
    </>
  )
}

export default App
