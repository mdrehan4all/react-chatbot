import { useState } from "react";

export default function Home() {

    const [inputValue, setInputValue] = useState("");
    const [chat, setChat] = useState([]);

    // const chat = [
    //     {id: 1, message: "Hello! How can I assist you today?"},
    //     {id: 2, message: "Hello! Test 2"},
    //     {id: 3, message: "Hello! Test 3"},
    // ]
    
    function handleInputChange(event) {
        setInputValue(event.target.value);
        // setName(event.target.value);
    }

    function handleSend() {
        setChat([...chat, {id: chat.length + 1, message: inputValue}]);
        console.log(chat);
    }

    return (
        <div>
            <h1>{inputValue}</h1>
            <input 
                type="text" 
                placeholder="Enter your name" 
                value={inputValue}
                onChange={handleInputChange}
            />
            <button onClick={handleSend}>Send</button>
            <br/>

            <ul>
                {chat.map((item) => (
                    <li key={item.id}>{item.message}</li>
                ))}
            </ul>
        </div>
    );
}