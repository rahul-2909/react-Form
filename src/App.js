// import './App.css';
// import { useState } from 'react';

// function App() {
//   const [formData, setFormData] = useState({
//     firstName: "",
//     lastName: "",
//     email: "",
//     country: "",
//     streetAddress: "",
//     city: "",
//     state: "",
//     postalCode: "",
//     comments: false,
//     candidate: false,
//     offers: false,
//     pushNotification: ""
//   })

//   function changeHandler(event){
//     const {name, value, checked, type} = event.target;
//     setFormData((prev) => {
//       return{...prev,
//         [name]:type === "checkbox" ? checked:value
//       };
//     })
//   }

//   return (
//     <div className="App">
//       <form>
//         <label htmlFor="firstName">First Name</label>
//         <br />
//         <input type="text"
//           placeholder="First Name"
//           name="firstName"
//           className='outline'
//           value={formData.firstName}
//           onChange={changeHandler}
//           id="firstName" />

//         <br />
//         <label htmlFor='lastName'>Last Name</label>
//         <br />
//         <input type="text"
//           placeholder="Last Name"
//           name="lastName"
//           value={formData.lastName}
//           className='outline'
//           onChange={changeHandler}
//           id="firstName" />
//         <br />
//         <label htmlFor='email'>Email</label>
//         <br />
//         <input
//           type="email"
//           name="email"
//           placeholder="Email"
//           value={formData.email}
//           onChange={changeHandler}
//           className="outline"
//           id="email"
//         />
//         <br />
//         <label htmlFor="country">Country</label>
//         <br />
//         <select
//           name="country"
//           id="country"
//           country = {"true"}
//           value={formData.country}
//           onChange={changeHandler}
//         >
//           <option value="india">India</option>
//           <option value="usa">USA</option>
//           <option value="uk">UK</option>
//           <option value="uae">UAE</option>
//         </select>

//         <br />
//         <label htmlFor="streetAddress">Street Address</label>
//         <br />
//         <input
//           type="text"
//           name="streetAddress"
//           placeholder="streetAddress"
//           value={formData.streetAddress}
//           onChange={changeHandler}
//           className="outline"
//           id="streetAddress"
//         />

//         <br />
//         <label htmlFor="city">City</label>
//         <br />
//         <input
//           type="text"
//           name="city"
//           placeholder="city"
//           value={formData.city}
//           onChange={changeHandler}
//           className="outline"
//           id="city"
//         />
//         <br />
//         <label htmlFor="state">State</label>
//         <br />
//         <input
//           type="text"
//           name="state"
//           placeholder="state"
//           value={formData.state}
//           onChange={changeHandler}
//           className="outline"
//           id="state"
//         />
//         <br />
//         <label htmlFor="postalCode">postalCode</label>
//         <br />
//         <input
//           type="number"
//           name="postalCode"
//           placeholder="postalCode"
//           value={formData.postalCode}
//           onChange={changeHandler}
//           className="outline"
//           id="postalCode"
//         />

//         <br />
//         <fieldset>
//           <legend>By Email</legend>
//           <div className="flex">
//             <input
//               type="checkbox"
//               id="comments"
//               name="comments"
//               value={formData.comments}
//               onChange={changeHandler}
//             />
//             <div>
//               <label htmlFor="comments">Comments</label>
//               <p>Get notified when someones posts a comment on a posting</p>
//             </div>
//           </div>

//           <div className="flex">
//             <input
//               type="checkbox"
//               id="offers"
//               name="offers"
//               value={formData.offers}
//               onChange={changeHandler}
//             />
//             <div>
//               <label htmlFor="offers">offers</label>
//               <p>Get notified when someones posts a comment on a posting</p>
//             </div>
//           </div>
//         </fieldset>

//         <fieldset>
//           <legend>Push Notification</legend>
//           <p>These are d............phone</p>

//           <input type="radio" id="pushEverything" name="pushNotification" value="Everything" onChange={changeHandler} />
//           <label htmlFor="pushEverything">Everything</label>

//           <input type="radio" id="pushEmail" name="pushNotification" value="Same as email" onChange={changeHandler} />
//           <label htmlFor="pushEmail">Same as Email</label>

//           <input type="radio" id="pushNothing" name="pushNotification" value="No Push Notification" onChange={changeHandler} />
//           <label htmlFor="pushNothing">No Push Notification</label>
//         </fieldset>

//       </form>
//     </div>
//   );
// }

// export default App;


// import { useState } from "react";
// import "./App.css";

