import "./Schedule.css";

const Schedule = () => {
  return (
    <div className="shedule">
      <div className="contact_us_container">
        <div className="contact_us_sub_container">
          <div className="contact_us_sub_container_main">
            <div className="contact_us_container_sub_2">
              <h6>Let's take your goal into action!</h6>

              <form id="gform" method="post">
                <div className="form_input_container">
                  <div className="input_container">
                    <input
                      type="hidden"
                      name="formDataNameOrder"
                      value='["fullName", "email", "phone", "companyName", "websiteURL", "service"]'
                    />
                    <input
                      name="fullName"
                      placeholder="Full Name"
                      type="text"
                    />
                  </div>

                  <div className="input_container">
                    <input name="email" placeholder="Email Id" type="email" />
                  </div>

                  <div className="input_container">
                    <input
                      name="phone"
                      placeholder="Mobile Number"
                      type="tel"
                    />
                  </div>
                  <div className="input_container">
                    <input
                      name="companyName"
                      placeholder="Company Name"
                      type="text"
                    />
                  </div>
                </div>

                <button type="submit">Send</button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Schedule;
