export default function MyPet(props) {
  const { name, years } = props;

  return (
    <>
      <h1>
        My is {years} years old and his name {name}
      </h1>
    </>
  );
}
