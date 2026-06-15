import React, { useState } from 'react';
import axios from 'axios';
import './TicketForm.css';

function TicketForm() {
    const [form, setForm] = useState({
        title: '',
        description: '',
        priority: '',
        createdBy: '',
    });

    const handleChange = (e) => {
        setForm({...form,[e.target.name]: e.target.value});

    }
    const handleSubmit=async(e)=>{
        e.preventDefault();
        try{
            await axios.post('http://localhost:5000/api/tickets',form);
            alert("ticket created");
            setForm({title:'',description:'',priority:'',createdBy:''});
            window.dispatchEvent(new Event('ticketCreated')) ;

        }catch(error){
            alert("error in creating ticket.please try again");
            console.error(error);
        }
    };
    return(
        <div className='ticket-form'>
            <h2>Ticket Form</h2>
            <form onSubmit={handleSubmit}>
                <div className='form-group'>
                    <label htmlFor='title'>Title:</label>
                    <input type='text' id='title' name='title' value={form.title} onChange={handleChange}required/>
                     <label htmlFor='description'>Description:</label>
                     <input type='text' id='description' name='description' value={form.description} onChange={handleChange}required/>
                     <label htmlFor='priority'>priority</label>
                     
                     <select name='priority' value={form.priority} onChange={handleChange}required>
                        <option value="">select</option>
                        <option value="Low">Low</option>
                        <option value="Medium">Medium</option>
                        <option value="High">High</option>
                        
                        
    
                     </select>
                     <label htmlFor='createdBy'>createdBy(Your name:)</label>
                     <input type='text' name='createdBy' id='createdBy' value={form.createdBy} onChange={handleChange}required/>
                     <button type='submit' className='submit-btn'>Create ticket</button>
                </div>
            </form>
        </div>
    );

}
export default TicketForm;