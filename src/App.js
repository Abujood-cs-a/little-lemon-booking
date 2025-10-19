import React, { useState } from "react";
import "./App.css";

function App() {
  const [formData, setFormData] = useState({
    name: "",
    date: "",
    time: "",
    guests: 1,
    occasion: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.date || !formData.time) {
      setError("يرجى تعبئة جميع الحقول المطلوبة");
      return;
    }

    setError("");
    setSubmitted(true);
  };

  return (
    <div className="container">
      <h1>Little Lemon Restaurant</h1>
      <h2>حجز طاولة</h2>

      {submitted ? (
        <div className="success">
          <h3>تم إرسال الحجز بنجاح 🎉</h3>
          <p>
            شكراً {formData.name}! تم حجز طاولتك بتاريخ {formData.date} الساعة{" "}
            {formData.time}.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <label>
            الاسم الكامل<span>*</span>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              aria-label="الاسم الكامل"
              required
            />
          </label>

          <label>
            التاريخ<span>*</span>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              aria-label="التاريخ"
              required
            />
          </label>

          <label>
            الوقت<span>*</span>
            <input
              type="time"
              name="time"
              value={formData.time}
              onChange={handleChange}
              aria-label="الوقت"
              required
            />
          </label>

          <label>
            عدد الأشخاص
            <input
              type="number"
              name="guests"
              min="1"
              max="10"
              value={formData.guests}
              onChange={handleChange}
              aria-label="عدد الأشخاص"
            />
          </label>

          <label>
            المناسبة
            <select
              name="occasion"
              value={formData.occasion}
              onChange={handleChange}
              aria-label="المناسبة"
            >
              <option value="">اختر المناسبة</option>
              <option value="عيد ميلاد">عيد ميلاد</option>
              <option value="عشاء عمل">عشاء عمل</option>
              <option value="عائلة">عائلة</option>
            </select>
          </label>

          {error && <p className="error">{error}</p>}

          <button type="submit">احجز الآن</button>
        </form>
      )}
    </div>
  );
}

export default App;
