import { useEffect, useState } from "react";

export default function Home() {

    const [inputValue, setInputValue] = useState("");
    const [chat, setChat] = useState([]);
    const [resposne, setReponse] = useState({});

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
        //setChat([...chat, {id: chat.length + 1, message: inputValue}]);
        //console.log(chat);
        postChatData();
        setInputValue('');
    }

    const fetchChatData = async ()=>{
        try{
            const response = await fetch('http://localhost:3000/messages', {
                method: 'GET'
            });

            const data = await response.json();
            setChat(data);
            console.log(data)

        }catch(error){
            console.error(error);
        }
    }

    const postChatData = async ()=>{
        
        try{
            const body = JSON.stringify({
                    id: 1,
                    message: inputValue
                });
            const response = await fetch('http://localhost:3000/messages', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: body
            });

            const data = await response.json();
            setReponse(data);
            //console.log(data)

        }catch(error){
            console.error(error);
        }
    }

    useEffect(()=>{
        fetchChatData();
    }, [resposne])

    return (
        <div className="container">
            <div className="row">
                <div className="col-md-12">
                    <h1>Chatbot</h1>
                    <input 
                        className="form-control"
                        type="text" 
                        placeholder="Enter your name" 
                        value={inputValue}
                        onChange={handleInputChange}
                    />
                    <button className="btn btn-primary w-100" onClick={handleSend}>Send</button>
                    <br/>

                    <div>
                        {chat.map((item) => (
                            <div style={{backgroundColor: '#aaaa00', marginTop: '5px', borderRadius: '10px', padding: '10px'  }} key={item.id}>{item.message}</div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}