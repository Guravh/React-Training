import React, { useId, useState } from 'react'

const Input = () => {
    const [mail,setMail]= useState("");
    const [submitMail, setSubmitMail] = useState("");
    const mailID = useId();
    const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitMail(mail);
  };
  return (
    <div>
      <form>
        <label htmlFor={mailID}>Email</label>
        <br />
        <input type="text" id={mailID} placeholder='Enter Your Email' onChange={(e)=>setMail(e.target.value)}/>
        <button onClick={handleSubmit}>submit</button>
      </form>
      <p>Submitted Email : {submitMail}</p>
    </div>
  )
}

export default Input
