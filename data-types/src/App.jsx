import React from 'react';

function App() {
  var person = {
    name: "Amulya",       
    age: 20,                
    isStudent: true,        
    hobbies: ["Listening Music", "pratice Coding"],
    place: "Hyderabad"      
  };

  var nothing = null;                 
  var notDefined;                     
  var bigNumber = 12345678901234567890n;
  var sayHello = () => "Hello Everyone!"; 
  var symbolValue = Symbol("id");    

  return (
    <div>
      <h1>JavaScript Datatypes Example</h1>

      <h3>1. Name: {person.name}</h3>
      <h3>2. Age: {person.age}</h3>
      <h3>3. Place: {person.place}</h3>
      <h3>4. Is Student: {person.isStudent.toString()}</h3>
      <h3>5. Hobbies: {person.hobbies.join(", ")}</h3>
      <h3>6. Null: {String(nothing)}</h3>
      <h3>7. Undefined: {String(notDefined)}</h3>
      <h3>8. BigInt: {bigNumber.toString()}</h3>
      <h3>9. Symbol: {symbolValue.toString()}</h3>
      <h3>10. Function: {sayHello()}</h3>
    </div>
  );
}

export default App;
