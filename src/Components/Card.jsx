const Card = ({ name, age, course, grade }) => {
  return (
    <div
      style={{
        border: "1px solid gray",
        borderRadius: "10px",
        padding: "15px",
        margin: "10px",
        width: "250px",
        background: "#f8f9fa",
      }}
    >
      <h2 style={{ color: "#222" }}>{name}</h2>

      <p>
        <strong>Age:</strong> {age}
      </p>

      <p>
        <strong>Course:</strong> {course}
      </p>

      <p>
        <strong>Grade:</strong> {grade}
      </p>
    </div>
  );
};

export default Card;