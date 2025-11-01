const eventModel = require('../models/eventModel');
const path = require('path');

exports.getAllEvent = async(req, res) => {
    try{
        const events = await eventModel.find().populate('createdBy', 'name');
        res.status(200).json({msg: "event fetched!!", events});
    } catch(error) {
        res.status(500).json({msg: "error while fetching events!!"});
    }
}

exports.getEventById = async(req, res) => {
    try {
        const event = await eventModel.findById(req.params.id).populate('createdBy', 'name');
        if(!event) return res.status(404).json({
            msg: "event not found!!"
        });
        return res.status(200).json({
            msg: "event is fetched!!", event
        });
    } catch (error) {
        return res.status(500).json({
            msg: "error while fetching event!!"
        })
    }
}

exports.createEvent = async(req, res) => {
    try{
        const { name, description, date, venue, category, price, totalSeats } = req.body;

        if(!name || !description || !date || !venue || totalSeats === undefined){
            return res.status(400).json({
                msg: "please provide required fields"
            });
        }

        const totalNumberOfSeats = Number(totalSeats);
        const priceNum = price ? Number(price) : 0;
        if(totalNumberOfSeats < 0){
            return res.status(400).json({
                msg: "total seats must be a number"
            });
        }

        const event = new eventModel ({
            name,
            description,
            date,
            venue,
            category,
            price: priceNum,
            totalSeats: totalNumberOfSeats,
            availableSeats: totalNumberOfSeats, 
            image: req.file.path, 
            createdBy: req.user && req.user._id, 
            // createdAt,
        });
        await event.save();
        res.status(200).json({
            msg: "Event created successfully..!!",
            event
        });
    } catch (error){
        res.status(500).json({
            msg: "Error while creating new Event...!!"
        });
    }
}

exports.updateEventById = async (req, res) => {
    try {
        const event = await eventModel.findById(req.params.id);
        if(!event) {
            return res.status(404).json({ msg: "Event not found!!" });
        }
        const { name, description, date, venue, category, price, totalSeats } = req.body;

        if(name) event.name = name;
        if(description) event.description = description; 
        if(date) event.date = date;
        if(venue) event.venue = venue;
        if(category) event.category = category;
        if(price) event.price = price;
        if(totalSeats) event.totalSeats = totalSeats;
        if(req.file) event.image = req.file.path;

        await event.save();
        res.status(200).json({msg : "Event updated succesfully!!!", event});
    } catch(error) {
        res.status(500).json({ msg: "Error in server" })
    }
}

exports.deleteEventById = async (req, res) => {
    try{
        const event = await eventModel.findById(req.params.id);
        if(!event){
            return res.status(404).json({ msg: "Event does not exist!!!" });
        }
        const isDeleted = await event.deleteOne({ id: req.params.id });
        console.log(isDeleted);
        res.status(201).json({ msg: "Event deleted successfully!!!" });
    } catch(error) {
        res.status(500).json({ msg: "Error while deleting Event!!", error: error });
    }
}