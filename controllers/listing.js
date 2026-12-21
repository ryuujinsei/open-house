const Listing = require('../models/listing')

// controller functions go here

const index = async (req, res) => {
    const allListings = await Listing.find()
    res.render('listings/index.ejs', {listings: allListings})
}

const showNewForm = (req, res) => {
    res.render('listings/new.ejs')
}

const create = async (req, res) => {
    if (req.body.image === '') {
        delete req.body.image
    }
    const addListing = await Listing.create(req.body)
    res.redirect('/listings')
}

const show = async (req, res) => {
    const showListing = await Listing.findById(req.params.listingId)
    if (showListing === null) {
        return res.render('error.ejs', { message: 'Listing not found'})
    }
    res.render('listings/show.ejs', { listing: showListing})
}


const edit = async (req, res) => {
    const editListing = await Listing.findById(req.params.listingId)
    if (editListing === null) {
        return res.render('error.ejs', { message: 'Listing not found'})
    }
    res.render('/listings/edit.ejs', {listing: editListing})
}

const update = async (req, res) => {
    const foundListing = await Listing.findById(req.params.listingId)
    if (!foundListing) {
        return res.render('error.ejs', { message: 'Listing not found.' })
    }
    await Listing.findByIdAndUpdate(req.params.listingId, req.body)
    res.redirect(`/listings/${req.params.listingId}`)
}

const deleteListing = async (req, res) => {
    const foundListing = await Listing.findById(req.params.listingId)
    if (!foundListing) {
        return res.render('error.ejs', { message: 'Listing not found.' })
    }
    await Listing.findByIdAndDelete(req.params.listingId)
    res.redirect('/listings')
}

module.exports = {
    index,
    showNewForm,
    create,
    show,
    edit,
    update,
    deleteListing
}
