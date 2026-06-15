const express = require('express');
const Ticket = require('../model/Ticket.js');
const router = express.Router();


router.post('/', async (req, res) => {
    try {
        const newTicket = new Ticket({
            title: req.body.title,
            description: req.body.description,
            priority: req.body.priority,
            createdBy: req.body.createdBy
        });

        const savedTicket = await newTicket.save();
        res.status(201).json(savedTicket);

    } catch (err) {
        res.status(400).json({ message: "failed to save data" });
    }
});


router.get('/', async (req, res) => {
    try {
        const tickets = await Ticket.find();
        res.status(200).json(tickets);
    } catch (err) {
        res.status(500).json({ message: "failed to fetch tickets" });
    }
});

router.patch('/:id', async (req, res) => {

    try {

        const updating = await Ticket.findByIdAndUpdate(

            req.params.id,
            req.body,
            { new: true }

        );

        res.json(updating);

    } catch (err) {
        console.log(err);

        res.status(400).json({
            message: err.message
        });

    }

});

router.delete('/:id',async(req,res)=>{
    try{
      await Ticket.findByIdAndDelete(req.params.id);
      res.json({message:'Ticket is Deleted'});
    }catch(err){
        res.status(400).json({error:err.message});
    }
});


module.exports = router;

