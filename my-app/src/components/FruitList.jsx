const fruits = [
  { id: "1", name: "Mango" },
  { id: "2", name: "Coconut" },
];

export default function FruitList() {
  return (
    <ul>
      {fruits.map((fruit) => (
        <li key={fruit.id}>{fruit.name}</li>
      ))}
    </ul>
  );
}
