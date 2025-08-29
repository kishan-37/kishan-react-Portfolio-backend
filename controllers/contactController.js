const contact = require('../models/contact')

exports.getContacts = async (req, res) => {
    try {
        const contacts = await contact.find();
        res.status(200).json(contacts)
    } catch (error) {
        res.status(500).json({ message: "Server Error", error})
    }
}


exports.createContact = async (req, res) => {
    try {
        const { name, email, subject, message} = req.body

        if (!name || !email || !subject || !message) {
            return res.status(400).json({ message: "All fields are required"})
        }

        const newContact = new contact({ name, email, subject, message})

        await newContact.save()

        res.status(201).json({ message: "Contact saved successfully", data: newContact})

    } catch (error) {
        res.status(500).json({ message: "Server Error", error})
    }
}