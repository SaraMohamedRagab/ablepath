import { useDispatch } from 'react-redux'
import { cartControlBase } from '../../styles/buttonStyles'

import { addItems, removeItems, openDrawer } from '../../store/cartSlice'

function QuantityControl({ item, onRemoved }) {
  const dispatch = useDispatch()

  function handleAddItem(item) {
    dispatch(addItems(item))
  }

  function handleOpenDrawer() {
    dispatch(openDrawer())
  }

  function handleDeleteItem(item) {
    if (item.quantity === 1) onRemoved?.()
    dispatch(removeItems(item))
  }
  return (
    <div className={`${cartControlBase} w-36  flex items-center justify-between px-4 mt-auto`}>
      <button
        type="button"
        aria-label={`Decrease quantity of ${item.name}`}
        className="text-content-on-action text-3xl leading-none  flex items-center justify-center cursor-pointer"
        onClick={() => handleDeleteItem(item)}
      >
        −
      </button>

      <span
        className="text-content-on-action text-3xl leading-none  text-center"
        aria-live="polite"
        aria-atomic="true"
      >
        <span className="sr-only">Quantity </span>
        {item.quantity}
      </span>

      <button
        type="button"
        aria-label={`Increase quantity of ${item.name}`}
        className="text-content-on-action text-3xl leading-none  flex items-center justify-center cursor-pointer"
        onClick={() => {
          handleAddItem(item)
          handleOpenDrawer()
        }}
      >
        +
      </button>
    </div>
  )
}

export default QuantityControl