// function App() {
//   const [formData, setFormData] = useState({
//     firstName: "",
//     lastName: "",
//     email: "",
//     country: "India",
//     streetAddress: "",
//     city: "",
//     state: "",
//     postalCode: "",
//     comments: false,
//     candidate: false,
//     offers: false,
//     pushNotification:""
//   });

//   function changeHandler(event) {
//     const { name, value, checked, type } = event.target;
//     setFormData((prev) => {
//       return { ...prev, [name]: type === "checkbox" ? checked : value };
//     });
//   }

//   function handlebutton(e){
//     e.preventDefault()
    
//     console.log("oue data");
//     console.log(formData);
//   }

//   return (
//     <div className="flex flex-col items-center mt-2">
//       <form onSubmit={handlebutton}>
//         <label htmlFor="firstName">First Name</label>
//         <br />
//         <input
//           type="text"
//           name="firstName"
//           placeholder="First Name"
//           value={formData.firstName}
//           onChange={changeHandler}
//           className="outline"
//           id="firstName"
//         />
//         <br />
//         <label htmlFor="lastName">Last Name</label>
//         <br />
//         <input
//           type="text"
//           name="lastName"
//           placeholder="Last Name"
//           value={formData.lastName}
//           onChange={changeHandler}
//           className="outline"
//           id="lastName"
//         />
//         <br />
//         <label htmlFor="email">Email</label>
//         <br />
//         <input
//           type="email"
//           name="email"
//           placeholder="Email"
//           value={formData.email}
//           onChange={changeHandler}
//           className="outline"
//           id="email"
//         />
//         <br />
//         <label htmlFor="country">Country</label>
//         <br />

//         <select
//           name="country"
//           id="country"
//           country = {"true"}
//           value={formData.country}
//           onChange={changeHandler}
//         >
//           <option value="india">India</option>
//           <option value="usa">USA</option>
//           <option value="uk">UK</option>
//           <option value="uae">UAE</option>
//         </select>

//         <br />
//         <label htmlFor="streetAddress">Street Address</label>
//         <br />
//         <input
//           type="text"
//           name="streetAddress"
//           placeholder="streetAddress"
//           value={formData.streetAddress}
//           onChange={changeHandler}
//           className="outline"
//           id="streetAddress"
//         />

//         <br />
//         <label htmlFor="city">City</label>
//         <br />
//         <input
//           type="text"
//           name="city"
//           placeholder="city"
//           value={formData.city}
//           onChange={changeHandler}
//           className="outline"
//           id="city"
//         />

//         <br />
//         <label htmlFor="state">State</label>
//         <br />
//         <input
//           type="text"
//           name="state"
//           placeholder="state"
//           value={formData.state}
//           onChange={changeHandler}
//           className="outline"
//           id="state"
//         />

//         <br />
//         <label htmlFor="postalCode">postalCode</label>
//         <br />
//         <input
//           type="number"
//           name="postalCode"
//           placeholder="postalCode"
//           value={formData.postalCode}
//           onChange={changeHandler}
//           className="outline"
//           id="postalCode"
//         />

//         <br />
//         <fieldset>
//           <legend>By Email</legend>
//           <div className="flex">
//             <input
//               type="checkbox"
//               id="comments"
//               name="comments"
//               value={formData.comments}
//               onChange={changeHandler}
//             />
//             <div>
//               <label htmlFor="comments">Comments</label>
//               <p>Get notified when someones posts a comment on a posting</p>
//             </div>
//           </div>

//           <div className="flex">
//             <input
//               type="checkbox"
//               id="candidate"
//               name="candidate"
//               value={formData.candidate}
//               onChange={changeHandler}
//             />
//             <div>
//               <label htmlFor="candidate">candidate</label>
//               <p>Get notified when someones posts a comment on a posting</p>
//             </div>
//           </div>

//           <div className="flex">
//             <input
//               type="checkbox"
//               id="offers"
//               name="offers"
//               value={formData.offers}
//               onChange={changeHandler}
//             />
//             <div>
//               <label htmlFor="offers">offers</label>
//               <p>Get notified when someones posts a comment on a posting</p>
//             </div>
//           </div>
//         </fieldset>


//         <fieldset>
//           <legend>Push Notification</legend>
//           <p>These are d............phone</p>

//           <input type="radio" id="pushEverything" name="pushNotification" value="Everything" onChange={changeHandler} />
//           <label htmlFor="pushEverything">Everything</label>

//           <input type="radio" id="pushEmail" name="pushNotification" value="Same as email" onChange={changeHandler} />
//           <label htmlFor="pushEmail">Same as Email</label>

