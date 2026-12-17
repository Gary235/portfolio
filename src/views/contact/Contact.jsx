import { useState, useRef } from "react"

import handDrawnArrow from "../../assets/hand_drawn_arrow.svg"

import {
  ContactContainer,
  Form,
  InputWrapper,
  Submit,
  SubmitWrapper,
  TextArea,
  TextInput,
  ArrowContainer
} from "./styles"

// Messages are forwarded by FormSubmit (https://formsubmit.co), no API key needed.
// The first message triggers a one-time confirmation email to this address: click it to activate.
// To keep the address out of the page source, replace it with the random alias FormSubmit emails you after activation.
const CONTACT_TARGET = 'gary.berkman@gmail.com'
const ENDPOINT = `https://formsubmit.co/${CONTACT_TARGET}`

const Contact = () => {
  const form = useRef();

  const [inputsDisabled, setInputsDisabled] = useState(false)
  const [sending, setSending] = useState(false)
  const [failed, setFailed] = useState(false)

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  const inputsSetters = { 'name': setName, 'email': setEmail, 'message': setMessage }

  const handleInputChange = event => {
    const {target: { name, value }} = event;
    const setter = inputsSetters[name];

    setter(value)
  }

  const disableInputs = () => setInputsDisabled(true);
  const enableInputs = () => setInputsDisabled(false);

  const startSend = () => {
    setSending(true);
    setFailed(false);

    const submitEl = document.getElementById('contact-submit');
    submitEl.classList.remove('submitted');
    submitEl.classList.add('submitting');
  }

  const finishSend = () => {
    setSending(false);

    const submitEl = document.getElementById('contact-submit');
    submitEl.classList.remove('submitting');
    submitEl.classList.add('submitted');
  }

  const clearInputs = () => Object.values(inputsSetters).forEach(setter => setter(''));

  const failSend = () => {
    setSending(false);
    setFailed(true);

    const submitEl = document.getElementById('contact-submit');
    submitEl.classList.remove('submitting', 'submitted');
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    disableInputs();
    startSend();

    const data = new FormData(form.current);

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);

    fetch(ENDPOINT, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: data,
      signal: controller.signal
    })
      .then(res => res.json().then(body => ({ ok: res.ok, body })))
      .then(({ ok, body }) => {
        if (!ok || String(body.success) !== 'true') throw new Error(body.message || 'send failed');
        finishSend();
        clearInputs();
      })
      .catch((error) => {
        console.error(error)
        failSend();
      })
      .finally(() => {
        clearTimeout(timeout);
        enableInputs();
      });
  }

  return (
    <ContactContainer id="contact">
      {/* <ArrowContainer><img src={handDrawnArrow}/></ArrowContainer> */}
      <Form ref={form} onSubmit={handleSubmit}>
        <input type="hidden" name="_subject" value="New message from my portfolio" />
        <input type="hidden" name="_captcha" value="false" />
        <input type="text" name="_honey" style={{ display: 'none' }} tabIndex="-1" autoComplete="off" />

        <InputWrapper label="'name'" showInsideInput={!name}>
          <TextInput
            disabled={inputsDisabled}
            value={name}
            type="text"
            name="name"
            label="name"
            onChange={handleInputChange}
            required
          />
        </InputWrapper>

        <InputWrapper label="'email'" showInsideInput={!email}>
          <TextInput
            disabled={inputsDisabled}
            value={email}
            type="email"
            name="email"
            onChange={handleInputChange}
            required
          />
        </InputWrapper>

        <InputWrapper label="'message'" showInsideInput={!message}>
          <TextArea
            disabled={inputsDisabled}
            value={message}
            name="message"
            onChange={handleInputChange}
            required
          />
        </InputWrapper>

        <SubmitWrapper>
          <Submit
            sending={sending}
            type="submit"
            value={sending ? "sending" : failed ? "failed, retry" : "send"}
            id="contact-submit"
          />
        </SubmitWrapper>
      </Form>
    </ContactContainer>
  )
}

export default Contact
