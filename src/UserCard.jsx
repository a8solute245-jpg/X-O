export const UserCard = ({ name }) => { // Убрали setName, убрали useState
  return (
    <div>
      <h3>Имя: {name}</h3> 
      <p>Город: Москва (для примера)</p>
    </div>
  );
};