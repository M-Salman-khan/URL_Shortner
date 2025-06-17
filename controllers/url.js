// import { nanoid } from 'nanoid'
const {nanoid} = require('nanoid')
const URL = require('../models/url')
async function handleGenerateNewShortURL(req, res) {
    const LOCAL = process.env.NODE_ENV !== "production";
    const baseUrl = LOCAL ? "http://localhost:8000" : "https://url-shortner-b509.onrender.com/";
    const body = req.body;
    // if (!body.url) return res.status(400).json({ error: "url is required" });
    const entry = await URL.findOne({redirectURL: body.url},"shortId")
    if(entry)  return res.render("home",{id:entry.shortId,baseUrl:baseUrl})
    
    const shortID = nanoid(8);
    await URL.create({
        shortId: shortID,
        redirectURL:body.url,
        visitHistory:[],
        createdBy:req.user._id

    })
    return res.render("home",{id:shortID,baseUrl:baseUrl})
}

module.exports={
    handleGenerateNewShortURL,
}