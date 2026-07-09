import { useState } from "react";

function Form({ hideModal }) {
  const [nameState, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const submitHandler = async (event) => {
    event.preventDefault();
    setEmail("");
    setMessage("");
    setName("");

    let url = event.target.action;
    let method = event.target.method;

    let formData = new FormData(event.target);

    let name = formData.get("name");
    let email = formData.get("email");
    let message = formData.get("message");

    let response = await fetch(url, {
      method: method,
      body: JSON.stringify({ name: name, email: email, message: message }),
    });

    const text = await response.text();

    console.log(JSON.stringify(text));
    hideModal();
  };

  return (
    <>
      <div>
        <button
          onClick={() => {
            hideModal();
          }}
        >
          X
        </button>
      </div>

      <form
        action="https://questions.greatfrontend.com/api/questions/contact-form"
        method="POST"
        onSubmit={(event) => {
          submitHandler(event);
        }}
      >
        <div>
          <label for="name">Name</label>
          <input
            type="text"
            name="name"
            id="name"
            value={nameState}
            onChange={(event) => {
              setName(event.target.value);
            }}
          />
        </div>

        <div>
          <label for="email">Email</label>
          <input
            type="text"
            name="email"
            id="email"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
            }}
          />
        </div>

        <div>
          <label for="message">Message</label>
          <textarea
            name="message"
            id="message"
            value={message}
            onChange={(event) => {
              setMessage(event.target.value);
            }}
          />
        </div>

        <div>
          <button type="submit">Send</button>
        </div>
      </form>
    </>
  );
}

export default Form;
