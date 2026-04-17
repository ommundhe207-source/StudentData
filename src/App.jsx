 
import React, { useState } from 'react'
import './App.css'

function App() {
    const [name, setName] = useState("")
    const [add, setAdd] = useState([])
    
    function Student() {
        const newSt = {
            name: name
        }
        setAdd([...add, newSt])
        setName("")
    }
    function Delete(Dele) {
        const DeleteUser = add.filter((items, index) => index !==Dele);
        setAdd(DeleteUser)
    }
    return (
        <div>
            <h1>Student Manager</h1>
            <hr />
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
            <button onClick={Student}>Add</button>
            <table border="1">
                <thead>
                    <tr>
                        <th>Student Name</th>
                    </tr>
                </thead>
                <tbody>
                    {
                        add.map((user, i) => (
                            <tr key={i}>
                                <th>{user.name} <button onClick={() => Delete(i)}>Delete</button></th>
                            </tr>
                        ))
                    }
                </tbody>
            </table>
        </div>
    )
}
export default App
 
 