async function calculateTotalPrice(items) {
  const menuItemIds = items.map(item => item.menuItem);
  const menuItems = await MenuItem.find({ _id: { $in: menuItemIds } });

  const priceMap = {};
  menuItems.forEach(item => {
    priceMap[item._id.toString()] = item.price;
  });

  let total = 0;
  for (const item of items) {
    const price = priceMap[item.menuItem];
    if (!price) throw new Error(`Menu item not found: ${item.menuItem}`);
    total += price * item.quantity;
  }

  return total;
}