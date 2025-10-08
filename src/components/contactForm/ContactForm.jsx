import React, { useState } from "react";
import style from "./ContactForm.module.css";
import Button from "../button/Button";
import { TbMessageUp } from "react-icons/tb";
import { MdCall, MdMarkEmailUnread } from "react-icons/md";
import { IoCheckmarkDoneCircle } from "react-icons/io5";

function ContactForm() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const onSubmit = (event) => {
    event.preventDefault();

    const data = {
      name: event.target.name.value,
      email: event.target.email.value,
      message: event.target.message.value
    };

    setFormData(data);
    console.log("Form Data:", data);
  };

  return (
    <section className={style.container}>
      <div className={style.button_container}>
        <div className={style.top_butotn}>
         <div className="row">
            <div className="col-12 col-md-4 mb-3 mb-md-0">
              <Button text="VIA SUPPORT CHAT" icon={<TbMessageUp fontSize={24} />} />
            </div>

            

            <div className="col-12 col-md-4 mb-3 mb-md-0">
              <Button
                isOutline={true}
                text="VIA EMAIL FORM"
                icon={<MdMarkEmailUnread fontSize={24} />}
              />
            </div>

            <div className="col-12 col-md-4 mb-3 mb-md-0">
              <Button text="VIA CALLING" icon={<MdCall fontSize={24} />} />
            </div>
          </div>
         
          
          
        </div>
      </div>

      <div className={style.contact_form}>
        <form onSubmit={onSubmit} className={style.form}>
          <div className={style.form_group}>
            <label htmlFor="name">Name</label>
            <input type="text" id="name" name="name" placeholder="Your Name" required />
          </div>

          <div className={style.form_group}>
            <label htmlFor="email">Email</label>
            <input type="text" id="email" name="email" placeholder="Your Email" required />
          </div>

          <div className={style.form_group}>
            <label htmlFor="text_area">Message</label>
            <textarea
              rows="5"
              id="text_area"
              name="message"
              placeholder="Your Message"
              required
            ></textarea>
          </div>

          <Button
            text="Send Message"
            icon={<IoCheckmarkDoneCircle fontSize={24} />}
            type="submit"
          />
        </form>

        

        <div className={style.contact_image}>
          <img src={`${import.meta.env.BASE_URL}images/contact.svg`} alt="contact image" />
        </div>
        
      </div>
        <div className={style.result}>
          <p><strong>Name:</strong> {formData.name}</p>
          <p><strong>Email:</strong> {formData.email}</p>
          <p><strong>Message:</strong> {formData.message}</p>
        </div>
    </section>
  );
}

export default ContactForm;
