function Stats({ items }) {
  if (!items.length)
    return (
      <div className="stats">
        <em>Start adding some items to your packing list 🚀</em>
      </div>
    );

  const numItems = items.length;
  const numPackedItems = items.filter((item) => item.packed).length;

  const percentage = Math.round((numPackedItems / numItems) * 100);

  return (
    <div className="stats">
      {percentage === 100 ? (
        <em>You got everything! Ready to go ✈️</em>
      ) : (
        <em>
          💼 You have {numItems} items on your list, and you already packed{" "}
          {numPackedItems} ({percentage} %)
        </em>
      )}
    </div>
  );
}

export default Stats;
