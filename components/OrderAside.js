import { formatPrice } from "@/data/menu";

export default function OrderAside({
  cartItems,
  total,
  customerName,
  service,
  status,
  onUpdateItem,
  onCustomerNameChange,
  onServiceChange,
  onPlaceOrder,
}) {
  return (
    <aside id="bill" className="order">
      <h2>Your Order</h2>

      <div id="lines">
        {cartItems.length === 0 ? (
          <p>Your order is empty.</p>
        ) : (
          cartItems.map(({ name, price, qty }) => (
            <div className="row qty" key={name}>
              <span>{name}</span>
              <button
                type="button"
                aria-label={`Remove one ${name}`}
                onClick={() => onUpdateItem(name, -1, price)}
              >
                −
              </button>
              <span className="count">{qty}</span>
              <button
                type="button"
                aria-label={`Add one ${name}`}
                onClick={() => onUpdateItem(name, 1, price)}
              >
                +
              </button>
              <b>{formatPrice(price * qty)}</b>
            </div>
          ))
        )}
      </div>

      <div className="row total">
        <span>Total</span>
        <span id="tot">{formatPrice(total)}</span>
      </div>

      <input
        type="text"
        id="name"
        placeholder="Your name"
        aria-label="Your name"
        value={customerName}
        onChange={(event) => onCustomerNameChange(event.target.value)}
      />

      <fieldset id="service">
        <legend>Order Service</legend>
        <label>
          <input
            type="radio"
            name="service"
            value="pickup"
            checked={service === "pickup"}
            onChange={(event) => onServiceChange(event.target.value)}
          />{" "}
          Counter Pickup (Ready in 6 mins)
        </label>
        <label>
          <input
            type="radio"
            name="service"
            value="dine-in"
            checked={service === "dine-in"}
            onChange={(event) => onServiceChange(event.target.value)}
          />{" "}
          Dine-in Ceramic Cup
        </label>
      </fieldset>

      <button
        type="button"
        id="place-order"
        className="btn"
        disabled={cartItems.length === 0}
        onClick={onPlaceOrder}
      >
        Place Order
      </button>

      <p id="status" role="status" aria-live="polite">
        {status}
      </p>
    </aside>
  );
}
