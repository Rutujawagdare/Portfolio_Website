const mongoose = require("mongoose");

const PortfolioSchema = new mongoose.Schema({

    name: String,

    summary: String,

    github: String,

    linkedin: String

});

module.exports = mongoose.model("Portfolio", PortfolioSchema);