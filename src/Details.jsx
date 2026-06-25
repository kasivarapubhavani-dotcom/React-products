import { useState } from "react";

function App() {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    email: "",
    phone: "",
    city: "",
    course: "",
  });

  const [details, setDetails] = useState(null);

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    setDetails(formData);

    alert("Form Submitted Successfully");

    setFormData({
      name: "",
      age: "",
      email: "",
      phone: "",
      city: "",
      course: "",
    });
  }

  return (
    <>
      <h1>Student Form</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={formData.name}
          onChange={handleChange}
        />
        <br /><br />

        <input
          type="number"
          name="age"
          placeholder="Enter Age"
          value={formData.age}
          onChange={handleChange}
        />
        <br /><br />

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={formData.email}
          onChange={handleChange}
        />
        <br /><br />

        <input
          type="text"
          name="phone"
          placeholder="Enter Phone"
          value={formData.phone}
          onChange={handleChange}
        />
        <br /><br />

        <input
          type="text"
          name="city"
          placeholder="Enter City"
          value={formData.city}
          onChange={handleChange}
        />
        <br /><br />

        <input
          type="text"
          name="course"
          placeholder="Enter Course"
          value={formData.course}
          onChange={handleChange}
        />
        <br /><br />

        <button type="submit">Submit</button>
      </form>

      {details && (
        <div>
          <h2>Submitted Details</h2>
          <p>Name: {details.name}</p>
          <p>Age: {details.age}</p>
          <p>Email: {details.email}</p>
          <p>Phone: {details.phone}</p>
          <p>City: {details.city}</p>
          <p>Course: {details.course}</p>
        </div>
      )}
    </>
  );
}

export default App;