import React, { useState } from "react";

const App = () => {
  const [values, setValues] = useState("");
  const handleChange = (e) => {
    setValues({ ...values, [e.target.name]: [e.target.value] });
  };
  const submitBtn = (e) => {
    e.preventDefault();
    console.log(values);
  };
  const resetBtn = () => {
    setValues({
      firstname: "",
      lastname: "",
      email: "",
      gender: "",
      contact: "",
      subject: "",
      resume: "",
    });
  };
  return (
    <>
      <div className="container">
        <h1>regisration form</h1>

        <form onSubmit={submitBtn}>
          <label htmlFor="firstname">fist name</label>
          <input
            type="text"
            placeholder="Enter first name..."
            onChange={handleChange}
            value={values.firstname}
            name="firstname"
          />
          <label htmlFor="lastname">last name</label>
          <input
            type="text"
            placeholder="Enter first name..."
            onChange={handleChange}
            value={values.lastname}
            name="lastname"
          />
          <label htmlFor="email">email</label>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            onChange={handleChange}
          />
          <label htmlFor="gender">gender</label>
          <input type="radio" name="male" onChange={handleChange} />
          Male
          <input type="radio" name="female" onChange={handleChange} />
          Female
          <input type="radio" name="other" onChange={handleChange} />
          Other
          <label htmlFor="contact">contact</label>
          <input type="number" name="contact" placeholder="Enter contact" />
          <label htmlFor="subject">subject</label>
          <select name="subject" onChange={handleChange} value={values.subject}>
            <option value="calculus">calculus</option>
            <option value="java">java</option>
            <option value="python">python</option>
            <option value="networking">networking</option>
            <option value="linear algebra">linear algebra</option>
          </select>
          <label htmlFor="resume">resume</label>
          <input
            type="file"
            name="resume"
            onChange={handleChange}
            value={values.resume}
          />
          <label htmlFor="about">about</label>
          <textarea
            name="about"
            color="30"
            rows={10}
            onChange={handleChange}
            value={values.about}
            placeholder="Enter description"
          ></textarea>
          <button type="submit">submit</button>
          <button onClick={resetBtn}>reset</button>
        </form>
      </div>
    </>
  );
};

export default App;