//           <input type="radio" id="pushNothing" name="pushNotification" value="No Push Notification" onChange={changeHandler} />
//           <label htmlFor="pushNothing">No Push Notification</label>
//         </fieldset>

//         <button type="submit">submit</button>
//       </form>
//     </div>
//   );
// }

// export default App;



import { useState } from "react";
import "./App.css";

function App() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    country: "India",
    streetAddress: "",
    city: "",
    state: "",
    postalCode: "",
    comments: false,
    candidate: false,
    offers: false,
    pushNotification: ""
  });

  function changeHandler(event) {
    const { name, value, checked, type } = event.target;
    setFormData((prev) => {
      return { ...prev, [name]: type === "checkbox" ? checked : value };
    });
  }

  function handlebutton(e) {
    e.preventDefault();
    console.log("our data");
    console.log(formData);
  }

  return (
    <div className="App">
      <form onSubmit={handlebutton} className="form">
        <label htmlFor="firstName">First Name</label>
        <input
          type="text"
          name="firstName"
          placeholder="First Name"
          value={formData.firstName}
          onChange={changeHandler}
          className="input"
          id="firstName"
        />

        <label htmlFor="lastName">Last Name</label>
        <input
          type="text"
          name="lastName"
          placeholder="Last Name"
          value={formData.lastName}
          onChange={changeHandler}
          className="input"
          id="lastName"
        />

        <label htmlFor="email">Email</label>
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={changeHandler}
          className="input"
          id="email"
        />

        <label htmlFor="country">Country</label>
        <select
          name="country"
          id="country"
          value={formData.country}
          onChange={changeHandler}
          className="input"
        >
          <option value="india">India</option>
          <option value="usa">USA</option>
          <option value="uk">UK</option>
          <option value="uae">UAE</option>
        </select>

        <label htmlFor="streetAddress">Street Address</label>
        <input
          type="text"
          name="streetAddress"
          placeholder="Street Address"
          value={formData.streetAddress}
          onChange={changeHandler}
          className="input"
          id="streetAddress"
        />

        <label htmlFor="city">City</label>
        <input
          type="text"
          name="city"
          placeholder="City"
          value={formData.city}
          onChange={changeHandler}
          className="input"
          id="city"
        />

        <label htmlFor="state">State</label>
        <input
          type="text"
          name="state"
          placeholder="State"
          value={formData.state}
          onChange={changeHandler}
          className="input"
          id="state"
        />

        <label htmlFor="postalCode">Postal Code</label>
        <input
          type="number"
          name="postalCode"
          placeholder="Postal Code"
          value={formData.postalCode}
          onChange={changeHandler}
          className="input"
          id="postalCode"
        />

        <fieldset className="fieldset">
          <legend>By Email</legend>

          <div className="checkbox-group">
            <input
              type="checkbox"
              id="comments"
              name="comments"
              checked={formData.comments}
              onChange={changeHandler}
            />
            <div>
              <label htmlFor="comments">Comments</label>
              <p>Get notified when someone posts a comment on a posting</p>
            </div>
          </div>

          <div className="checkbox-group">
            <input
              type="checkbox"
              id="candidate"
              name="candidate"
              checked={formData.candidate}
              onChange={changeHandler}
            />
            <div>
              <label htmlFor="candidate">Candidate</label>
              <p>Get notified about job opportunities</p>
            </div>
          </div>

          <div className="checkbox-group">
            <input
              type="checkbox"
              id="offers"
              name="offers"
              checked={formData.offers}
              onChange={changeHandler}
            />
            <div>
              <label htmlFor="offers">Offers</label>
              <p>Get notified about promotional offers</p>
            </div>
          </div>
        </fieldset>

        <fieldset className="fieldset">
          <legend>Push Notification</legend>
          <p>These notifications will be sent to your phone</p>

          <input
            type="radio"
            id="pushEverything"
            name="pushNotification"
            value="Everything"
            onChange={changeHandler}
          />
          <label htmlFor="pushEverything">Everything</label>

          <input
            type="radio"
            id="pushEmail"
            name="pushNotification"
            value="Same as email"
            onChange={changeHandler}
          />
          <label htmlFor="pushEmail">Same as Email</label>

          <input
            type="radio"
            id="pushNothing"
            name="pushNotification"
            value="No Push Notification"
            onChange={changeHandler}
          />
          <label htmlFor="pushNothing">No Push Notification</label>
        </fieldset>

        <button type="submit" className="submit-btn">
          Submit
        </button>
      </form>
    </div>
  );
}

export default App;
