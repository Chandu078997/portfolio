/*import React, { useState } from "react";
import emailjs from "emailjs-com";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [status, setStatus] = useState("");

  // Handle input change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();

    setStatus("Sending...");

    // Your EmailJS details
    const serviceID = "service_vboltqn"; // From EmailJS
    const templateID = "template_xxxxxx"; // Replace with your EmailJS template ID
    const userID = "9uE7KNWobb9WZCDte"; // From EmailJS account settings

    emailjs
      .send(serviceID, templateID, formData, userID)
      .then(() => {
        setStatus("✅ Message sent successfully!");
        setFormData({ name: "", email: "", message: "" });
      })
      .catch((error) => {
        console.error("EmailJS error:", error);
        setStatus("❌ Failed to send message.");
      });
  };

  return (
    <div className="contact-container" style={styles.container}>
      <h2>Send a Message</h2>
      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={formData.name}
          onChange={handleChange}
          required
          style={styles.input}
        />
        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={formData.email}
          onChange={handleChange}
          required
          style={styles.input}
        />
        <textarea
          name="message"
          placeholder="Your Message..."
          value={formData.message}
          onChange={handleChange}
          required
          style={styles.textarea}
        />
        <button type="submit" style={styles.button}>
          Send Message
        </button>
      </form>
      {status && <p style={styles.status}>{status}</p>}
    </div>
  );
};

// Inline styles for quick demo
const styles = {
  container: {
    background: "#f5f5f5",
    padding: "30px",
    borderRadius: "12px",
    width: "400px",
    margin: "auto",
    boxShadow: "0px 4px 10px rgba(0,0,0,0.1)"
  },
  form: {
    display: "flex",
    flexDirection: "column"
  },
  input: {
    padding: "10px",
    margin: "8px 0",
    borderRadius: "8px",
    border: "1px solid #ccc"
  },
  textarea: {
    padding: "10px",
    margin: "8px 0",
    borderRadius: "8px",
    border: "1px solid #ccc",
    minHeight: "100px"
  },
  button: {
    background: "#007bff",
    color: "white",
    padding: "10px",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer"
  },
  status: {
    marginTop: "10px",
    fontWeight: "bold"
  }
};

export default Contact;
*/



import React, { useState } from "react";
import emailjs from "emailjs-com";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [status, setStatus] = useState("");

  // Handle input change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();

    setStatus("Sending...");

    // Your EmailJS details
    const serviceID = "service_vboltqn"; // From EmailJS
    const templateID = "template_xxxxxx"; // Replace with your EmailJS template ID
    const userID = "9uE7KNWobb9WZCDte"; // From EmailJS account settings

    emailjs
      .send(serviceID, templateID, formData, userID)
      .then(() => {
        setStatus("✅ Message sent successfully!");
        setFormData({ name: "", email: "", message: "" });
      })
      .catch((error) => {
        console.error("EmailJS error:", error);
        setStatus("❌ Failed to send message.");
      });
  };

  return (
    // ✅ Added id="contact" so react-scroll can find it
    <div id="contact" className="contact-container" style={styles.container}>
      <h2>Send a Message</h2>
      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={formData.name}
          onChange={handleChange}
          required
          style={styles.input}
        />
        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={formData.email}
          onChange={handleChange}
          required
          style={styles.input}
        />
        <textarea
          name="message"
          placeholder="Your Message..."
          value={formData.message}
          onChange={handleChange}
          required
          style={styles.textarea}
        />
        <button type="submit" style={styles.button}>
          Send Message
        </button>
      </form>
      {status && <p style={styles.status}>{status}</p>}
    </div>
  );
};

// Inline styles for quick demo
const styles = {
  container: {
    background: "#f5f5f5",
    padding: "30px",
    borderRadius: "12px",
    width: "400px",
    margin: "auto",
    boxShadow: "0px 4px 10px rgba(0,0,0,0.1)"
  },
  form: {
    display: "flex",
    flexDirection: "column"
  },
  input: {
    padding: "10px",
    margin: "8px 0",
    borderRadius: "8px",
    border: "1px solid #ccc"
  },
  textarea: {
    padding: "10px",
    margin: "8px 0",
    borderRadius: "8px",
    border: "1px solid #ccc",
    minHeight: "100px"
  },
  button: {
    background: "#007bff",
    color: "white",
    padding: "10px",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer"
  },
  status: {
    marginTop: "10px",
    fontWeight: "bold"
  }
};

export default Contact;
