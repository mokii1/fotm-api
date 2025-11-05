import React, { useState } from "react";

function UserSearch() {
  const [userId, setUserId] = useState(""); 
  const [user, setUser] = useState(null);  
  const [error, setError] = useState("");   

  const handleChange = (e) => {
    setUserId(e.target.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); 
    setError("");
    setUser(null);

    if (!userId) {
      setError("Будь ласка, введіть ID користувача!");
      return;
    }

    try {
      const response = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`);
      if (!response.ok) {
        throw new Error("Користувача не знайдено!");
      }

      const data = await response.json();
      setUser(data);
    } catch (err) {
      setError("Користувача не знайдено або сталася помилка!");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "30px" }}>
      <h2>Пошук користувача за ID</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="number"
          placeholder="Введіть ID (1-10)"
          value={userId}
          onChange={handleChange}
          style={{ padding: "5px", marginRight: "10px" }}
        />
        <button type="submit">Пошук</button>
      </form>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {user && (
        <div style={{ marginTop: "20px" }}>
          <h3>Інформація про користувача</h3>
          <p><strong>Ім’я:</strong> {user.name}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p>
            <strong>Адреса:</strong> {user.address.street}, {user.address.city}
          </p>
        </div>
      )}
    </div>
  );
}

export default UserSearch;