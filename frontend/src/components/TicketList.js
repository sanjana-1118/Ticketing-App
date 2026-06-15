import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './TicketList.css';

function TicketList() {
    const [tickets, setTickets] = useState([]);

    const fetchItems = async () => {
        try {
            const response = await axios.get('http://127.0.0.1:5000/api/tickets');
            setTickets(response.data);
        } catch (error) {
            console.error('Fetch error:', error);
            alert('Error fetching items');
        }
    };

    const updateTicketStatus = async (id, newStatus) => {
        try {
            await axios.patch(
                `http://127.0.0.1:5000/api/tickets/${id}`,
                { status: newStatus }
            );

            setTickets((prevTickets) =>
                prevTickets.map((ticket) =>
                    ticket._id === id
                        ? { ...ticket, status: newStatus }
                        : ticket
                )
            );

        } catch (err) {
            console.error('Update error:', err);
            alert('Error updating ticket status');
        }
    };

    const deleteTicket =async(id) => {
        try{
            await axios.delete(`http://localhost:5000/api/tickets/${id}`);
            setTickets(prevTickets=>prevTickets.filter(ticket => ticket._id !== id));
        }catch(error){
            alert("Error in deleting ticket.");
        }
    }

    useEffect(() => {
        fetchItems();
    }, []);

    return (
        <div className="ticket-list">
            {tickets.map((item) => (
                <div key={item._id} className="ticket-card">
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                    <p>Status: {item.status || 'No Status Set'}</p>

                    <div className="ticket-buttons">
                        <button onClick={() => updateTicketStatus(item._id, 'In Progress')}>
                            In Progress
                        </button>

                        <button onClick={() => updateTicketStatus(item._id, 'Resolved')}>
                            Resolved
                        </button>

                        <button onClick={() => deleteTicket(item._id)}
                         style={{ backgroundColor: 'red', color: 'white' }}
                        >
                         DELETE
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );
}

export default TicketList;