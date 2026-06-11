import { nanoid } from "nanoid";
import Url from "../models/url.js";
import { URL } from 'url';
async function shortenUrl (req,res){
    const {originalUrl}=req.body
    console.log(originalUrl)
    if(!originalUrl)
    {
        return res.status(400).json({'error':'originalurl required'})
    }
    try 
    {
        new URL(originalUrl);
        
    }
    catch
    {
     return res.status(400).json({ error: 'Invalid URL' });
    }
    try 
    {
        const code = nanoid(6);
        const url=new Url({code,originalUrl})
        await url.save();
        res.status(201).json({
      shortUrl: `http://localhost:3000/${url.code}`,
      originalUrl: url.originalUrl,
      code: url.code,
    });
    }catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
}

async function redirectUrl(req,res){
  const {code} = req.params;
  try 
  {
    const url= await Url.findOneAndUpdate(
      {code},
      {$inc:{clicks:1}},
      {new:true},
    )
     if (!url) {
      return res.status(404).json({ error: 'Short URL not found' });
    }
    res.redirect(302,url.originalUrl)
  }
  catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }


}

export {shortenUrl,redirectUrl}